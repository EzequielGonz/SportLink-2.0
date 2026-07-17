import { Navbar } from "@/components/layout/navbar"
import { LeftSidebar } from "@/components/layout/left-sidebar"
import { RightSidebar } from "@/components/layout/right-sidebar"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 pt-20 pb-10">
        <div className="flex gap-6 items-start">
          {/* Left sidebar */}
          <div className="hidden lg:block sticky top-20">
            <LeftSidebar />
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {children}
          </div>

          {/* Right sidebar */}
          <div className="hidden xl:block sticky top-20">
            <RightSidebar />
          </div>
        </div>
      </main>
    </div>
  )
}
