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