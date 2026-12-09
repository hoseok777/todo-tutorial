import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "사용법 | todo",
  description: "할 일 앱을 쓰는 방법을 안내합니다.",
}

const STEPS: { title: string; body: string }[] = [
  {
    title: "할 일 추가하기",
    body: "맨 위 입력칸에 할 일을 쓰고 Enter를 누르면 목록 맨 위에 추가됩니다. 빈 칸이나 공백만 있으면 추가되지 않습니다.",
  },
  {
    title: "완료 표시하기",
    body: "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고 글자에 줄이 그어집니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 고치기",
    body: "할 일 글자를 두 번 클릭하면 수정할 수 있습니다. Enter를 누르거나 다른 곳을 클릭하면 저장되고, Esc를 누르면 수정을 취소합니다. 내용을 모두 지우면 원래 글자가 그대로 남습니다.",
  },
  {
    title: "하나씩 지우기",
    body: "할 일 오른쪽의 휴지통 버튼을 누르면 그 항목이 바로 지워집니다.",
  },
  {
    title: "골라 보기",
    body: "전체 · 진행중 · 완료 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다. 새 할 일을 추가하면 전체 보기로 돌아갑니다.",
  },
  {
    title: "완료한 일 한 번에 지우기",
    body: "완료한 할 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타납니다. 누르면 완료한 항목이 모두 지워집니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <p className="text-sm text-muted-foreground">
          오늘의 할 일을 쓰는 방법을 안내합니다.
        </p>
      </div>
      <ol className="flex flex-col gap-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{step.title}</h2>
              <p className="text-sm text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <section className="flex flex-col gap-1 rounded-lg bg-muted/50 p-4">
        <h2 className="text-sm font-semibold">저장은 어떻게 되나요?</h2>
        <p className="text-sm text-muted-foreground">
          할 일은 지금 쓰는 브라우저에 저장되어 새로고침해도 남아 있습니다. 다른
          브라우저나 기기와는 공유되지 않으며, 브라우저 데이터를 지우면 함께
          사라집니다.
        </p>
      </section>
      <div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/">
            <ArrowLeftIcon />할 일로 돌아가기
          </Link>
        </Button>
      </div>
    </main>
  )
}
