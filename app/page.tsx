"use client";

import { useState } from "react";
import DataTable from "@/src/components/DataTable";
import ColumnManager from "@/src/components/ColumnManager";
import { Button, Tooltip, Fab } from "@mui/material";
import ImportCSV from "@/src/components/ImportCSV";
import ExportCSV from "@/src/components/ExportCSV";
import Link from "next/link";
import { FiSettings, FiPlus } from "react-icons/fi";

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="p-0 sm:p-6 max-w-6xl mx-auto min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 mt-8 sm:mt-0">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center bg-blue-100 text-blue-600 rounded-full w-10 h-10 mr-2">
            <FiSettings className="text-2xl" />
          </span>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Dynamic Table Manager
          </h1>
        </div>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => setOpen(true)}
          className="!rounded-full !px-6 !py-2 flex items-center gap-2"
          startIcon={<FiSettings />}
        >
          Manage Columns
        </Button>
      </div>

      {/* Table Section */}
      <div className="relative">
        <DataTable />

        {/* Add Item Floating Button */}
        <div className="absolute right-0 -bottom-8 sm:bottom-6 z-10">
          <Tooltip title="Add New Item">
            <Link href="/add">
              <Fab
                color="primary"
                aria-label="add"
                className="shadow-lg !w-16 !h-16"
              >
                <FiPlus className="text-2xl" />
              </Fab>
            </Link>
          </Tooltip>
        </div>
      </div>

      {/* Import/Export Section */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center mt-16 mb-8">
        <ImportCSV />
        <ExportCSV />
      </div>

      {/* Column Manager Dialog */}
      <ColumnManager open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
