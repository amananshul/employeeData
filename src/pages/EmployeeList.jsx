import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DataTable from '../components/DataTable/DataTable'
import Loader from '../components/Loader/Loader'
import SearchBar from '../components/SearchBar/SearchBar'
import { fetchEmployees } from '../features/employees/employeeThunks'
import './EmployeeList.css'

const POLL_INTERVAL_MS = 60_000

const EMPLOYEE_COLUMNS = [
  { key: 'id', label: 'Employee ID', accessor: (row) => row.id, sortable: true, filterable: true },
  { key: 'firstName', label: 'First Name', accessor: (row) => row.firstName, sortable: true, filterable: true },
  { key: 'lastName', label: 'Last Name', accessor: (row) => row.lastName, sortable: true, filterable: true },
  { key: 'email', label: 'Email', accessor: (row) => row.email, sortable: true, filterable: true },
  { key: 'gender', label: 'Gender', accessor: (row) => row.gender, sortable: true, filterable: true },
  { key: 'age', label: 'Age', accessor: (row) => row.age, sortable: true, filterable: true },
  { key: 'phone', label: 'Phone', accessor: (row) => row.phone, sortable: true, filterable: true },
  {
    key: 'department',
    label: 'Department',
    accessor: (row) => row.company?.department,
    sortable: true,
    filterable: true,
  },
]

function formatLastRefreshed(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString()
}

function EmployeeList() {
  const dispatch = useDispatch()
  const {
    serverEmployees,
    localEmployees,
    fetchStatus,
    fetchError,
    lastRefreshed,
  } = useSelector((state) => state.employees)
  const [globalSearch, setGlobalSearch] = useState('')

  const displayEmployees = useMemo(
    () => [...serverEmployees, ...localEmployees],
    [serverEmployees, localEmployees],
  )

  useEffect(() => {
    dispatch(fetchEmployees())

    const intervalId = setInterval(() => {
      dispatch(fetchEmployees())
    }, POLL_INTERVAL_MS)

    return () => {
      clearInterval(intervalId)
    }
  }, [dispatch])

  const columns = useMemo(() => EMPLOYEE_COLUMNS, [])

  const isInitialLoading = fetchStatus === 'loading' && displayEmployees.length === 0
  const isBackgroundRefresh = fetchStatus === 'loading' && displayEmployees.length > 0

  return (
    <main className="employee-list">
      <header className="employee-list-header">
        <h1>Employee List</h1>
        <p className="employee-list-meta">
          Last refreshed:{' '}
          <time dateTime={lastRefreshed || undefined}>{formatLastRefreshed(lastRefreshed)}</time>
        </p>
      </header>

      {isInitialLoading && <Loader />}

      {fetchStatus === 'failed' && (
        <div className="employee-list-error" role="alert">
          <p>{fetchError}</p>
          <button
            type="button"
            className="employee-list-retry"
            onClick={() => dispatch(fetchEmployees())}
          >
            Retry
          </button>
        </div>
      )}

      {fetchError && fetchStatus === 'succeeded' && displayEmployees.length > 0 && (
        <div className="employee-list-warning" role="status">
          <p>Background refresh failed: {fetchError}</p>
        </div>
      )}

      {!isInitialLoading && fetchStatus !== 'failed' && displayEmployees.length > 0 && (
        <>
          <div className="employee-list-controls">
            <SearchBar value={globalSearch} onChange={setGlobalSearch} />
          </div>
          {isBackgroundRefresh && (
            <p className="employee-list-refreshing" aria-live="polite">
              Refreshing…
            </p>
          )}
          <DataTable columns={columns} data={displayEmployees} globalSearch={globalSearch} />
        </>
      )}

      {!isInitialLoading && fetchStatus === 'succeeded' && displayEmployees.length === 0 && (
        <p className="employee-list-empty">No employee records available.</p>
      )}
    </main>
  )
}

export default EmployeeList