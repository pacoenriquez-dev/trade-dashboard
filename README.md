# Trade Dashboard

Full stack trading dashboard built with React, ASP.NET Core, PostgreSQL, Docker, Terraform, and AWS.

## Features

- Trade tracking dashboard
- Equity curve visualization
- CSV trade import
- Trade statistics
- Symbol and direction filters
- REST API with ASP.NET Core
- PostgreSQL database integration
- Fully Dockerized application stack
- AWS EC2 deployment with Terraform

---

## Screenshots

### Dashboard Overview

![Dashboard Overview](screenshots/dashboard-overview.png)

---

### Filtered Equity Curve

![Filtered Equity Curve](screenshots/equity-chart-filtered.png)

---

### Filtered Trades Table

![Filtered Trades Table](screenshots/filtered-trades-table.png)

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- Recharts
- Nginx

### Backend
- ASP.NET Core 8 Web API
- Entity Framework Core
- PostgreSQL

### Infrastructure
- Docker
- Docker Compose
- Terraform
- AWS EC2

---

## Project Structure

```text
frontend/
backend/
terraform/
```

---

## Running Locally

### 1. Configure frontend environment variables

Frontend `.env`

```env
VITE_API_URL=http://localhost:8080/api
```

---

### 2. Start the full application stack

```bash
docker compose up --build
```

---

## Application URLs

Frontend:

```text
http://localhost
```

Backend Swagger:

```text
http://localhost:8080/swagger
```

---

## Deployment

The application was deployed to AWS EC2 using:

- Docker containers
- Terraform infrastructure provisioning

---

## Future Improvements

- Authentication and authorization
- CI/CD pipeline
- Expanded trade analytics
- Responsive mobile layout
- Cloud database persistence