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

# Stage 3 - Query Optimization

SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt ASC;
## Is query correct?

Yes, query logically correct hai.

---

## Why slow?

- Table me bohot zyada data hai (millions of rows)
- No indexing on studentID and isRead
- ORDER BY createdAt sorting slow hai

## Optimization

We should use indexing:

CREATE INDEX idx_student_read_created
ON notifications(studentID, isRead, createdAt);

## Should we add index on every column?

No 

- Index zyada hone se insert/update slow ho jata hai
- Storage increase hoti hai

Only important columns pe index lagana chahiye

SELECT * FROM notifications
WHERE type = 'Placement'
AND createdAt >= NOW() - INTERVAL 7 DAY;

# Stage 4 - Scaling the System

## Problem

System ko 100 users se 1M users tak scale karna hai

---

## Solutions

### 1. Load Balancer
- Multiple servers use karenge
- Requests evenly distribute hongi

---

### 2. Horizontal Scaling
- Ek server ke bajaye multiple servers
- Backend instances increase karenge

---

### 3. Database Scaling
- Read replicas use karenge
- Read aur write alag handle karenge

---

### 4. Caching (Redis)
- Frequently accessed notifications cache me store
- DB load kam hoga

---

### 5. Message Queue (Kafka / RabbitMQ)
- Notifications async process hongi
- System fast aur reliable hoga

---

### 6. WebSockets
- Real-time notifications push karenge
- Polling avoid karenge

---

### 7. CDN (optional)
- Static data fast deliver karne ke liye

---

## Result

- High performance
- Low latency
- Scalable system

# Stage 5 - Notify All Users (System Redesign)

## Problem

We need to send notification to all users (millions of users)

Direct sending is slow and not scalable ❌

---

## Solution

### 1. Publish-Subscribe Model

- Notification ek topic me publish hogi
- Multiple users us topic ko subscribe karenge

---

### 2. Message Queue (Kafka / RabbitMQ)

Flow:
- Producer → notification send karega
- Queue me store hoga
- Multiple workers process karenge

---

### 3. Worker System

- Workers parallel me notifications send karenge
- Faster processing

---

### 4. WebSocket Broadcast

- Server ek baar message bhejega
- Sab connected clients receive karenge

---

### 5. Database Optimization

- Har user ke liye alag insert avoid karenge
- Bulk insert use karenge

---

## Final Flow

Admin → Queue → Workers → Users

---

## Result

- Fast delivery
- Scalable system
- No server crash