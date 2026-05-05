"use client"

import { CodeBlock } from "@/components/docs/code-block"
import { ReactLogo } from "../icons/react-logo"

export function IntroDoc() {
  return (
    <article className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-primary/10">
            <ReactLogo className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Getting Started</h1>
            <p className="text-gray-500 text-sm">Start using @manikantsharma/react-datatable in your project</p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">About @manikantsharma/react-datatable</h2>
        <p className="text-gray-400 leading-relaxed">
          A premium, lightweight, and highly customizable Datatable component for React built with @mui/material. It features sorting, pagination, column visibility persistence, and polished loading states.
        </p>
      </div>

      {/* Installation Section */}
      <div className="space-y-4" id="installation">
        <h2 className="text-2xl font-semibold text-white">Installation</h2>
        <p className="text-gray-400 leading-relaxed">
          Install the package using your preferred package manager:
        </p>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-300 mb-2">npm</p>
            <CodeBlock
              code={`npm install @manikantsharma/react-datatable`}
              language="bash"
            />
          </div>

          <div>
            <p className="text-sm text-gray-300 mb-2">yarn</p>
            <CodeBlock
              code={`yarn add @manikantsharma/react-datatable`}
              language="bash"
            />
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-medium text-white mb-2">Peer Dependencies</h3>
          <p className="text-gray-400 text-sm mb-3">Make sure you have these peer dependencies installed:</p>
          <CodeBlock
            code={`npm install react react-dom @mui/material @emotion/react @emotion/styled`}
            language="bash"
          />
        </div>
      </div>

      {/* Quick Start */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Quick Start</h2>
        <p className="text-gray-400 leading-relaxed">
          Import the DataTable component and start using it immediately:
        </p>

        <CodeBlock
          code={`import { DataTable, type TableColumn } from "@manikantsharma/react-datatable";
import React from "react";

interface User {
  id: number;
  name: string;
  role: string;
  status: "Active" | "Inactive";
}

const columns: TableColumn<User>[] = [
  { id: "id", label: "ID", numeric: true, sortable: true },
  { id: "name", label: "Name", sortable: true },
  { id: "role", label: "Role" },
  {
    id: "status",
    label: "Status",
    render: (value) => (
      <span
        style={{
          color: value === "Active" ? "#10b981" : "#ef4444",
          fontWeight: 600,
        }}
      >
        {value}
      </span>
    ),
  },
];

const data: User[] = [
  { id: 1, name: "John Doe", role: "Admin", status: "Active" },
  { id: 2, name: "Jane Smith", role: "User", status: "Inactive" },
];

export default function App() {
  return (
    <DataTable
      data={data}
      columns={columns}
      tableId="user_management_table"
      pagination={true}
      filterColunm={true}
    />
  );
}`}
          language="tsx"
        />
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Core Features</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-border rounded-lg p-4 bg-surface">
            <h3 className="text-white font-semibold mb-2">Zero Heavy Dependencies</h3>
            <p className="text-gray-400 text-sm">Only depends on @mui/material and react. No external icon sets.</p>
          </div>
          <div className="border border-border rounded-lg p-4 bg-surface">
            <h3 className="text-white font-semibold mb-2">Column Management</h3>
            <p className="text-gray-400 text-sm">Built-in menu to show/hide columns with persistent state using localStorage.</p>
          </div>
          <div className="border border-border rounded-lg p-4 bg-surface">
            <h3 className="text-white font-semibold mb-2">Smart Sorting</h3>
            <p className="text-gray-400 text-sm">Supports nested object properties via dot notation out of the box.</p>
          </div>
          <div className="border border-border rounded-lg p-4 bg-surface">
            <h3 className="text-white font-semibold mb-2">Professional UI</h3>
            <p className="text-gray-400 text-sm">Modern design with micro-interactions and smooth skeleton loading states.</p>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Next Steps</h2>
        <p className="text-gray-400 leading-relaxed">
          Explore the detailed API reference for the DataTable component to unlock its full potential.
        </p>
      </div>
    </article>
  )
}
