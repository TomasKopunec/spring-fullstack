import { Box, Grid } from "@mui/material";

type Props = {
    children: any;
    width: any;
}

export default function Center(props: any) {
    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width={props.width}
            sx={{margin:"auto"}}
            minHeight="100vh">
            {props.children}
        </Box>
    )
}