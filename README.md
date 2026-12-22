<div align="center">
  <a href="https://github.com/Hariharan1882/REACTCONNECTION">
    <img src="https://raw.githubusercontent.com/Hariharan1882/Hariharan1882/main/assets/card-reactconnection.svg" width="82%" alt="ReactConnection — Full-Stack CRUD App" />
  </a>
</div>

<p align="center">
  <a href="https://hariharan1882.github.io"><b>← Back to Full Black &amp; Red Portfolio</b></a> &nbsp;•&nbsp;
  <a href="https://github.com/Hariharan1882"><b>GitHub Profile</b></a>
</p>

---

## Overview

**ReactConnection** is a full-stack Employee Management CRUD web application connecting a **React 19** + **Bootstrap 5** frontend to a live backend **REST API** via a clean **Axios** service layer.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React `19.2`, React Router DOM `v7` |
| UI Components | Bootstrap `5.3` & React Bootstrap |
| HTTP Client | Axios `1.13` |
| API Base URL | `http://localhost:8080/api/employee` |

## REST API Service (`src/services/EmployeeService.js`)

| Method | Action | Service Function |
| --- | --- | --- |
| `GET` | Fetch all employees | `getEmployees()` |
| `POST` | Create a new employee | `createEmployee(employee)` |
| `GET` | Get employee by ID | `getEmployeeById(employeeId)` |
| `PUT` | Update an existing employee | `updateEmployee(employeeId, employee)` |
| `DELETE` | Delete an employee | `deleteEmployee(employeeId)` |

## Project Structure

```text
REACTCONNECTION/
└── reactconnection/
    └── src/
        ├── components/
        │   ├── header.js
        │   ├── list.js
        │   ├── view.js
        │   └── createorupdate.js
        └── services/
            └── EmployeeService.js
```

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Hariharan1882/REACTCONNECTION.git
cd REACTCONNECTION/reactconnection

# 2. Install dependencies
npm install

# 3. Run the frontend (ensure backend API runs on port 8080)
npm start
```

---

<div align="center">
  <sub>Built by <b>Hari Haran</b> (<a href="https://github.com/Hariharan1882">@Hariharan1882</a>)</sub>
</div>
