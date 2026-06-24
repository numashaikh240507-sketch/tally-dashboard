import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportButtons({ data }) {

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Report"
    );

    XLSX.writeFile(
      workbook,
      "TallyReport.xlsx"
    );
  };

  const exportPDF = () => {

    const doc = new jsPDF();

    autoTable(doc, {
      head: [["Voucher No", "Party", "Amount", "Date"]],
      body: data.map((row) => [
        row.voucherNo,
        row.party,
        row.amount,
        row.date
      ])
    });

    doc.save("TallyReport.pdf");
  };

  return (
    <div
      style={{
        marginBottom: "20px"
      }}
    >
      <button
        onClick={exportExcel}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          background: "#2E7D32",
          color: "white",
          cursor: "pointer"
        }}
      >
        Export Excel
      </button>

      <button
        onClick={exportPDF}
        style={{
          marginLeft: "10px",
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          background: "#1B5E20",
          color: "white",
          cursor: "pointer"
        }}
      >
        Export PDF
      </button>
    </div>
  );
}