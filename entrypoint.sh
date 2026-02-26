#!/bin/sh
# ждём базу
while ! nc -z $DATABASE_HOST 3306; do
  sleep 1
done

# применяем миграции
python manage.py migrate

# запускаем сервер
python manage.py runserver 0.0.0.0:8000