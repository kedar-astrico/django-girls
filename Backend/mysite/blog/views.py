import json

from django.shortcuts import render
from .models import Post
from django.utils import timezone
from django.utils.dateparse import parse_datetime
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.http import JsonResponse
from django.shortcuts import get_object_or_404


# Create your views here.
def _serialize(row):
    return {
        "id": row.pk,
        "author": row.author.username if row.author else None,
        "title": row.title,
        "text": row.text,
        "created_date": row.created_date,
        "published_date": row.published_date,
    }


@csrf_exempt
@require_http_methods(["GET", "POST"])
def post_list(request):
    # Auth disabled for now.
    # if not request.user.is_authenticated:
    #     return JsonResponse({"error": "Authentication required"}, status=401)

    if request.method == "GET":
        posts = Post.objects.filter(published_date__lte=timezone.now()).order_by(
            "published_date"
        )
        return JsonResponse({"posts": [_serialize(post) for post in posts]})

    try:
        payload = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    title = payload.get("title")
    text = payload.get("text")
    published_at = payload.get("published_at")

    if not title:
        return JsonResponse({"error": "Blog title is required"}, status=400)

    if not text:
        return JsonResponse({"error": "Blog text is required"}, status=400)

    published_date = timezone.now()
    if published_at:
        published_date = parse_datetime(published_at)
        if published_date is None:
            return JsonResponse(
                {"error": "published_at must be a valid ISO 8601 datetime"},
                status=400,
            )

    row = Post.objects.create(
        title=title,
        text=text,
        published_date=published_date,
        author=request.user if request.user.is_authenticated else None,
    )
    return JsonResponse({"post": _serialize(row)}, status=201)


@csrf_exempt
@require_http_methods(["GET"])
def post_detail(request, pk):
    # Auth disabled for now.
    # if not request.user.is_authenticated:
    #     return JsonResponse({"error": "Authentication required"}, status=401)

    row = get_object_or_404(Post, pk=pk)
    return JsonResponse({"post": _serialize(row)})
