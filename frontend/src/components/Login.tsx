import { Button, Grid, TextField } from "@mui/material";
import Center from "./Center";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";


export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    
    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    function handleLogin() {
        console.log("Username: " + username);
        console.log("Password: " + password);

        if(login(username, password)) {
            toast.success("Login successful!")
            navigate("/welcome");
        } else {
            toast.warning("Login failed!");
        }
    }

    return (
        <Center width="50vw">
            <Grid container spacing={1} sx={{ mb: 1 }}>
                <Grid item xs={12}>
                    <TextField placeholder="Username" fullWidth onChange={(e) => {
                        setUsername(e.target.value);
                    }} />
                </Grid>
                <Grid item xs={12}>
                    <TextField placeholder="Password" fullWidth type="password" onChange={(e) => {
                        setPassword(e.target.value);
                    }}/>
                </Grid>
                <Grid item xs={12}>
                    <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>Login</Button>
                </Grid>
            </Grid>
        </Center>

    )
}