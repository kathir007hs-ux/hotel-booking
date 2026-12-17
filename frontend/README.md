# Luxora Hotels

Luxora is a hotel booking website with a static HTML/CSS/JavaScript frontend and a Spring Boot REST API.

## Requirements

- Java 21
- MySQL 8+ (only if using a persistent MySQL database)

## Run locally

Run the backend from the project directory:

PowerShell example:

```powershell
.\mvnw.cmd spring-boot:run
```

Open `http://localhost:8081`. If you open `index.html` directly as a `file://` URL, `config.js` redirects it to the backend-served page. The frontend and API then share the same origin. The local default database is in-memory H2 and is cleared when the app stops.

The default `local` profile adds four example rooms to an empty database so the explore and booking pages have content. These demo rooms are not loaded in other profiles.

To use MySQL instead, set `DATABASE_URL`, `DB_USERNAME`, and `DB_PASSWORD`. When hosting the frontend separately, configure `CORS_ALLOWED_ORIGINS` with its origins.

The backend creates and updates tables using JPA. It creates the administrator account on first startup when both `ADMIN_EMAIL` and `ADMIN_PASSWORD` are configured. Set a unique administrator password of at least 10 characters. New registrations always receive the customer role.

## API routes

- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
- `GET /api/rooms`
- `POST /api/bookings` (customer)
- `GET /api/customer/bookings` (customer)
- `GET /api/admin/dashboard`, `GET /api/admin/bookings`
- `PUT /api/admin/bookings/{id}/status?status=CONFIRMED|REJECTED`
- `POST /api/admin/rooms`, `DELETE /api/admin/rooms/{id}`

Login returns an opaque bearer token. Only administrators can call `/api/admin/**`; public registration cannot create administrator accounts.

## Test

```powershell
.\mvnw.cmd test
```
