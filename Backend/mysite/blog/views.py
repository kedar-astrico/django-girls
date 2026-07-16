import json

from django.shortcuts import render
from .models import Post
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.http import JsonResponse
from django.shortcuts import get_object_or_404


# Create your views here.
def _serialize(row):
    return {
        "author": row.author.username,
        "title": row.title,
        "text": row.text,
        "created_date": row.created_date,
        "published_date": row.published_date,
    }


@csrf_exempt
@require_http_methods(["GET"])
def post_list(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Authentication required"}, status=401)

    posts = Post.objects.filter(published_date__lte=timezone.now()).order_by(
        "published_date"
    )
    return JsonResponse({"post": _serialize(posts)})


@csrf_exempt
@require_http_methods(["GET", "POST"])
def post_detail(request, pk):

    if not request.user.is_authenticated:
        return JsonResponse({"error": "Authentication required"}, status=401)

    row = get_object_or_404(Post, pk=pk)

    if request.method == "GET":
        return JsonResponse({"post": _serialize(row)})

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    title = payload.get("title")
    text = payload.get("text")
    if not title or len(title) < 0:
        return JsonResponse(
            {"error": "Blog Tilte is required"},
            status=422,
        )

    if not text or len(text) < 0:
        return JsonResponse(
            {"error": "Blog Text is required"},
            status=423,
        )

    row = Post.objects.create(text=text, title=title, author=request.user)
    return JsonResponse(_serialize(row), status=201)
