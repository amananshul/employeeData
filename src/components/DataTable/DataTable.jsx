import { useMemo, useState } from 'react'
import './DataTable.css'

const PAGE_SIZE = 10

function getCellValue(row, column) {
  const value = column.accessor(row)
  return value == null ? '' : String(value)
}

function DataTable({ columns, data, globalSearch = '' }) {
  const [columnFilters, setColumnFilters] = useState({})
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [page, setPage] = useState(1)

  const handleColumnFilterChange = (key, value) => {
    setColumnFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  const handleSort = (column) => {
    if (!column.sortable) return
    setSortConfig((prev) => {
      if (prev.key === column.key) {
        return {
          key: column.key,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        }
      }
      return { key: column.key, direction: 'asc' }
    })
    setPage(1)
  }

  const handleReset = () => {
    setColumnFilters({})
    setSortConfig({ key: null, direction: 'asc' })
    setPage(1)
  }

  const processedRows = useMemo(() => {
    let rows = [...data]

    const searchTerm = globalSearch.trim().toLowerCase()
    if (searchTerm) {
      rows = rows.filter((row) =>
        columns.some((col) =>
          getCellValue(row, col).toLowerCase().includes(searchTerm),
        ),
      )
    }

    columns.forEach((col) => {
      if (!col.filterable) return
      const filterValue = (columnFilters[col.key] || '').trim().toLowerCase()
      if (!filterValue) return
      rows = rows.filter((row) =>
        getCellValue(row, col).toLowerCase().includes(filterValue),
      )
    })

    if (sortConfig.key) {
      const column = columns.find((c) => c.key === sortConfig.key)
      if (column) {
        const direction = sortConfig.direction === 'asc' ? 1 : -1
        rows.sort((a, b) => {
          const aVal = getCellValue(a, column)
          const bVal = getCellValue(b, column)
          const aNum = Number(aVal)
          const bNum = Number(bVal)
          if (aVal !== '' && bVal !== '' && !Number.isNaN(aNum) && !Number.isNaN(bNum)) {
            return (aNum - bNum) * direction
          }
          return aVal.localeCompare(bVal, undefined, { sensitivity: 'base' }) * direction
        })
      }
    }

    return rows
  }, [data, globalSearch, columnFilters, sortConfig, columns])

  const totalPages = Math.max(1, Math.ceil(processedRows.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const pageRows = processedRows.slice(startIndex, startIndex + PAGE_SIZE)

  if (data.length === 0) {
    return <p className="data-table-empty">No employee records available.</p>
  }

  if (processedRows.length === 0) {
    return (
      <div className="data-table-empty-block">
        <p className="data-table-empty">No records match your filters.</p>
        <button type="button" className="data-table-btn" onClick={handleReset}>
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className="data-table">
      <div className="data-table-toolbar">
        <p className="data-table-summary">
          Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, processedRows.length)} of{' '}
          {processedRows.length} (total {data.length})
        </p>
        <button type="button" className="data-table-btn data-table-btn-secondary" onClick={handleReset}>
          Reset filters & sort
        </button>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table-grid">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col">
                  <button
                    type="button"
                    className={`data-table-sort${column.sortable ? '' : ' data-table-sort-static'}`}
                    onClick={() => handleSort(column)}
                    disabled={!column.sortable}
                  >
                    {column.label}
                    {sortConfig.key === column.key && (
                      <span className="data-table-sort-icon" aria-hidden="true">
                        {sortConfig.direction === 'asc' ? ' ▲' : ' ▼'}
                      </span>
                    )}
                  </button>
                  {column.filterable && (
                    <input
                      type="text"
                      className="data-table-filter"
                      placeholder={`Filter ${column.label}`}
                      value={columnFilters[column.key] || ''}
                      onChange={(e) => handleColumnFilterChange(column.key, e.target.value)}
                      aria-label={`Filter by ${column.label}`}
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.key}>{getCellValue(row, column)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="data-table-pagination">
        <button
          type="button"
          className="data-table-btn"
          disabled={safePage <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Previous
        </button>
        <span className="data-table-page-info">
          Page {safePage} of {totalPages}
        </span>
        <button
          type="button"
          className="data-table-btn"
          disabled={safePage >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default DataTable