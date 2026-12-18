import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export enum RoutePath {
    HOME = "/",
    WELCOME = "/welcome",
    LOGIN = "/login",
    TODOS = "/todos",
    ADD_TODO = "/add-todo",
  }

export default function NavBar() {
    const { isAuthenticated, logout } = useContext(AuthContext);

    function getMenuItem(path: RoutePath, text: string) {
        if (!isAuthenticated && path !== RoutePath.LOGIN) {
            return <></>;
        }

        return (
            <Link to={path} style={{ textDecoration: 'none', color: 'white' }}>
                <Button
                    key={'Add Todo'}
                    sx={{ my: 2, color: 'white', display: 'block' }}>
                    {text}
                </Button>
            </Link>
        );
    }

    return (
        <AppBar position="fixed">
            <Toolbar>
                <Link to={RoutePath.HOME} style={{ textDecoration: 'none', color: 'white' }}>
                    <Typography variant="h6" component="div" sx={{ mr: 3 }}>
                        TODO APP
                    </Typography>
                </Link>

                <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                    {getMenuItem(RoutePath.ADD_TODO, 'Add Todo')}
                    {getMenuItem(RoutePath.TODOS, 'Todos')}
                </Box>

                {getMenuItem(RoutePath.LOGIN, 'LOGIN')}
                {isAuthenticated && <Button color="inherit" onClick={logout}>Logout</Button>}
            </Toolbar>
        </AppBar>
    );
}