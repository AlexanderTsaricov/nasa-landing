from django.contrib import admin

# Register your models here.
from django.contrib import admin
from django.utils.safestring import mark_safe
from django.utils.translation import gettext_lazy as _
from adminsortable2.admin import SortableAdminMixin
from .models.slider import SliderItem
from easy_thumbnails.files import get_thumbnailer


@admin.register(SliderItem)
class SliderItemAdmin(SortableAdminMixin, admin.ModelAdmin):
	list_display = ('preview_thumbnail', 'title', 'order')
	list_display_links = ('title',)
	list_editable = ('order',)
	search_fields = ('title',)
	ordering = ['order']

	def preview_thumbnail(self, obj):

		if obj.image:
			thumbnailer = get_thumbnailer(obj.image)
			thumb = thumbnailer.get_thumbnail({
                    'size': (165, 165),
                    'crop': 'smart',
                    'quality': 85,
                })
			if thumb is None:
				thumbnail_url = "THUMB_IS_NONE_DEBUG"
			else:
				thumbnail_url = thumb.url
			return mark_safe(f"<img src='{thumbnail_url}' style='max-height: 165px; max-width: 165px; object-fit: contain;'/>")
		return "-"
	preview_thumbnail.short_description = _("Изображение")