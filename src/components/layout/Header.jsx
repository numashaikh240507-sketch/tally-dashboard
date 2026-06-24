import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Header() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        height: "70px",
        background: "#F1F8E9",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid #C8E6C9"
      }}
    >
      <h2
        style={{
          color: "#1B5E20",
          margin: 0
        }}
      >
        Tally Dashboard
      </h2>

      <Button
        variant="contained"
        onClick={handleLogout}
        sx={{
          background: "#2E7D32"
        }}
      >
        Logout
      </Button>
    </div>
  );
}