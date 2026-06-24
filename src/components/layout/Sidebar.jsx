import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Divider
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { reports } from "../../config/reportConfig";

export default function Sidebar() {

  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        "& .MuiDrawer-paper": {
          width: 260,
          background: "#F1F8E9",
          borderRight: "1px solid #C8E6C9"
        }
      }}
    >
      <Typography
        variant="h6"
        sx={{
          p: 2,
          color: "#1B5E20",
          fontWeight: "bold"
        }}
      >
        Tally Reports
      </Typography>

      <Divider />

      <List>
        {reports.map((report) => (
          <ListItemButton
            key={report.id}
            onClick={() =>
              navigate(`/report/${report.id}`)
            }
          >
            <ListItemText primary={report.name} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}