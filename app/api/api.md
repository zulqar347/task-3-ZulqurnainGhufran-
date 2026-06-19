# Users API Documentation

This API manages user profiles stored in MongoDB. It is split into two route files: a collection route (`/api/Users`) and an individual dynamic item route (`/api/Users/[name]`).

---

## Routes Summary

### Collection Routes (`/api/Users`)

| Method   | Endpoint     | Description                            | Status Codes        |
| :------- | :----------- | :------------------------------------- | :------------------ |
| **GET**  | `/api/Users` | Fetch all users from the database      | `200`, `500`        |
| **POST** | `/api/Users` | Create a new user with required fields | `201`, `400`, `500` |

### Individual Dynamic Routes (`/api/Users/[name]`)

| Method     | Endpoint            | Description                              | Status Codes        |
| :--------- | :------------------ | :--------------------------------------- | :------------------ |
| **GET**    | `/api/Users/[name]` | Fetch a single user by their name        | `200`, `400`, `500` |
| **PUT**    | `/api/Users/[name]` | Update specific fields of a user by name | `200`, `404`, `500` |
| **DELETE** | `/api/Users/[name]` | Permanently remove a user by name        | `200`, `404`, `500` |

---

## Endpoint Details

### 1. Fetch All Users

- **Route:** `GET /api/Users`
- **Description:** Retrieves an array containing every user document present in the database.
- **Success Response (`200 OK`):**
  ```json
  {
    "users": [
      {
        "_id": "64f1a2b3c4e5f6a7b8c9d0e1",
        "name": "Alex Carter",
        "email": "alex@example.com",
        "role": "user",
        "isActive": true
      }
    ]
  }
  ```
