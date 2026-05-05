# @manikantsharma/react-datatable

![NPM](https://img.shields.io/badge/Author-Mani%20Kant%20Sharma-blue) ![npm](https://img.shields.io/npm/v/@manikantsharma/react-datatable?color=6366f1)
![npm](https://img.shields.io/npm/dt/@manikantsharma/react-datatable) ![NPM](https://img.shields.io/npm/l/@manikantsharma/react-datatable) ![NPM Unpacked Size](https://img.shields.io/npm/unpacked-size/@manikantsharma/react-datatable)

A premium, lightweight, and highly customizable Datatable component for React built with @mui/material. Features sorting, pagination, column visibility persistence, and polished loading states.

## Features

- **Zero Heavy Dependencies**: Only depends on @mui/material and react. No external icon sets.
- **Premium UI**: Modern design with subtle micro-interactions, smooth transitions, and glassmorphism elements.
- **Column Management**: Built-in menu to show/hide columns with persistent state.
- **Persistence**: Automatically saves column visibility preferences to localStorage via `tableId`.
- **Nested Data Support**: Built-in sorting and rendering for nested object properties using dot notation (e.g., `user.profile.name`).
- **Pagination**: Supports both client-side and server-side pagination with a polished interface.
- **Loading States**: Integrated skeleton loaders for a smooth data-fetching experience.
- **Permission Handling**: Built-in support for restricted data views with "Access Denied" messaging.

## Installation

```bash
npm install @manikantsharma/react-datatable
```

### Peer Dependencies

Make sure you have the following peer dependencies installed:

```bash
npm install react react-dom @mui/material @emotion/react @emotion/styled
```

## Quick Start

```tsx
import { DataTable, type TableColumn } from "@manikantsharma/react-datatable";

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
      <span style={{ color: value === "Active" ? "#10b981" : "#ef4444" }}>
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
      tableId="user_table"
      pagination={true}
    />
  );
}
```

## API Reference

### DataTable Props

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `data` | `T[]` | - | Array of data objects to display |
| `columns` | `TableColumn<T>[]` | - | Column configuration |
| `tableId` | `string` | - | Unique ID for persistence |
| `loading` | `boolean` | `false` | Shows skeleton loader |
| `pagination` | `boolean` | `true` | Enables pagination |
| `sortable` | `boolean` | `true` | Enables sorting |
| `totalCount` | `number` | `0` | Total records for server pagination |
| `page` | `number` | `0` | Current page number |
| `rowsPerPage` | `number` | `6` | Records per page |
| `onPageChange` | `(page: number) => void` | - | Page change callback |
| `onRowClick` | `(row: T, index: number) => void` | - | Row click callback |
| `compact` | `boolean` | `false` | Dense table view |
| `filterColunm` | `boolean` | `true` | Shows column filter menu |
| `isPermission` | `boolean` | `true` | Permission check |

### TableColumn<T>

| Property | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Property key (supports dot notation) |
| `label` | `string` | Display label |
| `numeric` | `boolean` | Align right |
| `sortable` | `boolean` | Enable sorting for this column |
| `isVisible` | `boolean` | Default visibility |
| `hideable` | `boolean` | Can user toggle visibility |
| `render` | `Function` | Custom cell renderer |

## Browser Support

| ![Chrome](https://raw.githubusercontent.com/alrra/browser-logos/main/src/chrome/chrome_48x48.png) | ![Firefox](https://raw.githubusercontent.com/alrra/browser-logos/main/src/firefox/firefox_48x48.png) | ![Safari](https://raw.githubusercontent.com/alrra/browser-logos/main/src/safari/safari_48x48.png) | ![Opera](https://raw.githubusercontent.com/alrra/browser-logos/main/src/opera/opera_48x48.png) | ![Edge](https://raw.githubusercontent.com/alrra/browser-logos/main/src/edge/edge_48x48.png) |
| :---: | :---: | :---: | :---: | :---: |
| Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ | Latest ✔ |

## Author

**Mani Kant Sharma**
- [LinkedIn](https://www.linkedin.com/in/manikants98)
- [GitHub](https://github.com/manikants98)
- [Gmail](mailto:manikants157@gmail.com)

## License

MIT © [Mani Kant Sharma](https://github.com/manikants98)
