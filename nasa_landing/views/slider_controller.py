from django.http import JsonResponse
from nasa_landing.models.slider import SliderItem

def slider_controller(request):
	items = SliderItem.objects.all().order_by('order')
	
	data = [
		{
			'id': item.pk,
			'title': item.title,
			'order': item.order,
			'image_url': item.image.url if item.image else None,
			'thumbnail_url': item.image.thumbnail.url if item.image and item.image.thumbnail else None,
		}
		for item in items
	]
	
	return JsonResponse({'slides': data})