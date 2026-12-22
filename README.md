<div align="center">

# ReactConnection

**Full-stack Employee Management CRUD web app integrating React 19, Axios & Bootstrap 5 with a REST API.**

![React 19](https://img.shields.io/badge/React-19-0ea5e9?style=for-the-badge&logo=react&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-REST_Client-334155?style=for-the-badge&logo=axios&logoColor=38bdf8)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-1e293b?style=for-the-badge&logo=bootstrap&logoColor=38bdf8)
![Status](https://img.shields.io/badge/Status-Full--Stack_CRUD-10b981?style=for-the-badge)

</div>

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
git clone https://github.com/Hariharan1882/REACTCONNECTION.git
cd REACTCONNECTION/reactconnection
npm install
npm start
```

> Ensure your backend REST API is running at `http://localhost:8080/api/employee`.

---

<div align="center">
  <sub>Built by <b>Hari Haran</b> (<a href="https://github.com/Hariharan1882">@Hariharan1882</a>)</sub>
</div>
