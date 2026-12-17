## Запуск сервера

```bash
docker run -p 8000:8000 ghcr.io/pernatbly/concert-repertoire-server:latest
```
## Если порт 8000 занят:
```bash
docker run -p 8001:8000 ghcr.io/pernatbly/concert-repertoire-server:latest
```
## После запуска сервер доступен по адресу:
```bash
http://localhost:8000
```
## Или
```bash
http://localhost:8001
```
