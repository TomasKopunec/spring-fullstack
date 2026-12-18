import { Grid } from "@mui/material";
import Center from "./Center";
import Todo, { TodoType } from "./Todo";

export default function TodosList() {
    const today = new Date();

    const todos: TodoType[] = [
        {
            id: 1,
            userName: "admin",
            description: "Learn AWS",
            targetDate: new Date(today.getFullYear() + 12, today.getMonth(), today.getDate()),
            done: false
        },
        {
            id: 2,
            userName: "Tomas",
            description: "Learn Java",
            targetDate: new Date(today.getFullYear() + 12, today.getMonth(), today.getDate()),
            done: true
        },
        {
            id: 3,
            userName: "Alice",
            description: "Learn Cloud Computing",
            targetDate: new Date(today.getFullYear() + 12, today.getMonth(), today.getDate()),
            done: false
        },
    ]

    return (
        <Center>
            <Grid container spacing={1.5} direction="column" justifyContent="center" alignContent="center">
                {todos.map(todo => <Grid item><Todo key={todo.id} {...todo} /></Grid>)}
            </Grid>
        </Center>
    )
}