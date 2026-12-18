# IDX Property Search

1. Project Overview
This is a property listing application that allows users to browse, search, filter, and sort real estate listings.

Features
- Property search with filters (city, price range, beds baths)
- Option to sort by price, date listed, square feet, or beds
- Pagination with ellipsus and previous/next arrows
- Property details page (photo gallery, property details, map, open houses)


2. Technology Stack
Category            Technology                      Version
Frontend            [React, Tailwind CSS, Vite]     [19.3.1, 4.3.3, 8.3.4]
Backend             [Node.js, Express]              [22.13.0, 5.2.1]
Database            [MySQL]                         [8.4.11]
Database management [Docker]                        [29.9.3]
Frontend Testing    [Jest]                          [30.5.2]
Backend Testing     [Jest, Supertest]               [30.5.2, 7.3.2]


3. Application Architecture
[To be added]

4. Prerequisites
Before installing the application, ensure the following software is installed:
Node.js and npm
Docker Desktop
Git
MySQL Workbench (optional, for database inspection)


5. Local Installation and Setup
Step 1: Clone the Repository
git clone https://github.com/LeekOnionRings/IDX-Exchange-SDE.git
cd IDX-Exchange-SDE

Step 2: Start the Database
docker run --name rets-mysql \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=rets \
  -p 3306:3306 \
  -d mysql:8.0

# Import property data
docker exec -i idx-mysql-local mysql -u root -prootpass rets < rets_property.sql

# Import open house data
docker exec -i idx-mysql-local mysql -uroot -prootpass rets < rets_openhouse.sql

Note: Ensure the MYSQL container is running before importing

Step 3: Backend Setup
# Install Backend Dependencies
cd backend
npm install

# Navigate to the backend directory and create a backend/.env file to configure nevironemnt variables
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=any_password
DB_NAME=rets
PORT=5000

# Start the backend
npm run dev

The backend server will run on http://localhost:5000

Step 4: Frontend Setup
# Install frontend Dependencies
cd frontend
npm install

# Start the frontend
npm start

The frontend will run on http://localhost:3000


6. Project Structure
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


7. API Reference
# API Health Check

Base URL: http://localhost:PORT/api/health

Endpoint
Method	    Endpoint	    Description
GET	        /api/health	    Check API health and verify database connectivity.

Example Requests:
GET /api/health

Example Responses:

Healthy API (200 OK)
Returned when the API is running and successfully connects to the database.
json
{
  "status": "ok",
  "database": "connected"
}

Database Connection Failure (500 Internal Server Error)
Returned when the database connection or query fails.
json
{
  "status": "error",
  "database": "disconnected"
}

Response Fields
Field	    Description
status	    Overall API health status (ok or error).
database	Database connectivity status (connected or disconnected).

Status Codes
Status	    Description
200	        API is running and database connection is successful.
500	        Database query failed or database connection is unavailable.

Implementation Details
    - Executes SELECT 1 to verify database connectivity.
    - Uses the database connection pool to perform the health check.
    - Returns a JSON response indicating API and database status.
    - Logs database errors to the server console.

Note: This endpoint is intended for monitoring API availability and verifying database connectivity without retrieving or modifying application data.

# Properties List
Base URL: http://localhost:PORT/api/properties

Endpoints
Method	Endpoint	        Description
GET	    /	                Retrieve properties with filtering, sorting, and pagination.
GET	    /:id	            Retrieve a property by listing ID.
GET	    /:id/openhouses	    Retrieve a property's open house events, ordered by date and time.

Query Parameters:
Parameter	            Description
limit, offset	        Pagination (default: 20 and 0).
city, zipcode	        Filter by city or ZIP code.
minPrice, maxPrice	    Filter by price range.
beds, baths	            Filter by bedrooms and bathrooms. Values ≥ 10 use minimum-value matching.
sortBy	                price, beds, dateListed, or squareFeet.
sortOrder	            ASC or DESC (default: ASC).

Example Requests:
GET /api/properties?city=Irvine&minPrice=200000&beds=3&limit=10
GET /api/properties/123456
GET /api/properties/123456/openhouses

Example Responses:

Properties (200 OK)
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

Single Property (200 OK)
json
{
  "L_ListingID": "123456",
  "L_City": "Irvine",
  "L_SystemPrice": 250000
}

Open Houses (200 OK)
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

Error Responses
Status	        Description
400	            Invalid ID or query parameter.
404	            Property not found.
500	            Database query failure.


8. Database Schema
[To be added]


9. Testing
# The project uses Jest for automated testing.
Backend Tests
cd backend
npm run test

Frontend Tests
cd frontend
npm test

# Test Coverage
The target coverage for critical backend routes and frontend components is at least 70%.


9. Known Issues
[To be added]


10. Future Improvements
[To be added]

