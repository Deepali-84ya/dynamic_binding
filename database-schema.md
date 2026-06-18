# Database Schema / Collection Structure

Database Name:

student_feedback_db

Collection Name:

feedbacks

Document Structure:

| Field | Type | Required | Description |
|---|---|---|---|
| name | String | Yes | Student/user name |
| email | String | Yes | User email |
| course | String | Yes | Course selected by user |
| message | String | Yes | Feedback/message submitted by user |
| createdAt | Date | Auto | Date and time when data was inserted |
| updatedAt | Date | Auto | Date and time when data was updated |

Example Document:

```json
{
  "_id": "6852f8ab1234567890",
  "name": "Shashwat Sahu",
  "email": "student@example.com",
  "course": "Web Development",
  "message": "This is my first dynamic website project.",
  "createdAt": "2026-06-18T10:30:00.000Z",
  "updatedAt": "2026-06-18T10:30:00.000Z"
}
```
