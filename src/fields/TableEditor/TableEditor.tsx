'use client'

import React, { useEffect, useState } from 'react'
import { useField } from '@payloadcms/ui'
import { DialogComp } from '@/components/AdminDialog'

type Cell = {
  text?: string
  bg?: string
}

type Row = {
  cells: Cell[]
}

const TableEditor: React.FC<any> = (props) => {
  const { path, permission, readOnly } = props

  const { value, setValue } = useField<Row[]>({ path })
  const [headers, setHeaders] = useState<string[]>([])
  const rows: Row[] = value || []

  useEffect(() => {
    const columnCount = rows[0]?.cells?.length || 0

    if (headers.length !== columnCount) {
      setHeaders(Array.from({ length: columnCount }, (_, i) => headers[i] || `Column ${i + 1}`))
    }
  }, [rows])

  const updateHeader = (index: number, text: string) => {
    const newHeaders = [...headers]
    newHeaders[index] = text
    setHeaders(newHeaders)
  }

  const addRow = () => {
    const columnCount = rows[0]?.cells?.length || 3

    const newRow = {
      cells: Array.from({ length: columnCount }, () => ({ text: '' })),
    }

    setValue([...rows, newRow])
  }

  const addColumn = () => {
    const newRows = rows.map((row) => ({
      ...row,
      cells: [...row.cells, { text: '' }],
    }))

    setValue(newRows)
  }

  const updateCell = (r: number, c: number, text: string) => {
    const newRows = [...rows]
    newRows[r].cells[c].text = text
    setValue(newRows)
  }
  const removeRow = (rowIndex: number) => {
    const newRows = rows.filter((_, i) => i !== rowIndex)
    setValue(newRows)
  }

  const removeColumn = (colIndex: number) => {
    const newRows = rows.map((row) => ({
      ...row,
      cells: row.cells.filter((_, i) => i !== colIndex),
    }))

    setValue(newRows)
  }
  return (
    <div>
      <DialogComp />
      <button type="button" onClick={addRow}>
        Add Row
      </button>

      <button type="button" onClick={addColumn} style={{ marginLeft: 10 }}>
        Add Column
      </button>

      <div style={{ overflow: 'scroll', width: '45vw' }}>
        <table
          style={{
            borderCollapse: 'collapse',
            marginTop: 10,
            background: 'red',
          }}
        >
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>
                  <input value={header} onChange={(e) => updateHeader(index, e.target.value)} />

                  <button
                    type="button"
                    onClick={() => removeColumn(index)}
                    style={{ marginLeft: 6 }}
                  >
                    ❌
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIndex) => (
              <tr key={rIndex}>
                {row.cells.map((cell, cIndex) => (
                  <td key={cIndex} style={{ border: '1px solid #ccc' }}>
                    <input
                      value={cell.text || ''}
                      onChange={(e) => updateCell(rIndex, cIndex, e.target.value)}
                    />
                  </td>
                ))}

                <td>
                  <button type="button" onClick={() => removeRow(rIndex)}>
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TableEditor
