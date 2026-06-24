import Sidebar from "../components/layout/Sidebar";

export default function Dashboard() {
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
          padding: "30px",
          width: "100%"
        }}
      >
        <h1
          style={{
            color: "#1B5E20"
          }}
        >
          Tally Dashboard
        </h1>

        <p>
          Select any report from the sidebar.
        </p>
      </div>
    </div>
  );
}