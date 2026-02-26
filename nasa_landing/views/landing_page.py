from django.shortcuts import render

def index(request):
    return render(request, 'nasa_landing/index.html')