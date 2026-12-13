# Employee Management Dashboard

Practice React application for listing, searching, and adding employee records using the DummyJSON REST API, with Redux Toolkit for state management.

## Technology stack

- React (functional components and hooks)
- Redux Toolkit and Redux Thunk (`createAsyncThunk`)
- React Router
- Axios
- Vite
- Custom CSS

## Installation and execution

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Redirects to `/employees` |
| `/employees` | Employee listing with table, search, filters, sorting, pagination, and 60s polling |
| `/employees/add` | Add employee form |

## Project folder structure

```
src/
├── app/
│   └── store.js                 # Redux store configuration
├── features/
│   └── employees/
│       ├── employeeSlice.js     # Employees state and reducers
│       └── employeeThunks.js    # Async GET and POST thunks
├── services/
│   └── employeeService.js       # Axios API calls
├── components/
│   ├── DataTable/
│   ├── SearchBar/
│   └── Loader/
├── pages/
│   ├── EmployeeList.jsx
│   └── AddEmployee.jsx
├── App.jsx
└── main.jsx
```

## Redux store structure (`employees` slice)

| Field | Purpose |
|-------|---------|
| `serverEmployees` | Users returned from GET `/users` |
| `localEmployees` | Users created via POST (kept client-side; not persisted on DummyJSON) |
| `fetchStatus` | GET lifecycle: `idle`, `loading`, `succeeded`, `failed` |
| `fetchError` | GET error message |
| `createStatus` | POST lifecycle: `idle`, `loading`, `succeeded`, `failed` |
| `createError` | POST error message |
| `createSuccessMessage` | Success notification after add |
| `lastRefreshed` | ISO timestamp updated on each successful GET |

The listing page displays `[...serverEmployees, ...localEmployees]` so new rows remain visible after polling refreshes.

Search, filters, sorting, and pagination are managed in component state on the listing page and are unchanged when GET updates Redux.

## API integration

**GET employees:** `https://dummyjson.com/users?limit=0`

- Fetches all records for client-side table operations.
- Called on initial mount, every 60 seconds while the list page is mounted, and on Retry.

**POST employee:** `https://dummyjson.com/users/add`

Request body shape:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "age": 30,
  "gender": "male",
  "email": "john.doe@example.com",
  "phone": "1234567890",
  "company": { "department": "Engineering" }
}
```

Axios lives only in `employeeService.js`. Components dispatch thunks from `employeeThunks.js`.

## Polling implementation and cleanup

In `EmployeeList.jsx`:

1. On mount: `dispatch(fetchEmployees())`.
2. `setInterval` every 60_000 ms dispatches the same thunk.
3. `useEffect` cleanup calls `clearInterval` when leaving the route (component unmount).

Overlapping GET requests are reduced via `condition` on `fetchEmployees` (skip dispatch while `fetchStatus === 'loading'`). Background refreshes keep existing rows visible and show a “Refreshing…” message; failed background refresh shows a warning without clearing the table.

## Architectural decisions

- **Service layer** isolates HTTP from Redux and UI.
- **Separate GET and POST status fields** avoid cross-feature loading and error conflation.
- **`serverEmployees` vs `localEmployees`** separates API-backed data from client-only POST results.
- **Client-side table UX** on a full GET dataset (`limit=0`); suitable for DummyJSON scale, not for very large server-side datasets without API changes.
- **Custom CSS and small presentational components** instead of a UI framework.

## DummyJSON limitations

- POST `/users/add` **simulates** creation and returns a user object; it does **not** permanently store new users.
- A subsequent GET will **not** include posted users from the server; this app appends them to `localEmployees` in Redux.
- IDs returned from POST are simulated.

## Screenshots

Captured from the running app:

- `docs/screenshots/employee-list.png`
- `docs/screenshots/add-employee.png`