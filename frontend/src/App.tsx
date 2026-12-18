import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import Login from "./components/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Center from "./components/Center";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import ErrorComponent from "./components/ErrorComponent";
import TodosList from "./components/TodosList";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import Application from "./Application";

interface User {
  name: string;
  age: number;
  posts: Post[];
}

interface Post {
  title: string;
  content: string;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Application />
        <ToastContainer position="top-center" />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;