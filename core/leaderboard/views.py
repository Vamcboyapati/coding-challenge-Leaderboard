from django.shortcuts import render
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from .models import Participant
import json

def landing_page(request):
    return render(request,"leaderboard/landing.html")

def home(request):
    return render(request, "leaderboard/index.html")


def get_participants(request):
    data = list(Participant.objects.values())
    return JsonResponse({"participants": data})


@csrf_exempt
def add_participant(request):
    if request.method == "POST":
        try:
            body = json.loads(request.body)
            name = body.get("name")
            score = body.get("score")

            p = Participant.objects.create(name=name, score=score)
            return JsonResponse({"id": p.id, "name": p.name, "score": p.score})
        except Exception as e:
            return HttpResponseBadRequest(str(e))

    return HttpResponseBadRequest("POST required")

@csrf_exempt
def update_participant(request, id):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            new_score = data.get("score")

            p = Participant.objects.get(id=id)
            p.score = new_score
            p.save()

            return JsonResponse({"status": "updated", "id": id, "score": new_score})
        except:
            return JsonResponse({"error": "Invalid"}, status=400)

@csrf_exempt
def delete_participant(request, id):
    Participant.objects.filter(id=id).delete()
    return JsonResponse({"deleted": id})
