from django.http import JsonResponse
from easy_thumbnails.files import get_thumbnailer
from nasa_landing.models.slider import SliderItem

def slider_controller(request):
    items = SliderItem.objects.all().order_by('order')
    
    data = []
    for item in items:
        image_url = None
        thumbnail_url = None
        
        if item.image:
            image_url = item.image.url
            
            thumbnailer = get_thumbnailer(item.image)
            
            try:
                thumb = thumbnailer.get_thumbnail({
                    'size': (165, 165),
                    'crop': 'smart',
                    'quality': 85,
                })
                if thumb is None:
                    thumbnail_url = "THUMB_IS_NONE_DEBUG"
                else:
                    thumbnail_url = thumb.url
            except Exception as exc:
                thumbnail_url = f"EXCEPTION: {str(exc)}"
        
        data.append({
            'id': item.pk,
            'title': item.title,
            'order': item.order,
            'image_url': image_url,
            'thumbnail_url': thumbnail_url,
        })
    
    return JsonResponse({'slides': data})