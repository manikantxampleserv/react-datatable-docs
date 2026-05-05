import { Type, ListFilter, Split, ScrollText, ShieldCheck, Zap } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: ListFilter,
      title: "Column Management",
      description: "Built-in menu to show/hide columns with persistent state using localStorage."
    },
    {
      icon: Type,
      title: "Smart Sorting",
      description: "Built-in sorting supporting nested object properties via dot notation out of the box."
    },
    {
      icon: ScrollText,
      title: "Pagination",
      description: "Seamless integration with MUI Pagination, supporting both client and server modes."
    },
    {
      icon: Zap,
      title: "Skeleton Loading",
      description: "Professional skeleton loading states for a smooth and premium user experience."
    },
    {
      icon: ShieldCheck,
      title: "Permission Support",
      description: "Built-in handling for access-denied or restricted data states with custom messaging."
    },
    {
      icon: Split,
      title: "Zero Dependencies",
      description: "Lightweight footprint with no heavy external icon sets or bulky dependencies."
    }
  ]

  return (
    <div id="features" className="w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-x border-border bg-background">
      {features.map((feature, index) => (
        <div
          key={index}
          className={`group relative flex flex-col border-b border-border p-8 md:p-12 transition-colors hover:bg-surface`}
        >
          <div className="mb-6 p-3 w-fit bg-primary/10">
            <feature.icon className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-sm font-mono font-medium text-white mb-3 uppercase tracking-wide">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  )
}
