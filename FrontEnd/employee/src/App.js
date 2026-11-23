import React, { useState } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./App.css";
import { AllocateLaptop } from "./components/AllocateLaptop";
import Employee from "./components/Employee";
import LaptopList from "./components/LaptopList";
import { Login } from "./components/Login";
import Menu from "./components/Menu";
import AddLaptop from "./components/AddLaptop";
import { ReturnLaptop } from "./components/ReturnLaptop";
import UpdateLaptop from "./components/UpdateLaptop";
import About from "./components/About";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0d9488",
      dark: "#0f766e",
    },
    secondary: {
      main: "#0284c7",
    },
    background: {
      default: "#f1f5f9",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
});

function App() {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem("lts_authenticated") === "true"
  );

  const handleAuthChange = (status, username = "") => {
    setAuthenticated(status);
    if (status) {
      sessionStorage.setItem("lts_authenticated", "true");
      if (username) sessionStorage.setItem("lts_username", username);
    } else {
      sessionStorage.removeItem("lts_authenticated");
      sessionStorage.removeItem("lts_username");
    }
  };

  const MenuLayout = () =>
    authenticated ? (
      <>
        <Menu onLogout={() => handleAuthChange(false)} />
        <Outlet />
      </>
    ) : (
      <Navigate to="/" replace />
    );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route element={<MenuLayout />}>
          <Route path="laptopList" element={<LaptopList />} />
          <Route path="laptoplist" element={<LaptopList />} />
          <Route path="addlaptop" element={<AddLaptop />} />
          <Route path="returnlaptop" element={<ReturnLaptop />} />
          <Route path="allocatelaptop" element={<AllocateLaptop />} />
          <Route path="updateLaptop" element={<UpdateLaptop />} />
          <Route path="about" element={<About />} />
        </Route>

        <Route path="register" element={<Employee />} />
        <Route
          index
          element={
            authenticated ? (
              <Navigate to="/laptopList" replace />
            ) : (
              <Login setAuthenticated={handleAuthChange} />
            )
          }
        />
        <Route
          path="*"
          element={<Navigate to={authenticated ? "/laptopList" : "/"} replace />}
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
