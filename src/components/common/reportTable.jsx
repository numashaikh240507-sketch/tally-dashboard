import { useState } from "react";

export default function ReportTable({ data }) {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  if (!data || data.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#1B5E20",
          fontWeight: "bold",
        }}
      >
        No Data Found
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  const sortedData = [...data];

  if (sortConfig.key) {
    sortedData.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === "asc"
          ? -1
          : 1;
      }

      if (aValue > bValue) {
        return sortConfig.direction === "asc"
          ? 1
          : -1;
      }

      return 0;
    });
  }

  const handleSort = (column) => {
    let direction = "asc";

    if (
      sortConfig.key === column &&
      sortConfig.direction === "asc"
    ) {
      direction = "desc";
    }

    setSortConfig({
      key: column,
      direction,
    });
  };

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      <thead>
        <tr
          style={{
            background: "#E8F5E9",
          }}
        >
          {columns.map((column) => (
            <th
              key={column}
              onClick={() =>
                handleSort(column)
              }
              style={{
                ...cellStyle,
                cursor: "pointer",
              }}
            >
              {column
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) =>
                  str.toUpperCase()
                )}

              {sortConfig.key === column &&
                (sortConfig.direction === "asc"
                  ? " ▲"
                  : " ▼")}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {sortedData.map((row, index) => (
          <tr key={index}>
            {columns.map((column) => (
              <td
                key={column}
                style={cellStyle}
              >
                {row[column]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const cellStyle = {
  border: "1px solid #C8E6C9",
  padding: "12px",
  textAlign: "left",
  color: "#1B5E20",
};