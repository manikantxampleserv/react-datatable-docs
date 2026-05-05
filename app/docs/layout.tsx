import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Documentation - @manikantsharma/react-datatable",
  description: "Complete documentation for @manikantsharma/react-datatable with examples and API reference.",
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative flex min-h-screen w-full flex-col selection:bg-primary/30 selection:text-white">
      <Header />
      <div className="flex flex-1 justify-center w-full px-6 py-8">
        <main className="flex-1 max-w-4xl min-w-0">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  )
}
