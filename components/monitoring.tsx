export function Monitoring() {
  const componentExamples = [
    { name: "DataTable", category: "Core", description: "Main data grid component with sorting & pagination" },
    { name: "ColumnVisibility", category: "Persistence", description: "Save user preferences to localStorage via tableId" },
    { name: "SmartSorting", category: "Utility", description: "Support for nested object properties with dot notation" },
    { name: "Permissions", category: "Security", description: "Access-denied UI handling with custom messages" },
    { name: "Skeletons", category: "UI/UX", description: "Built-in polished skeleton loading states" },
  ]

  return (
    <div className="w-full border-b border-border bg-surface">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Left content */}
        <div className="p-8 md:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border">
          <div className="font-mono text-xs text-primary mb-4">⚛ REACT DATATABLE</div>
          <h2 className="text-3xl font-medium text-white mb-6">Premium Data Grid</h2>
          <p className="text-gray-500 mb-8 max-w-md">
            Lightweight, high-performance, and designed for complex data sets. Experience seamless sorting, pagination, and persistence.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-border p-4 bg-background">
              <div className="text-xs text-gray-500 font-mono mb-1">NPM DOWNLOADS</div>
              <div className="text-2xl text-white font-mono">15K+</div>
            </div>
            <div className="border border-border p-4 bg-background">
              <div className="text-xs text-gray-500 font-mono mb-1">UNPACKED SIZE</div>
              <div className="text-2xl text-white font-mono">&lt;50KB</div>
            </div>
          </div>
        </div>

        {/* Right code examples */}
        <div className="bg-background p-8 md:p-12 relative overflow-hidden flex flex-col font-mono text-xs">
          <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
            <div className="size-2 rounded-full bg-red-500/50" />
            <div className="size-2 rounded-full bg-yellow-500/50" />
            <div className="size-2 rounded-full bg-green-500/50" />
            <span className="ml-auto text-gray-600">hooks.reference</span>
          </div>
          <div className="space-y-3 text-gray-500 opacity-80 overflow-hidden h-[300px]">
            {componentExamples.map((item, index) => (
              <div key={index} className="border-l border-gray-700 pl-3">
                <div className="text-primary font-semibold">{item.name}</div>
                <div className="text-gray-600 text-[10px]">{item.category}</div>
                <div className="text-gray-500 text-[10px] mt-1">{item.description}</div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-background to-transparent" />
        </div>
      </div>
    </div>
  )
}
