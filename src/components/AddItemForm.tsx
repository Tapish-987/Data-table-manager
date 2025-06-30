"use client";

import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/src/store";
import { addRow, TableRow } from "@/src/store/tableSlice";
import { Button, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiPlusCircle } from "react-icons/fi";

// Define the expected form data structure
type FormData = {
  name: string;
  email: string;
  age: number | string;
  role: string;
  department?: string;
  location?: string;
};

export default function AddItemForm() {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.table.columns);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  const router = useRouter();

  const onSubmit = (data: FormData) => {
    const row: TableRow = {
      id: uuidv4(),
      ...data,
      age: Number(data.age),
    };
    dispatch(addRow(row));
    reset();
    toast.success("Row added!");
    router.push("/");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto my-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100 space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <FiPlusCircle className="text-blue-500 text-2xl" />
        <h3 className="text-2xl font-bold text-gray-800 tracking-tight">
          Add New Record
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {columns.map((col) => (
          <TextField
            key={col.key}
            label={col.label}
            size="small"
            fullWidth
            type={col.key === "age" ? "number" : "text"}
            {...register(col.key as keyof FormData, {
              required:
                col.key === "name" ||
                col.key === "email" ||
                col.key === "age" ||
                col.key === "role",
            })}
            error={!!errors[col.key as keyof FormData]}
            helperText={errors[col.key as keyof FormData] && `${col.label} is required`}
            variant="outlined"
            inputProps={{
              className:
                "rounded-lg bg-blue-50 focus:bg-white transition px-3 py-2 text-gray-800 text-sm",
              min: col.key === "age" ? 0 : undefined,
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
        ))}
      </div>

      <div className="flex justify-end">
        <Button
          variant="contained"
          color="primary"
          type="submit"
          className="!rounded-full !px-8 !py-3 !text-base flex items-center gap-2"
          startIcon={<FiPlusCircle />}
        >
          Add Row
        </Button>
      </div>
    </form>
  );
}
