import { Card, CardContent, Paper, Typography } from "@mui/material";

export interface TodoType {
    id: number;
    userName: string;
    description: string;
    targetDate: Date;
    done: boolean;
}

export default function Todo(props: TodoType) {
    return (
        <Paper elevation={3} sx={{pl:2, pr: 2, pt:1, pb:1}} key={props.id}>
            {props.done && <Typography color="#70f540" fontWeight="700">COMPLETED</Typography>}

            <Typography color="text.secondary" >
                {props.userName}
            </Typography>
            <Typography variant="h5">
                {props.description}
            </Typography>

            <Typography color="text.secondary">
                {props.targetDate.toDateString()}
            </Typography>
        </Paper>
    )

}