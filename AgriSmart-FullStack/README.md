# AgriSmart AI

An early-stage smart agriculture graduation project built with Angular, Spring Boot and MySQL. The current prototype supports creating, reading, updating and deleting agricultural plots, dashboard metrics and search. AI, authentication, marketplace and mapping are planned, not implemented.

## Local setup (development only)
Prerequisites: Node.js 22, npm, Java 17+, Maven 3.9+, MySQL 8.

Create a local MySQL database and user in a MySQL administrator session (replace the example password):
```sql
CREATE DATABASE agrismart CHARACTER SET utf8mb4;
CREATE USER 'agrismart'@'localhost' IDENTIFIED BY 'replace-with-your-local-password';
GRANT ALL PRIVILEGES ON agrismart.* TO 'agrismart'@'localhost';
```
In PowerShell terminal 1:
```powershell
cd backend
$env:DB_PASSWORD = 'replace-with-your-local-password'
mvn spring-boot:run
```
In terminal 2:
```powershell
cd frontend
npm install
npm start
```
Open http://localhost:4200. Angular proxies `/api` to port 8080. Keep the development server local; authentication and production security are not implemented. Never commit passwords or API keys.

## API
`GET /api/crops`, `GET /api/crops/{id}`, `POST /api/crops`, `PUT /api/crops/{id}`, `DELETE /api/crops/{id}`.
Example POST body: `{"name":"Olive trees","location":"Siliana","area":2.5,"status":"SAIN","notes":"Initial observation"}`.

## Proposed six-month roadmap
1. Core CRUD, schema and usability.
2. Authentication, roles and tests.
3. Plant image diagnosis prototype with uncertainty and expert review.
4. Weather, mapping and AI assistant.
5. Marketplace catalog and order tracking prototype.
6. Integration tests, documentation and deployment preparation.

## Verification status
Initial generated source; full compilation and database integration still require local testing. Do not describe planned features as already available.
