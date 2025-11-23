# Portfolio Frontend – COMP229 Assignment 3

This React application is the frontend for the Portfolio backend (Assignment 2).

## Features

- List, add, edit, and delete Users
- List, add, edit, and delete Projects
- List, add, edit, and delete Services
- List, add, edit, and delete Contacts
- Data is loaded from and saved to the backend REST API.

## Configuration

The app uses `VITE_API_URL` to connect to the backend. You can set it in a `.env` file:

```bash
VITE_API_URL="https://backendassignment2-s2t4.onrender.com/api"
```

If `VITE_API_URL` is not set, it defaults to the URL above.
