"use client";

import { ChangeEvent, useState } from "react";
import Papa, { ParseResult } from "papaparse";
import { useDispatch } from "react-redux";
import { addRow, TableRow } from "@/src/store/tableSlice";
import { Alert } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { FiUploadCloud } from "react-icons/fi";

interface CSVRow {
  name: string;
  email: string;
  age: string | number;
  role: string;
  [key: string]: string | number;
}

export default function ImportCSV() {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  const requiredFields = ["name", "email", "age", "role"];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse<CSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: ParseResult<CSVRow>) => {
        const parsedData = results.data;
        const headers = results.meta.fields || [];

        const hasAllFields = requiredFields.every((field) =>
          headers.includes(field)
        );

        if (!hasAllFields) {
          setError(
            "Invalid CSV format. Required headers: name, email, age, role."
          );
          return;
        }

        parsedData.forEach((row: CSVRow) => {
          const formatted: TableRow = {
            ...row,
            id: uuidv4(),
            name: row.name || "",
            email: row.email || "",
            age: Number(row.age) || 0,
            role: row.role || "",
          };
          dispatch(addRow(formatted));
        });

        setError("");
      },
      error: () => {
        setError("Error parsing CSV file.");
      },
    });
  };

  return (
    <div className="my-10 w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <FiUploadCloud className="text-blue-500 text-2xl" />
        <span className="text-xl font-semibold text-gray-800 tracking-tight">
          Import CSV File
        </span>
      </div>

      <label
        htmlFor="csv-upload"
        className="flex items-center gap-2 cursor-pointer bg-blue-50 hover:bg-blue-100 transition border border-blue-200 rounded-lg px-5 py-3 mb-3 shadow-sm"
      >
        <FiUploadCloud className="text-blue-400 text-lg" />
        <span className="font-medium text-blue-700">
          {fileName ? "Change File" : "Select CSV File"}
        </span>
        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {fileName && (
        <div className="text-sm text-gray-500 mb-2">
          <span className="font-medium text-gray-700">Selected:</span>{" "}
          {fileName}
        </div>
      )}

      <div className="text-xs text-gray-400 mb-2">
        Required headers:{" "}
        <span className="font-semibold text-gray-600">
          name, email, age, role
        </span>
      </div>

      {error && (
        <Alert severity="error" className="mt-2 rounded-lg">
          {error}
        </Alert>
      )}
    </div>
  );
}
