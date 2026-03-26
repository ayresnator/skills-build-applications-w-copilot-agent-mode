from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework import status

# Dados mock para teste do frontend
MOCK_ACTIVITIES = [
    {"id": 1, "name": "Caminhada", "duration": 30, "calories": 120},
    {"id": 2, "name": "Corrida", "duration": 20, "calories": 200},
]
MOCK_LEADERBOARD = [
    {"id": 1, "user": "Alice", "score": 1000},
    {"id": 2, "user": "Bob", "score": 800},
]
MOCK_TEAMS = [
    {"id": 1, "name": "Time A", "members": 5},
    {"id": 2, "name": "Time B", "members": 3},
]
MOCK_USERS = [
    {"id": 1, "username": "Alice", "email": "alice@email.com"},
    {"id": 2, "username": "Bob", "email": "bob@email.com"},
]
MOCK_WORKOUTS = [
    {"id": 1, "type": "Cardio", "minutes": 45},
    {"id": 2, "type": "Força", "minutes": 30},
]

class ActivitiesViewSet(viewsets.ViewSet):
    def list(self, request):
        return Response(MOCK_ACTIVITIES)

class LeaderboardViewSet(viewsets.ViewSet):
    def list(self, request):
        return Response(MOCK_LEADERBOARD)

class TeamsViewSet(viewsets.ViewSet):
    def list(self, request):
        return Response(MOCK_TEAMS)

class UsersViewSet(viewsets.ViewSet):
    def list(self, request):
        return Response(MOCK_USERS)

class WorkoutsViewSet(viewsets.ViewSet):
    def list(self, request):
        return Response(MOCK_WORKOUTS)
