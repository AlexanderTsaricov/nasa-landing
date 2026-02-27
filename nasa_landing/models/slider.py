from filer.fields.image import FilerImageField
from django.db import models

class SliderItem(models.Model):
	title = models.CharField(max_length=200, verbose_name='Название')
	
	image = FilerImageField(
		related_name="slider_images",
		on_delete=models.CASCADE,
		verbose_name="Изображение",
		blank=True,
		null=True,
	)
	
	order = models.PositiveIntegerField(
		default=0,
		blank=False,
		null=False,
		verbose_name='Порядок'
	)

	class Meta:
		verbose_name = 'Элемент слайдера'
		verbose_name_plural = 'Элементы слайдера'
		ordering = ['order']

	def __str__(self):
		return self.title or 'Без названия'