# IDX Property Search

# Project Overview
This is a property listing application that allows users to browse, search, filter, and sort real estate listings.

Features:
- Property search with filters (city, price range, beds baths)
- Option to sort by price, date listed, square feet, or beds
- Pagination with ellipsus and previous/next arrows
- Property details page (photo gallery, property details, map, open houses)


# Technology Stack
- Frontend            [React, Tailwind CSS, Vite]     [19.3.1, 4.3.3, 8.3.4]
- Backend             [Node.js, Express]              [22.13.0, 5.2.1]
- Database            [MySQL]                         [8.4.11]
- Database management [Docker]                        [29.9.3]
- Frontend Testing    [Jest]                          [30.5.2]
- Backend Testing     [Jest, Supertest]               [30.5.2, 7.3.2]


# Application Architecture
[To be added]

# Prerequisites
Before installing the application, ensure the following software is installed:
Node.js and npm
Docker Desktop
Git
MySQL Workbench (optional, for database inspection)


# Local Installation and Setup
Step 1: Clone the Repository
```bash
git clone https://github.com/LeekOnionRings/IDX-Exchange-SDE.git
cd IDX-Exchange-SDE
```

Step 2: Start the Database
```bash
docker run --name rets-mysql \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=rets \
  -p 3306:3306 \
  -d mysql:8.0
```

Import property data
```bash
docker exec -i idx-mysql-local mysql -u root -prootpass rets < rets_property.sql
```

Import open house data
```bash
docker exec -i idx-mysql-local mysql -uroot -prootpass rets < rets_openhouse.sql
```

Note: Ensure the MYSQL container is running before importing

Step 3: Backend Setup
Install Backend Dependencies
```bash
cd backend
npm install
```

Navigate to the backend directory and create a backend/.env file to configure nevironemnt variables
```bash
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=any_password
DB_NAME=rets
PORT=5000
```

Start the backend
```bash
npm run dev
```

The backend server will run on http://localhost:5000

Step 4: Frontend Setup
Install frontend Dependencies
```bash
cd frontend
npm install
```

Start the frontend
```bash
npm start
```

The frontend will run on http://localhost:3000


# Project Structure
```text
IDX-Exchange-SDE/
├── .github/
│   └── pull_request_template.md
├── backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── db.js
│   │   ├── routes/
│   │   │   └── properties.js
│   │   └── index.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── pages/
│   ├── vite.config.js
│   └── package.json
└── README.md
```


# API Reference
## API Health Check
Base URL: http://localhost:PORT/api/health

Endpoint:
- GET /api/health	    (Check API health and verify database connectivity)

Example Requests:
```GET /api/health```

Example Responses:
Healthy API (200 OK)
Returned when the API is running and successfully connects to the database.
```bash
json
{
  "status": "ok",
  "database": "connected"
}
```

Database Connection Failure (500 Internal Server Error)
Returned when the database connection or query fails.
```bash
json
{
  "status": "error",
  "database": "disconnected"
}
```

Response Fields:
- status	    (Overall API health status (ok or error))
- database	    (Database connectivity status (connected or disconnected))

Status Codes:
- 200	        (API is running and database connection is successful.)
- 500	        (Database query failed or database connection is unavailable.)

Implementation Details:
    - Executes SELECT 1 to verify database connectivity.
    - Uses the database connection pool to perform the health check.
    - Returns a JSON response indicating API and database status.
    - Logs database errors to the server console.

Note: This endpoint is intended for monitoring API availability and verifying database connectivity without retrieving or modifying application data.

## Properties List
Base URL: http://localhost:PORT/api/properties

Endpoints:
- GET /                  (Retrieve properties with filtering, sorting, and pagination.)
- GET /:id	             (Retrieve a property by listing ID.)
- GET /:id/openhouses    (Retrieve a property's open house events, ordered by date and time.)

Query Parameters:
- limit, offset	        (Pagination (default: 20 and 0))
- city, zipcode	        (Filter by city or ZIP code)
- minPrice, maxPrice	(Filter by price range)
- beds, baths	        (Filter by bedrooms and bathrooms. Values ≥ 10 use min-value matching)
- sortBy	            (price, beds, dateListed, or squareFeet)
- sortOrder	            (ASC or DESC (default: ASC))

Example Requests:
```bash
GET /api/properties?city=Irvine&minPrice=200000&beds=3&limit=10 
GET /api/properties/123456
GET /api/properties/123456/openhouses
```

Example Responses:

Properties (200 OK)
```bash
json
{
  "total": 42,
  "limit": 10,
  "offset": 0,
  "results": [
    {
      "L_ListingID": "123456",
      "L_City": "Irvine",
      "L_SystemPrice": 250000
    }
  ]
}
```

Single Property (200 OK)
```bash
json
{
  "L_ListingID": "123456",
  "L_City": "Irvine",
  "L_SystemPrice": 250000
}
```

Open Houses (200 OK)
```bash
json
[
  {
    "L_ListingID": "123456",
    "OpenHouseDate": "2026-12-19",
    "OH_StartTime": "10:00:00",
    "OH_EndTime": "13:00:00",
    "all_data": "{\OpenHouseRemarks\}": "\Lovely house!\"
  }
]
```

Error Responses:
- 400 (Invalid ID or query parameter)
- 404 (Property not found)
- 500 (Database query failure)


# Database Schema
[To be added]


# Testing
The project uses Jest for automated testing.

**Backend Tests**
cd backend
npm run test

**Frontend Tests**
cd frontend
npm test

**Test Coverage**
The target coverage for critical backend routes and frontend components is at least 70%.


# Known Issues
[To be added]


# Future Improvements
[To be added]

