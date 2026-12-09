# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

처음 저장소를 받은 경우 아래 순서대로 따라 하면 됩니다. 명령은 모두 터미널(Windows는 PowerShell 또는 Git Bash)에서 실행합니다.

### 1. 필요한 도구 설치

| 도구    | 버전           | 설치 확인        |
| ------- | -------------- | ---------------- |
| Git     | 아무 최신 버전 | `git --version`  |
| Node.js | 20.9 이상      | `node --version` |
| Bun     | 1.3.6 이상     | `bun --version`  |

- Node.js: [nodejs.org](https://nodejs.org) 에서 LTS 버전을 설치합니다. 패키지 관리는 Bun으로 하지만, Next.js 서버는 Node.js로 실행되므로 꼭 필요합니다.
- Bun: 아래 명령으로 설치합니다. 설치한 뒤에는 터미널을 새로 열어야 `bun` 명령이 인식됩니다.

  ```powershell
  # Windows (PowerShell)
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

  ```bash
  # macOS / Linux
  curl -fsSL https://bun.sh/install | bash
  ```

### 2. 저장소 받기

```bash
git clone https://github.com/hoseok777/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

`bun.lock`에 적힌 버전 그대로 설치됩니다. 따로 만들어야 하는 환경 변수(`.env`) 파일은 없습니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `✓ Ready`가 뜨면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. "오늘의 할 일" 화면이 보이면 성공입니다.

- 3000번 포트를 이미 다른 프로그램이 쓰고 있으면 Next.js가 3001, 3002처럼 비어 있는 포트로 바꿔서 엽니다. 터미널의 `Local:` 줄에 나온 주소를 여세요.
- 서버를 끄려면 터미널에서 `Ctrl + C`를 누릅니다.

### 5. 잘 받아졌는지 확인 (선택)

개발 서버를 끈 뒤, 또는 새 터미널에서 실행합니다.

```bash
bun run test       # Vitest 테스트
bun run lint       # ESLint
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

세 명령 모두 오류 없이 끝나면 개발할 준비가 된 것입니다.

### 프로덕션 빌드로 실행하기

```bash
bun run build      # 프로덕션 빌드 (.next 폴더 생성)
bun run start      # 빌드 결과 실행 → http://localhost:3000
```

`bun run start`는 개발 서버와 달리 포트를 자동으로 바꾸지 않습니다. 3000번이 사용 중이면 `EADDRINUSE` 오류와 함께 멈추므로, `bun run start --port 3005`처럼 포트를 직접 지정하세요.

### 자주 쓰는 스크립트

```bash
bun dev              # 개발 서버
bun run test         # 테스트 한 번 실행
bun run test:watch   # 파일이 바뀔 때마다 테스트 다시 실행
bun run lint         # ESLint
bun run typecheck    # tsc --noEmit
bun run format       # Prettier 포맷팅
bun run build        # 프로덕션 빌드
bun run start        # 빌드 결과 실행
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button"
```
