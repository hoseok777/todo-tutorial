import Link from "next/link"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <div className="min-h-svh bg-gradient-to-b from-primary/10 via-background to-background">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 pt-14 pb-16 sm:px-6 sm:pt-20">
        <header className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight">오늘의 할 일</h1>
            <p className="text-sm break-keep text-muted-foreground">
              하나씩 체크하며 오늘을 가볍게 마무리해 보세요
            </p>
          </div>
          <Link
            href="/guide"
            className="shrink-0 rounded-full border bg-background/70 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          >
            사용법
          </Link>
        </header>
        <TodoApp />
      </main>
    </div>
  )
}
