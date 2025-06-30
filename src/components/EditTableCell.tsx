"use client";

import { TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/src/store";
import { setEditedRow } from "@/src/store/tableSlice";

interface Props {
  rowId: string;
  columnKey: string;
  value: string | number;
}

export default function EditableCell({ rowId, columnKey, value }: Props) {
  const dispatch = useDispatch();
  const editedRows = useSelector((state: RootState) => state.table.editedRows);
  const isEditing = editedRows[rowId] !== undefined;

  const editedValue =
    isEditing && editedRows[rowId][columnKey] !== undefined
      ? editedRows[rowId][columnKey]
      : value;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(
      setEditedRow({
        ...editedRows[rowId],
        id: rowId,
        [columnKey]:
          columnKey === "age" ? Number(e.target.value) : e.target.value,
      })
    );
  };

  if (!isEditing)
    return (
      <span className="block px-2 py-1 rounded-lg bg-gray-50 text-gray-700 text-sm">
        {value}
      </span>
    );

  return (
    <TextField
      value={editedValue}
      size="small"
      onChange={handleChange}
      type={columnKey === "age" ? "number" : "text"}
      variant="outlined"
      className="w-full"
      inputProps={{
        className:
          "rounded-lg bg-blue-50 focus:bg-white transition px-3 py-2 text-gray-800 text-sm",
        min: columnKey === "age" ? 0 : undefined,
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.75rem",
          backgroundColor: "#eff6ff",
          fontSize: "0.95rem",
          padding: "0",
          "&.Mui-focused": {
            backgroundColor: "#fff",
            boxShadow: "0 0 0 2px #3b82f6",
            borderColor: "#3b82f6",
          },
        },
        "& .MuiInputBase-input": {
          padding: "8px 12px",
        },
      }}
    />
  );
}
