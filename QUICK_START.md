# 🎯 Gemini AI 챗봇 - 빠른 시작 가이드

## ⚡ 5분 안에 시작하기

### 1️⃣ 로컬 개발 환경 설정 (2분)

```powershell
# 프로젝트 폴더로 이동
cd C:\Users\jjh\Desktop\A3

# 패키지 설치
npm install

# 개발 서버 시작
npm run dev
```

**결과**: `http://localhost:3000` 에서 앱 실행됨

### 2️⃣ Gemini API 키 발급 (1분)

1. [Google AI Studio](https://makersuite.google.com/app/apikey) 방문
2. "Create API key" 클릭
3. 생성된 키 복사

### 3️⃣ API 키 설정 (2분)

1. 프로젝트 폴더의 `.env.local` 파일 열기
2. 다음과 같이 수정:
   ```
   GEMINI_API_KEY=복사한_api_키
   ```
3. 파일 저장
4. 터미널에서 개발 서버 재시작 (Ctrl+C 후 `npm run dev`)
5. 웹앱에서 대화 시작! 🎉

---

## 🌐 클라우드 배포 (24/7 작동)

### GitHub에 코드 업로드

```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/gemini-chatbot.git
git push -u origin main
```

### Vercel에 배포 (무료)

1. [Vercel](https://vercel.com) 방문
2. GitHub 계정으로 로그인
3. "New Project" → GitHub 저장소 선택
4. 프로젝트명 입력
5. **Environment Variables 설정** (중요!)
   - `GEMINI_API_KEY` 추가
   - 값: 위에서 복사한 Google API 키
6. "Deploy" 클릭
7. 완료! 자동으로 공개 URL 생성 (예: `https://gemini-chatbot-abc123.vercel.app`)

**배포 후**: 컴퓨터를 꺼도 웹사이트는 24/7 작동함 ✅

---

## 📁 파일 구조

```
A3/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts     ← Gemini API 백엔드 (중요!)
│   ├── layout.tsx           ← 메인 레이아웃
│   ├── page.tsx             ← 채팅 UI
│   ├── page.css             ← 스타일
│   └── globals.css          ← 전역 스타일
├── package.json             ← 의존성
├── tsconfig.json            ← TypeScript 설정
├── next.config.js           ← Next.js 설정
├── .env.local               ← API 키 (로컬만) ⭐
├── .gitignore               ← Git 무시 파일
└── README.md                ← 전체 설명서
```

---

## 🎨 주요 기능

✅ **Gemini AI 연동** - Google의 최신 생성형 AI  
✅ **실시간 대화** - 즉각적인 응답  
✅ **모던 UI** - 예쁜 인터페이스  
✅ **반응형 디자인** - 모바일 지원  
✅ **클라우드 배포** - 언제 어디서나 접속 가능  
✅ **API 키 보안** - 서버에서 안전하게 관리  

---

## 🔧 유용한 명령어

```powershell
# 개발 서버 시작
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# 린트 확인
npm run lint
```

---

## ❓ FAQ

**Q: 어디에 API 키를 입력하나요?**  
A: `.env.local` 파일에 입력합니다. (브라우저가 아님)

**Q: 컴퓨터 꺼져도 사이트가 작동하나요?**  
A: 네! Vercel에 배포하면 클라우드에서 24/7 작동합니다.

**Q: 무료인가요?**  
A: 네! Vercel과 Google Gemini API 모두 무료 플랜이 있습니다.

**Q: API 키가 노출되면 어떻게 되나요?**  
A: 절대 노출되지 않습니다! 서버에서만 관리하고, `.gitignore`로 보호됩니다.

**Q: 다른 AI 모델도 사용 가능한가요?**  
A: 네! `app/api/chat/route.ts` 파일을 수정하면 됩니다.

---

## 📞 지원

문제 발생 시:
1. 에러 메시지 확인
2. 콘솔(브라우저 F12) 에러 보기
3. `.env.local`에 API 키 확인
4. GitHub Issues에 보고

---

**즐거운 개발되세요! 🚀**
