import { Divider, Grid, Typography } from "@mui/material";
import Center from "./Center";

export default function ErrorComponent() {
    return (
        <Center>
            <div>
                <Typography variant="h3" component="div" sx={{mb:2}}>404 - Page not found</Typography>
                <Typography variant="h6" component="div" >Apologies for the 404. Reach out to the support team.</Typography>
            </div>
        </Center>
    )
}