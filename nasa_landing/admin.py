from django.contrib import admin

# Register your models here.
from django.contrib import admin
from django.utils.safestring import mark_safe
from django.utils.translation import gettext_lazy as _

from adminsortable2.admin import SortableAdminMixin

from .models.slider import SliderItem


@admin.register(SliderItem)
class SliderItemAdmin(SortableAdminMixin, admin.ModelAdmin):
	list_display = ('preview_thumbnail', 'title', 'order')
	list_display_links = ('title',)
	list_editable = ('order',)
	search_fields = ('title',)
	ordering = ['order']

	def preview_thumbnail(self, obj):
		if obj.image and obj.image.thumbnail:
			return mark_safe(
				f'<img src="{obj.image.thumbnail.url}" style="max-height: 80px;"/>'
			)
		return "-"
	preview_thumbnail.short_description = _("Изображение")