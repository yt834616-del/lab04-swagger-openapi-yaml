# Lab 4 - Swagger OpenAPI YAML

## Project Description
This project demonstrates how to create and document REST APIs using Express.js and Swagger OpenAPI.

## Technologies Used
- Node.js
- TypeScript
- Express.js
- Swagger UI Express
- YAML
- OpenAPI 3.0.3

## Project Structure
```text
lab04-swagger-openapi-yaml/
├── screenshots/
├── src/
│   ├── routes/
│   │   ├── customers.routes.ts
│   │   ├── products.routes.ts
│   │   └── orders.routes.ts
│   ├── types/
│   │   └── domain.types.ts
│   └── index.ts
├── openapi.yaml
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /customers | Get all customers |
| GET | /products | Get all products |
| GET | /orders | Get all orders |

## How to Run

1. Install dependencies:
   `npm install`

2. Start the server:
   `npx tsx src/index.ts`

3. Open Swagger UI:
   `http://localhost:3000/api-docs`

## API Testing Results

All three GET endpoints were tested successfully.

- Customers API: Status 200
- Products API: Status 200
- Orders API: Status 200

## Conclusion

This lab helped me understand how to build REST APIs using Express.js and document API endpoints with Swagger OpenAPI YAML.