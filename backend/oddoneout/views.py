from django.shortcuts import render

# Create your views here.
from django.http import JsonResponse
from .services import fetch_random_round


def health_check(request):
    """
    Simple health check API
    """
    return JsonResponse({
        "status": "ok",
        "message": "Odd One Out backend is running"
    })


def get_round(request):
    """
    API to fetch one Odd-One-Out round
    """

    if request.method != "GET":
        return JsonResponse(
            {"error": "Method not allowed"},
            status=405
        )

    round_data = fetch_random_round()

    if not round_data:
        return JsonResponse(
            {"error": "No game data available"},
            status=500
        )

    # IMPORTANT: Do NOT send correct answer to frontend
    return JsonResponse({
        "words": round_data["words"],
        "message": "Select the odd one out"
    })
