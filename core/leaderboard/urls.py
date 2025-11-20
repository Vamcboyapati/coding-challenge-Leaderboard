from django.urls import path
from .import views

urlpatterns=[
  path('',views.landing_page,name='landing'),
  path('leaderboard/',views.home,name='leaderboard'),
  path('api/update/<int:id>/', views.update_participant),
  path('api/list/',views.get_participants),
  path('api/add/',views.add_participant),
  path('api/delete/<int:id>/',views.delete_participant),
]