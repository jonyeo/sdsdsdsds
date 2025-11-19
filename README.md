# Gemini AI 챗봇 웹 애플리케이션

Google Gemini AI와 대화할 수 있는 웹 기반 채팅 애플리케이션입니다.

## 🌟 기능

- ✨ Google Gemini AI와 실시간 대화
- 🎨 모던하고 반응형 UI
- 💾 API 키는 서버에서 안전하게 관리 (노출 안 함)
- 📱 모바일 친화적 디자인
- 🚀 클라우드 배포로 컴퓨터 꺼져도 작동

## 📋 필수 요구사항

- Node.js 16.8 이상
- npm 또는 yarn
- Google Gemini API 키

## 🚀 빠른 시작

### 1. 로컬 개발 환경 설정

```bash
# 저장소 클론
git clone https://github.com/yourusername/gemini-chatbot.git
cd gemini-chatbot

# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 2. API 키 설정

1. [Google AI Studio](https://makersuite.google.com/app/apikey)에서 무료 API 키 발급
2. `.env.local` 파일에 API 키 입력:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
3. 서버 재시작 (이미 시작 중이면 자동 리로드)

## 🔒 보안 특징

- ✅ **API 키 보호**: 환경 변수로 관리, 절대 클라이언트에 노출 안 함
- ✅ **Server-Side 처리**: 모든 AI 호출은 서버에서 수행
- ✅ **GitHub 보안**: `.env.local`은 `.gitignore`에 등록되어 커밋 불가

## ☁️ Vercel에 배포 (클라우드 호스팅)

컴퓨터가 꺼져도 사이트가 작동하도록 Vercel에 배포합니다.

### 배포 단계:

1. **GitHub에 업로드**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Vercel 연동**
   - [Vercel](https://vercel.com)에서 계정 생성
   - GitHub 저장소 연결
   - 배포 시작

3. **환경 변수 설정 (중요!)**
   - Vercel 대시보드에서 프로젝트 선택
   - Settings → Environment Variables
   - `GEMINI_API_KEY` 추가 (값: Google API 키)
   - 재배포

### 배포 명령어

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start
```

## 📁 프로젝트 구조

```
gemini-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # Gemini API 백엔드
│   ├── layout.tsx             # 루트 레이아웃
│   ├── page.tsx               # 메인 채팅 페이지
│   ├── page.css               # 스타일
│   └── globals.css            # 전역 스타일
├── package.json               # 프로젝트 의존성
├── tsconfig.json              # TypeScript 설정
├── next.config.js             # Next.js 설정
├── .env.local                 # 환경 변수 (로컬)
└── README.md                  # 문서
```

## 🛠️ 기술 스택

- **프레임워크**: Next.js 14
- **언어**: TypeScript
- **스타일**: CSS3
- **AI API**: Google Generative AI (Gemini)
- **배포**: Vercel

## 🔐 환경 변수

로컬 개발 환경 (`.env.local`):
```
GEMINI_API_KEY=your_api_key_here
```

Vercel 배포 환경: Vercel 대시보드에서 설정

## 🤝 기여

버그 리포트나 기능 제안은 Issues에서 해주세요.

## 📄 라이선스

MIT License - 자유롭게 사용하실 수 있습니다.

## 📞 문제 해결

### 로컬 실행 안 됨
```bash
# 캐시 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### API 오류
- `.env.local`에 API 키 확인
- [Google AI Studio](https://makersuite.google.com/app/apikey)에서 새 키 발급
- 서버 재시작

### 배포 실패
- GitHub 저장소 확인
- Vercel 대시보드 로그 확인
- 환경 변수 설정 확인

---

**즐거운 대화되세요! 🚀**

