import { Button } from "@mui/material";

type Props = {
    label: string;
    onClick: () => void;
    color: "primary" | "secondary" | "error" | "info" | "success" | "warning";
}

export default function CounterButton(props: Props) {
    return (
        <Button variant="contained" color={props.color} onClick={props.onClick} style={{borderRadius: 5}}>{props.label}</Button>
    )
}