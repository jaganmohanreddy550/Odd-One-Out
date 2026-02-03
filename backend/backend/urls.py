from django.urls import include, path

urlpatterns = [
    path('', include('hackathon.urls')),
    path('api/', include('oddoneout.urls')),
]
