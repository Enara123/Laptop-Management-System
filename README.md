# University Laptop Tracking System (CampusTrack)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2B%20MUI%205-61DAFB?logo=react&logoColor=000)](FrontEnd/employee/)
[![Spring Boot](https://img.shields.io/badge/Backend-3%20Spring%20Boot%20Microservices-6DB33F?logo=springboot&logoColor=fff)](EAD%20microservices/)
[![MySQL](https://img.shields.io/badge/Database-MySQL%20(Database--per--Service)-4479A1?logo=mysql&logoColor=fff)](Database/)

A full-stack **microservices** web application designed for university IT departments to track lab laptops across campus computer labs (`PCLAB01`–`PCLAB05`, `HALL-16A`), allocate hardware to lecture halls, and log equipment returns in real time.

Built with **3 independent Spring Boot REST microservices**, **3 dedicated MySQL databases** (database-per-service pattern), and a **React 18 + Material UI** staff portal.

---

## Highlights

- **3 Decoupled Spring Boot Microservices**:
  - **Laptop Tracker (`:8080`)**: Full inventory CRUD, lab filtering, hardware spec editing, and availability toggling.
  - **Laptop Issuance (`:8082`)**: Hall allocation logging, unreturned equipment tracking, and return timestamp updates.
  - **Sign-In Microservice (`:8083`)**: University staff registration, username uniqueness checks, and authentication.
- **Database-per-Service Pattern**: Three self-contained MySQL schemas included under [`Database/`](Database/) (`laptop_tracker.sql`, `laptop_issuance.sql`, `university.sql`).
- **Modern Staff Portal**: Split-screen sign-in & onboarding, KPI inventory dashboard, instant lab filtering & search, modal spec editing, and streamlined Allocate/Return workflows.
- **Environment-Driven Configuration**: Configurable ports, MySQL credentials, CORS origins, and microservice URLs with `/health` probes on every service.

---

## Live UI Showcase

| Staff Sign-In | Laptop Inventory Dashboard |
| :---: | :---: |
| ![Staff Sign-In](docs/screenshots/login.png) | ![Laptop Inventory](docs/screenshots/inventory.png) |

| Allocate Laptop to Hall | Log Hardware Returns |
| :---: | :---: |
| ![Allocate Laptop](docs/screenshots/allocate-laptop.png) | ![Return Laptop](docs/screenshots/return-laptop.png) |

| Register New Laptop |
| :---: |
| ![Register New Laptop](docs/screenshots/add-laptop.png) |

---

## Microservices Architecture

Each domain service owns its own Spring Boot process, JPA repository, and MySQL database:

![Microservices Architecture](docs/images/architecture.png)

---

## REST API Reference

### 1. Laptop Tracker Service (`http://localhost:8080`)

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/health` | `GET` | Service readiness probe |
| `/laptops` | `GET` | List all registered laptops |
| `/laptops?labName=<lab>` | `GET` | Filter all laptops belonging to a specific lab |
| `/laptops/available?labName=<lab>` | `GET` | List available laptops (optionally filtered by lab) |
| `/laptops?lapCode=<code>` | `GET` | Fetch a single laptop by asset code |
| `/laptops/{id}` | `GET` | Fetch a laptop by numeric ID |
| `/laptops` | `POST` | Register a new laptop (default status: `1` = Available) |
| `/laptops` | `PUT` | Update laptop hardware specifications |
| `/laptops/{laptopCode}` | `PUT` | Toggle laptop availability status (`1` ↔ `0`) |
| `/laptops/{laptopCode}` | `DELETE` | Remove a laptop from inventory |

### 2. Laptop Issuance Service (`http://localhost:8082`)

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/health` | `GET` | Service readiness probe |
| `/allocations` | `GET` | Retrieve all active (unreturned) allocations |
| `/allocations` | `POST` | Issue a laptop to a hall or recipient |
| `/allocations` | `PUT` | Record laptop return date & time |

### 3. Sign-In Microservice (`http://localhost:8083`)

| Endpoint | Method | Description |
| :--- | :---: | :--- |
| `/health` | `GET` | Service readiness probe |
| `/employees` | `GET` | List all registered staff accounts |
| `/employees?username=<u1>` | `GET` | Check if a username is already registered |
| `/employees?username=<u1>&password=<p1>` | `GET` | Authenticate staff credentials (`true` / `false`) |
| `/employees` | `POST` | Register a new staff member |

---

## Getting Started

### Prerequisites

- **Java 8+** (Maven Wrapper `./mvnw` / `mvnw.cmd` is included in each microservice)
- **MySQL 8+**
- **Node.js 18+** & **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/Ockersz/Laptop-Tracking-System-For-University.git
cd Laptop-Tracking-System-For-University
```

### 2. Import the 3 MySQL Databases

Create the three databases and import the SQL dump files in [`Database/`](Database/):

```sql
CREATE DATABASE laptop_tracker;
CREATE DATABASE laptop_issuance;
CREATE DATABASE university;
```

```bash
mysql -u root -p laptop_tracker  < Database/laptop_tracker.sql
mysql -u root -p laptop_issuance < Database/laptop_issuance.sql
mysql -u root -p university      < Database/university.sql
```

### 3. Start the 3 Spring Boot Microservices

Set your MySQL credentials in each terminal (or configure in `application.properties`):

```bash
export DB_USERNAME=root
export DB_PASSWORD=your_mysql_password
```

Launch each service in its own terminal:

```bash
# Terminal 1 — Laptop Tracker (:8080)
cd "EAD microservices/laptop-tracker"
./mvnw spring-boot:run

# Terminal 2 — Laptop Issuance (:8082)
cd "EAD microservices/laptop-issuance"
./mvnw spring-boot:run

# Terminal 3 — Sign-In Microservice (:8083)
cd "EAD microservices/sign-in-microservices"
./mvnw spring-boot:run
```

*(On Windows, use `mvnw.cmd spring-boot:run`.)*

### 4. Start the React Frontend (`FrontEnd/employee/`)

```bash
cd FrontEnd/employee
cp .env.example .env
npm install --legacy-peer-deps
npm start
```

Open [http://localhost:3000](http://localhost:3000), register a staff account (or sign in with an existing account from `university.sql`), and start managing lab laptops.

---

## Project Structure

```text
Laptop-Tracking-System-For-University/
├── Database/
│   ├── laptop_tracker.sql                  # Inventory schema & seed data
│   ├── laptop_issuance.sql                 # Allocations & returns schema
│   └── university.sql                      # Staff accounts schema
├── EAD microservices/
│   ├── laptop-tracker/                     # Spring Boot service (:8080)
│   ├── laptop-issuance/                    # Spring Boot service (:8082)
│   └── sign-in-microservices/              # Spring Boot service (:8083)
├── FrontEnd/employee/                      # React 18 + Material UI 5 SPA (:3000)
│   ├── .env.example                        # Microservice URLs template
│   └── src/
│       ├── App.js                          # Theme & protected route layout
│       ├── config/api.js                   # Centralized service URLs & lab list
│       └── components/                     # Login, Employee, Menu, LaptopList, Add, Update, Allocate, Return, About
├── docs/
│   ├── images/architecture.png             # 3-microservice architecture diagram
│   └── screenshots/                        # Live captured UI screenshots
├── .editorconfig
├── .gitignore
├── LICENSE                                 # MIT License
└── README.md
```

---

## Why This Was Built

Developed as an **Enterprise Application Development (EAD)** university team project at NIBM to replace paper-based lab equipment logs with a decoupled **microservices architecture**—allowing inventory, allocations, and staff authentication to scale and evolve independently.

---

## Security Notes

- Designed as an academic/portfolio microservices project. For production campus deployment, add **Spring Security** with **BCrypt password hashing**, **JWT authentication**, and an **API Gateway** (e.g., Spring Cloud Gateway) in front of the three services.
- Never commit database passwords or `.env` files to source control.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
