"use client";

import AddItemForm from "@/src/components/AddItemForm";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { Tooltip, IconButton } from "@mui/material";

export default function AddPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 relative">
      {/* Back Button & Heading */}
      <div className="mb-10 flex items-center gap-4">
        <Tooltip title="Back to Table">
          <Link href="/" passHref>
            <IconButton
              color="primary"
              className="!rounded-full !bg-blue-50 hover:!bg-blue-100 transition !shadow-md"
              size="large"
            >
              <FiArrowLeft className="text-2xl" />
            </IconButton>
          </Link>
        </Tooltip>
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight flex items-center gap-2">
            <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-400 text-transparent bg-clip-text">
              Add New Item
            </span>
          </h1>
          <p className="text-gray-500 text-base mt-1 ml-1">
            Fill out the form below to add a new record to your table.
          </p>
        </div>
      </div>
      <AddItemForm />
    </div>
  );
}
