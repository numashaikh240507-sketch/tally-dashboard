import {
  Button,
  Paper,
  TextField,
  Typography
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {

  if (
    username === "admin" &&
    password === "admin123"
  ) {
    localStorage.setItem("token", "demo-token");
    navigate("/dashboard");
  } else {
    alert("Invalid Credentials");
  }
};

  return (

    <div
      style={{
        background:"#E8F5E9",
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center"
      }}
    >

      <Paper
        elevation={5}
        sx={{
          width:420,
          p:4,
          borderRadius:"20px"
        }}
      >

        <Typography
          variant="h4"
          textAlign="center"
          sx={{
            color:"#1B5E20",
            fontWeight:"bold",
            mb:3
          }}
        >
          Tally Dashboard
        </Typography>

        <TextField
          fullWidth
          label="Username"
          sx={{mb:2}}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          sx={{mb:3}}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}
          sx={{
            background:"#2E7D32",
            height:"45px"
          }}
        >
          Login
        </Button>

      </Paper>

    </div>

  );
}