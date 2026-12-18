# ResolveIQ – Technical Architecture

## Architectural style
ResolveIQ uses a modular client-server architecture. The React client communicates with an Express REST API using JSON and JWT bearer authentication. Express controllers/routes invoke Mongoose models and domain services. MongoDB persists users, tickets, messages, notifications and activity logs. Socket.IO is initialized alongside the HTTP server for future ticket-room events.

## Main components
- **Identity:** User model, registration/login, bcrypt password hashing, JWT verification and role middleware.
- **Ticket domain:** Ticket model with customer, assigned agent, category, priority, status, timestamps and classification output.
- **Triage:** Deterministic keyword scoring service; it works without an external LLM and does not claim trained-model accuracy.
- **Assignment:** Selects an active/available agent, preferring the matching department and then the lowest active workload.
- **Communication:** Ticket-linked messages, with internal message type reserved for privileged staff workflows.
- **Notifications:** Recipient-scoped in-app notification records.
- **Reporting:** MongoDB aggregation for counts, category distribution, priority distribution, ticket trend and average resolution duration.

## Data relationships
- User 1 → many Tickets as customer.
- User 1 → many Tickets as assigned agent (optional).
- Ticket 1 → many Messages.
- User 1 → many Messages as sender.
- User 1 → many Notifications as recipient.
- Ticket 1 → many ActivityLog entries.

## Trust boundaries
All client input is untrusted. The API must derive identity from the verified JWT, not from submitted user IDs. Ticket access must be checked against customer/assigned-agent/admin privileges. AI output is advisory and must never determine authorization. Secrets belong in environment variables. File content must be validated and stored outside the public web root.
