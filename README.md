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


# Prerequisites
Before installing the application, ensure the following software is installed:
Node.js and npm, Docker Desktop, Git, MySQL Workbench (optional, for database inspection)


# Local Installation and Setup
Step 1: Clone the Repository
```bash
git clone https://github.com/LeekOnionRings/IDX-Exchange-SDE.git
cd IDX-Exchange-SDE
```

Step 2: Start the Database
```bash
docker run --name idx-mysql-local \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=rets \
  -p 3306:3306 \
  -d mysql:8.0
```

Import property data
```bash
docker exec -i idx-mysql-local mysql -u root -pyour_pass rets < rets_property.sql
```

Import open house data
```bash
docker exec -i idx-mysql-local mysql -u root -pyour_pass rets < rets_openhouse.sql
```

Note: Ensure the MYSQL container is running before and make sure the files are actually in the repository root.

Step 3: Backend Setup - Install Backend Dependencies
```bash
cd backend
npm install
```

Navigate to the backend directory and create a backend/.env file to configure environemnt variables
```bash
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_pass
DB_NAME=rets
PORT=5000
```

Start the backend
```bash
npm run dev
```

The backend server will run on http://localhost:5000

Step 4: Frontend Setup - Install frontend Dependencies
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
The application uses two primary database tables: rets_property and rets_openhouse. These tables store real estate listing information and their associated open house schedules.

## rets_property
The `rets_property` table stores information about individual real estate listings. Each property is uniquely identified by its `L_ListingID`, which is also used to retrieve its associated open house information.

| Column | Description |
|---|---|
| `L_ListingID` | Unique identifier for a property listing. Used to retrieve individual properties and link open houses to their associated property. |
| `L_SystemPrice` | Current listing price of the property. |
| `L_Address` | Street address of the property. |
| `L_City` | City where the property is located. |
| `L_State` | State where the property is located. |
| `L_Zip` | ZIP code of the property. |
| `L_Keyword2` | Number of bedrooms. |
| `LM_Dec_3` | Number of bathrooms. |
| `LM_Int2_3` | Property square footage. |
| `L_Photos` | JSON-formatted string containing URLs for the property's images. |
| `YearBuilt` | Year the property was constructed. |
| `L_Remarks` | Description of the property. |
| `L_Type_` | Type or category of property. |
| `L_Status` | Current listing status. |
| `LotSizeAcres` | Size of the property lot in acres. |
| `StoriesTotal` | Total number of stories in the property. |
| `Heating` | Heating information. |
| `Cooling` | Cooling information. |
| `ListAgentFullName` | Full name of the listing agent. |
| `LO1_OrganizationName` | Name of the real estate organization associated with the listing. |
| `LMD_MP_Latitude` | Geographic latitude coordinate of the property. |
| `LMD_MP_Longitude` | Geographic longitude coordinate of the property. |
| `OnMarketDate` | Date the property was listed on the market. |

## rets_openhouse
The `rets_openhouse` table stores scheduled open house events associated with individual property listings.

| Column | Description |
|---|---|
| `L_ListingID` | Identifies the property associated with the open house event. Links to `rets_property.L_ListingID`. |
| `OpenHouseDate` | Date when the open house is scheduled to take place. |
| `OH_StartTime` | Scheduled starting time of the open house. |
| `all_data` | JSON object containing the complete original feed record, including additional information such as `OpenHouseRemarks`. |


# Testing
The project uses Jest for automated testing.

**Backend Tests**
```bash
cd backend
npm run test
```

**Frontend Tests**
```bash
cd frontend
npm test
```

**Test Coverage** - The target coverage for critical backend routes and frontend components is at least 70%.


# Known Issues
- Missing Property Images: Some property listings may not have available images or may contain broken image URLs. A placeholder image is displayed when an image cannot be loaded.
- Incomplete Property Information: Certain property listings may have missing information, such as bedrooms, bathrooms, or square footage. Missing values are displayed as "N/A".
- Some fields, such as L_Photos, are stored in JSON format and require parsing before they can be displayed. Invalid JSON data may prevent images from displaying correctly.
- Map Availability: Property maps are only displayed when valid latitude and longitude coordinates are available.


# Future Improvements
- UX/UI improvements, especially on error pages. The only way to go back for now is through the back button.

