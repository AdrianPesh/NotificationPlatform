# Notification Platform

Distributed backend notification platform built with REST APIs, BullMQ queues, Kafka event streaming, Redis, PostgreSQL, and asynchronous worker processing.

The system follows an event-driven architecture with separated API services, event services, and worker services for scalable notification handling.

---

# Features

- REST API architecture
- BullMQ queue processing
- Kafka event streaming
- Redis integration
- PostgreSQL persistence
- Asynchronous background workers
- Event-driven communication
- Distributed service architecture
- Worker-based task execution
- Layered backend structure

---

# Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Redis
- BullMQ
- Kafka

---

# Project Structure

```text
api-services/
event-services/
worker-services/
docker-compose.yml
```

---

# Structure Explanation

## api-services/
Handles incoming REST API requests, validation, business logic coordination, and event creation.

## event-services/
Responsible for event streaming, Kafka communication, and internal event distribution.

## worker-services/
Consumes jobs asynchronously from queues and executes background processing tasks independently from the API lifecycle.

---

# Main Functionality

The platform receives requests through REST API endpoints and distributes processing responsibilities across queues, events, and workers.

Heavy or asynchronous operations are moved outside the request lifecycle using BullMQ workers and Redis-backed queues.

Kafka is used for event streaming and service communication between distributed system components.

The architecture allows:
- scalable async processing
- decoupled services
- background task execution
- event-driven communication
- distributed workload handling

---

# System Architecture

```text
Client Request
↓
API Service
↓
BullMQ Queue / Kafka Events
↓
Worker Services
↓
Async Notification Processing
↓
PostgreSQL Persistence
```

---

# Event Flow

```text
REST API Request
↓
Service Layer
↓
Kafka Event Production
↓
Event Consumption
↓
Queue Creation
↓
Worker Execution
```

---

# Queue Processing

BullMQ and Redis are used for:
- background jobs
- async processing
- queue management
- worker communication
- scalable task execution

Workers consume queued jobs independently from the REST API lifecycle.

---

# Kafka Integration

Kafka is used for:
- event streaming
- inter-service communication
- distributed event handling
- scalable backend messaging

Kafka allows services to communicate asynchronously while remaining decoupled from one another.

---

# PostgreSQL Usage

PostgreSQL is used for:
- notification persistence
- user-related data
- event storage
- application state management

---

# Installation

## Clone Repository

```bash
git clone <your-repository-url>
```

---

## Install Dependencies

Inside each service:

```bash
npm install
```

---

# Environment Variables

Each service should contain its own `.env` configuration.

Example:

```env
DATABASE_URL=
REDIS_URL=
KAFKA_BROKER=
PORT=
JWT_SECRET=
```

---

# Docker Setup

Run all services:

```bash
docker compose up --build
```

---

# Worker Architecture

Workers process jobs asynchronously outside the main API request lifecycle.

This improves:
- scalability
- API responsiveness
- workload distribution
- background processing reliability

---

# Distributed Architecture

The project separates responsibilities across multiple services:

- API layer
- event streaming layer
- worker execution layer

This improves:
- maintainability
- scalability
- service isolation
- async processing management

---

# Future Improvements

- Retry strategies
- Delayed notifications
- Notification scheduling
- Email/SMS integrations
- Monitoring dashboard
- Dead letter queues
- Rate limiting
- WebSocket realtime notifications
- Kubernetes deployment

---

# Learning Goals

This project was built primarily for learning and exploring:

- distributed backend systems
- Kafka event streaming
- BullMQ queues
- async worker processing
- Redis integration
- PostgreSQL persistence
- event-driven architecture
- scalable backend design
- distributed service communication
- Dockerized environments
