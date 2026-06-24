export default function DateFilter({
  filterType,
  setFilterType,
  fromDate,
  setFromDate,
  toDate,
  setToDate
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
        flexWrap: "wrap"
      }}
    >
      <button onClick={() => setFilterType("currentMonth")}>
        Current Month
      </button>

      <button onClick={() => setFilterType("lastMonth")}>
        Last Month
      </button>

      <button onClick={() => setFilterType("currentYear")}>
        Current Year
      </button>

      <button onClick={() => setFilterType("custom")}>
        Custom Range
      </button>

      <button onClick={() => setFilterType("all")}>
        All
      </button>

      {filterType === "custom" && (
        <>
          <input
            type="date"
            value={fromDate}
            onChange={(e) =>
              setFromDate(e.target.value)
            }
          />

          <input
            type="date"
            value={toDate}
            onChange={(e) =>
              setToDate(e.target.value)
            }
          />
        </>
      )}
    </div>
  );
}