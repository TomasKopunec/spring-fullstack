import { Divider, Grid, Typography } from "@mui/material";
import Center from "./Center";

export default function AuthComponent() {
    return (
        <Center>
            <div>
                <Typography variant="h3" component="div" sx={{mb:2}}>403 - Forbidden</Typography>
                <Typography variant="h6" component="div" >You must be authenticated to access this page.</Typography>
            </div>
        </Center>
    )
}