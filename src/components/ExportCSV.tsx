"use client";

import { Button, Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "@/src/store";
import { saveAs } from "file-saver";
import { FiDownloadCloud } from "react-icons/fi";

export default function ExportCSV() {
  const { data, columns } = useSelector((state: RootState) => state.table);
  const visibleCols = columns.filter((col) => col.visible);

  const handleExport = () => {
    if (!data.length) return;

    const headers = visibleCols.map((col) => col.label);
    const keys = visibleCols.map((col) => col.key);

    const csvRows = [
      headers.join(","), // header row
      ...data.map((row) =>
        keys.map((key) => JSON.stringify(row[key] || "")).join(",")
      ),
    ];

    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "table-data.csv");
  };

  return (
    <div className="my-10 w-full max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-100 flex flex-col items-center">
      <div className="flex items-center gap-3 mb-4">
        <FiDownloadCloud className="text-green-500 text-2xl" />
        <span className="text-xl font-semibold text-gray-800 tracking-tight">
          Export Table Data
        </span>
      </div>
      <Tooltip title={data.length ? "Download CSV" : "No data to export"}>
        <span>
          <Button
            variant="contained"
            color="success"
            onClick={handleExport}
            disabled={!data.length}
            className="!rounded-full !px-8 !py-3 !text-base !shadow-md flex items-center gap-2"
            startIcon={<FiDownloadCloud className="text-lg" />}
          >
            Export as CSV
          </Button>
        </span>
      </Tooltip>
      <div className="text-xs text-gray-400 mt-3">
        Only visible columns will be exported.
      </div>
    </div>
  );
}
