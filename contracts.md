# SportsLeo Newsletter API Contracts

## Overview
This document outlines the API contracts for the SportsLeo Newsletter backend system and frontend integration.

## Backend API Endpoints

### 1. Newsletter Subscription
**Endpoint**: `POST /api/newsletter/subscribe`
**Purpose**: Subscribe a user to the SportsLeo newsletter

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Response (Success - 200)**:
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "subscribed_at": "2025-01-15T10:30:00Z",
  "is_active": true,
  "message": "Successfully subscribed to SportsLeo newsletter!"
}
```

**Response (Already Subscribed - 200)**:
```json
{
  "id": "existing-uuid",
  "email": "user@example.com", 
  "subscribed_at": "2025-01-10T08:20:00Z",
  "is_active": true,
  "message": "You are already subscribed to our newsletter."
}
```

**Response (Error - 500)**:
```json
{
  "detail": "Internal server error: [error message]"
}
```

### 2. Get All Subscriptions (Admin)
**Endpoint**: `GET /api/newsletter/subscriptions`
**Purpose**: Retrieve all active newsletter subscriptions

**Response**:
```json
[
  {
    "id": "uuid-1",
    "email": "user1@example.com",
    "subscribed_at": "2025-01-15T10:30:00Z",
    "is_active": true,
    "source": "newsletter_landing"
  }
]
```

## Database Schema

### Newsletter Subscriptions Collection
**Collection Name**: `newsletter_subscriptions`

**Document Structure**:
```json
{
  "_id": "mongodb-object-id",
  "id": "uuid-string",
  "email": "user@example.com",
  "subscribed_at": "2025-01-15T10:30:00Z",
  "is_active": true,
  "source": "newsletter_landing"
}
```

**Indexes**:
- `email` (unique)
- `is_active`
- `subscribed_at`

## Frontend Integration

### Mock Data Removed
The following mock data has been replaced with real backend calls:
- Mock newsletter subscriptions
- Mock form handling

### Frontend API Integration
The frontend now makes real HTTP calls to:
1. **Submit Newsletter Signup**: `POST /api/newsletter/subscribe`
2. **Handle Loading States**: Shows "Inajiandikisha..." during submission
3. **Display Success/Error Messages**: Real-time feedback to users
4. **Form Validation**: Email validation before submission

### Error Handling
- Network errors are caught and displayed to users
- Backend validation errors are shown with appropriate messages
- Loading states prevent multiple submissions

### Success Flow
1. User enters email and clicks submit
2. Frontend shows loading state
3. API call made to backend
4. Backend validates email and checks for duplicates
5. Success response triggers success message
6. Form is cleared for next user

### Environment Variables
Frontend uses `REACT_APP_BACKEND_URL` for API calls
Backend uses `MONGO_URL` for database connection