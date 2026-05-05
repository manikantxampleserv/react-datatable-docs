"use client"

import { CodeBlock } from "@/components/docs/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DataTableDoc() {
  return (
    <article className="space-y-10 max-w-4xl">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-white">DataTable</h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          The DataTable component is a feature-rich table component built on top of Material UI, designed for high-performance data display and interaction.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">DataTable Props</h2>
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-surface-highlight">
              <TableRow>
                <TableHead className="text-white">Property</TableHead>
                <TableHead className="text-white">Type</TableHead>
                <TableHead className="text-white">Default</TableHead>
                <TableHead className="text-white">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">data</TableCell>
                <TableCell className="text-gray-400 text-xs">T[]</TableCell>
                <TableCell className="text-gray-500 text-xs">-</TableCell>
                <TableCell className="text-gray-400 text-xs">Array of data objects to display.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">columns</TableCell>
                <TableCell className="text-gray-400 text-xs">TableColumn&lt;T&gt;[]</TableCell>
                <TableCell className="text-gray-500 text-xs">-</TableCell>
                <TableCell className="text-gray-400 text-xs">Configuration for table columns.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">tableId</TableCell>
                <TableCell className="text-gray-400 text-xs">string</TableCell>
                <TableCell className="text-gray-500 text-xs">-</TableCell>
                <TableCell className="text-gray-400 text-xs">Unique ID to persist column visibility in localStorage.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">loading</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">false</TableCell>
                <TableCell className="text-gray-400 text-xs">Shows skeleton loader when true.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">pagination</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">true</TableCell>
                <TableCell className="text-gray-400 text-xs">Enables pagination controls.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">sortable</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">true</TableCell>
                <TableCell className="text-gray-400 text-xs">Enables sorting functionality globally.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">totalCount</TableCell>
                <TableCell className="text-gray-400 text-xs">number</TableCell>
                <TableCell className="text-gray-500 text-xs">0</TableCell>
                <TableCell className="text-gray-400 text-xs">Total records for server-side pagination.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">page</TableCell>
                <TableCell className="text-gray-400 text-xs">number</TableCell>
                <TableCell className="text-gray-500 text-xs">0</TableCell>
                <TableCell className="text-gray-400 text-xs">Current page number (controlled).</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">rowsPerPage</TableCell>
                <TableCell className="text-gray-400 text-xs">number</TableCell>
                <TableCell className="text-gray-500 text-xs">6</TableCell>
                <TableCell className="text-gray-400 text-xs">Number of rows per page.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">onPageChange</TableCell>
                <TableCell className="text-gray-400 text-xs">(page: number) =&gt; void</TableCell>
                <TableCell className="text-gray-500 text-xs">-</TableCell>
                <TableCell className="text-gray-400 text-xs">Callback when page changes.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">onRowClick</TableCell>
                <TableCell className="text-gray-400 text-xs">(row: T, index: number) =&gt; void</TableCell>
                <TableCell className="text-gray-500 text-xs">-</TableCell>
                <TableCell className="text-gray-400 text-xs">Callback when a row is clicked.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">compact</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">false</TableCell>
                <TableCell className="text-gray-400 text-xs">Reduces padding for a dense view.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">filterColunm</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">true</TableCell>
                <TableCell className="text-gray-400 text-xs">Shows the column management menu.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">isPermission</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">true</TableCell>
                <TableCell className="text-gray-400 text-xs">If false, displays "Access Denied" UI.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-mono text-primary text-xs">stickyHeader</TableCell>
                <TableCell className="text-gray-400 text-xs">boolean</TableCell>
                <TableCell className="text-gray-500 text-xs">false</TableCell>
                <TableCell className="text-gray-400 text-xs">Enable sticky table header.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Column Configuration</h2>
        <p className="text-gray-400 leading-relaxed">
          Define your columns using the <code className="text-primary bg-primary/10 px-1 rounded">TableColumn</code> interface.
        </p>
        <CodeBlock
          code={`interface TableColumn<T> {
  id: string; // Supports dot notation: 'user.profile.name'
  label: string;
  numeric?: boolean;
  sortable?: boolean;
  isVisible?: boolean;
  hideable?: boolean; // Can user toggle visibility
  render?: (value: any, row: T, index: number) => React.ReactNode;
  styled?: React.CSSProperties;
  width?: string | number;
}`}
          language="tsx"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Advanced: Persistence</h2>
        <p className="text-gray-400 leading-relaxed">
          By providing a <code className="text-primary bg-primary/10 px-1 rounded">tableId</code>, the component will automatically remember which columns the user has hidden or shown. This is saved in the browser's localStorage and persists across sessions.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Advanced: Permission Handling</h2>
        <p className="text-gray-400 leading-relaxed">
          Easily manage restricted data views using the <code className="text-primary bg-primary/10 px-1 rounded">isPermission</code> and <code className="text-primary bg-primary/10 px-1 rounded">noAccessMessage</code> props.
        </p>
        <CodeBlock
          code={`<DataTable
  data={data}
  columns={columns}
  isPermission={userHasAccess}
  noAccessMessage="Contact admin for access to this data."
/>`}
          language="tsx"
        />
      </div>
    </article>
  )
}
