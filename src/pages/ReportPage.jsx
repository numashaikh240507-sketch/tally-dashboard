import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import { useParams } from "react-router-dom";
import { useState } from "react";

import ReportTable from "../components/common/reportTable";
import SearchBar from "../components/common/searchBar";
import DateFilter from "../components/common/dateFilter";
import ExportButtons from "../components/common/exportButtons";
import Pagination from "../components/common/pagination";

import { reports } from "../config/reportConfig";
import { getReportData } from "../services/reportService";

export default function ReportPage() {
  const { reportId } = useParams();

  const selectedReport = reports.find(
    (r) => r.id === reportId
  );

  const reportData = getReportData(reportId);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] =
    useState("all");

    const [fromDate, setFromDate] =
  useState("");

const [toDate, setToDate] =
  useState("");
  const [currentPage, setCurrentPage] =
    useState(1);

  const recordsPerPage = 5;

  const filteredData = reportData.filter(
    (item) => {
const itemDate = new Date(item.date);

const today = new Date();

let matchesDate = true;

if (
  filterType === "currentMonth"
) {
  matchesDate =
    itemDate.getMonth() ===
      today.getMonth() &&
    itemDate.getFullYear() ===
      today.getFullYear();
}

if (
  filterType === "currentYear"
) {
  matchesDate =
    itemDate.getFullYear() ===
    today.getFullYear();
}

if (
  filterType === "lastMonth"
) {
  const lastMonth =
    today.getMonth() - 1;

  matchesDate =
    itemDate.getMonth() ===
      lastMonth &&
    itemDate.getFullYear() ===
      today.getFullYear();
}

if (
  filterType === "custom" &&
  fromDate &&
  toDate
) {
  matchesDate =
    itemDate >=
      new Date(fromDate) &&
    itemDate <=
      new Date(toDate);
}
      const searchField =
        item.party ||
        item.account ||
        item.asset ||
        item.income ||
        "";

      const matchesSearch =
        searchField
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
  matchesSearch &&
  matchesDate
);
    }
  );

  const totalPages = Math.ceil(
    filteredData.length / recordsPerPage
  );

  const startIndex =
    (currentPage - 1) * recordsPerPage;

  const paginatedData =
    filteredData.slice(
      startIndex,
      startIndex + recordsPerPage
    );

  return (
    <div
      style={{
        display: "flex",
        background: "#E8F5E9",
        minHeight: "100vh"
      }}
    >
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          width: "100%"
        }}
      >
        <Header />

        <div
          style={{
            padding: "30px"
          }}
        >
          <h1
            style={{
              color: "#1B5E20",
              marginBottom: "20px"
            }}
          >
            {selectedReport?.name || reportId}
          </h1>

          <DateFilter
  filterType={filterType}
  setFilterType={setFilterType}
  fromDate={fromDate}
  setFromDate={setFromDate}
  toDate={toDate}
  setToDate={setToDate}
/>

          <SearchBar
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <ExportButtons
            data={filteredData}
          />

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              marginTop: "20px",
              boxShadow:
                "0px 2px 10px rgba(0,0,0,0.08)"
            }}
          >
            <ReportTable
              data={paginatedData}
            />
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
}