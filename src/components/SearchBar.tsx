import { TextField } from "@mui/material";

interface Props {
    value: string;
    onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange}: Props) {
    return (
        < TextField
            fullWidth
            label ="Search anime..."
            value = {value}
            onChange ={(e) => onChange(e.target.value)}
        />
    );
}