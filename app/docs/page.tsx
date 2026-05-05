"use client"

import { DataTableDoc } from "@/components/docs/datatable-doc"
import { IntroDoc } from "@/components/docs/intro"
import { Suspense } from "react"

const DocsContent = () => {
  return (
    <div className="space-y-24">
      <section id="intro">
        <IntroDoc />
      </section>
      <div className="h-px bg-border w-full" />
      <section id="datatable">
        <DataTableDoc />
      </section>
    </div>
  )
}

export default function DocsPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full flex items-center justify-center text-muted-foreground animate-pulse">Loading documentation...</div>}>
      <DocsContent />
    </Suspense>
  )
}
