# Stage 1 - Notification System API Design

## Base URL
http://localhost:3000/api

---

## 1. Get Notifications

### Endpoint
GET /notifications

### Query Params
- page (number)
- limit (number)
- type (Event | Result | Placement)

### Headers
Authorization: Bearer <token>

### Response
{
  "notifications": [
    {
      "id": "uuid",
      "type": "Placement",
      "message": "Company hiring",
      "timestamp": "2026-04-22T17:51:30Z",
      "isRead": false
    }
  ],
  "page": 1,
  "limit": 10
}

---

## 2. Mark as Read

### Endpoint
PATCH /notifications/:id/read

### Headers
Authorization: Bearer <token>

### Response
{
  "message": "Notification marked as read"
}

---

## 3. Send Notification

### Endpoint
POST /notifications

### Request Body
{
  "type": "Placement",
  "message": "Amazon hiring"
}

### Response
{
  "message": "Notification sent successfully"
}

---

## 4. Real-time Notifications

We will use WebSockets (Socket.IO)

- Server sends notification instantly
- Client receives without refresh

---

## 5. Logging

All APIs will use custom logging middleware (no console.log allowed)

# Stage 2 - Database Design

## Database Choice

We will use **PostgreSQL (SQL Database)**

### Why?
- Structured data (notifications)
- Easy querying (filter, pagination)
- ACID properties (reliable)
- Indexing support (performance)

---

## Tables

### Users Table
id (PK)
name
email


### Notifications Table
id (PK)
type (Event | Result | Placement)
message
createdAt


### UserNotifications Table
id (PK)
userId (FK)
notificationId (FK)
isRead (boolean)

---

## Relationships
- One notification → many users
- One user → many notifications

---

## Queries

### 1. Get Notifications (with pagination)

```sql
SELECT n.id, n.type, n.message, n.createdAt, un.isRead
FROM notifications n
JOIN user_notifications un ON n.id = un.notificationId
WHERE un.userId = 101
ORDER BY n.createdAt DESC
LIMIT 10 OFFSET 0;

## Queries

Get Notifications:

SELECT * FROM notifications
WHERE userId = 101
ORDER BY createdAt DESC
LIMIT 10;

## Problems

- Data jyada ho jayega
- Query slow ho jayegi

## Solutions

- Indexing use karenge
- Pagination use karenge
- Redis caching use karenge