# node-hw10 mysql_sequelize auth API

Учебный проект на Express, MySQL, Sequelize и JWT.

## Установка

```bash
npm install
cp .env.example .env
```

Создайте базу данных MySQL:

```sql
CREATE DATABASE mysql_sequelize_auth;
```

Проверьте настройки подключения в `.env`, затем запустите сервер:

```bash
npm run migrate
npm start
```

## Маршруты

### Регистрация

```bash
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"123456","role":"admin"}'
```

### Логин

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123456"}'
```

Скопируйте `token` из ответа.

### Обновление email

```bash
curl -X PUT http://localhost:3000/auth/update-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"email":"new-email@example.com"}'
```

### Удаление аккаунта

```bash
curl -X DELETE http://localhost:3000/auth/delete-account \
  -H "Authorization: Bearer TOKEN"
```

### Обновление роли пользователя

Доступно только пользователю с ролью `admin`.

```bash
curl -X PATCH http://localhost:3000/auth/update-role \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{"userId":2,"role":"admin"}'
```

### Обновление JWT токена

```bash
curl -X POST http://localhost:3000/auth/refresh-token \
  -H "Authorization: Bearer TOKEN"
```
