# API Documentation

Base URL: `http://localhost:5000/api`

Protected routes require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register customer |
| POST | `/auth/login` | Public | Login and receive JWT |
| GET | `/auth/me` | Authenticated | Current account |
| POST | `/auth/logout` | Authenticated | Logout acknowledgement; client must discard token |
| POST | `/tickets` | Customer/Admin | Create, classify and attempt assignment |
| GET | `/tickets` | Authenticated | Paginated ticket list with search/status/category/priority filters |
| GET | `/tickets/:id` | Authorized participant | Ticket and public conversation |
| PATCH | `/tickets/:id` | Owner/Agent/Admin | Update permitted ticket fields |
| POST | `/tickets/:id/assign` | Admin | Assign ticket to active agent |
| GET | `/tickets/:id/messages` | Authorized participant | Read conversation |
| POST | `/tickets/:id/messages` | Authorized participant | Add public reply (admin may create internal note) |
| GET | `/notifications` | Authenticated | Current user's notifications |
| PATCH | `/notifications/:id/read` | Owner | Mark one notification read |
| PATCH | `/notifications/read-all` | Authenticated | Mark all current user's notifications read |
| GET | `/agent/dashboard` | Agent | Agent ticket counts |
| GET | `/admin/dashboard` | Admin | Operational summary and category/priority aggregates |
| GET | `/admin/users` | Admin | List accounts |
| POST | `/admin/users` | Admin | Create user/agent/admin account |
| PATCH | `/admin/users/:id` | Admin | Update account properties |
| GET | `/admin/analytics` | Admin | Ticket trend and average resolution time |
| GET | `/health` | Public | API health check |

## Example: create a ticket

```http
POST /api/tickets
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "title": "Payment deducted but order is pending",
  "description": "My payment was deducted from my bank account, but my order is still pending."
}
```

Successful responses use `{ "success": true, "data": ... }`. Errors use `{ "success": false, "message": "..." }`.

## Notes
- Customer registration creates customer accounts only. Privileged roles are created through admin provisioning.
- `DELETE /tickets/:id`, file upload endpoints and some endpoints listed in the original project brief are not implemented in this baseline.
- Add schema-level request validation, stricter status transition rules and integration tests before production use.
