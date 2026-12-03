FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    TZ=Asia/Kolkata \
    APP_KIND=Freight \
    APP_DATA_DIR=/data \
    HF_HOME=/cache/huggingface

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl build-essential tzdata && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r /app/requirements.txt

COPY . /app

RUN sed -i 's/\r$//' /app/entrypoint.sh && \
    chmod +x /app/entrypoint.sh && \
    useradd -m -u 1000 appuser && \
    mkdir -p /data /cache/huggingface && \
    chown -R appuser:appuser /app /data /cache/huggingface

USER appuser

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]
