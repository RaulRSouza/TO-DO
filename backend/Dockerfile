FROM python:3.11
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
RUN apt-get update && apt-get install -y netcat-openbsd
EXPOSE 8000
CMD ["sh", "-c", "while ! nc -z db 5432; do sleep 1; done; python manage.py migrate; python manage.py runserver 0.0.0.0:8000"]
