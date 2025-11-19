# 🚀 Gemini AI 챗봇 배포 가이드

## Vercel을 통한 클라우드 배포 (추천)

컴퓨터가 꺼져도 사이트가 24/7 작동하도록 Vercel에 배포합니다.

### 1단계: GitHub 저장소 생성 및 푸시

```powershell
# 프로젝트 폴더에서
cd C:\Users\jjh\Desktop\A3

# Git 초기화
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Gemini AI 챗봇 초기 커밋"

# GitHub에서 저장소 생성 후 원격 추가
git remote add origin https://github.com/yourusername/gemini-chatbot.git
git branch -M main
git push -u origin main
```

### 2단계: Vercel에서 배포

**Vercel 웹사이트 (가장 쉬움)**

1. [Vercel](https://vercel.com)에 방문
2. GitHub 계정으로 회원가입/로그인
3. "New Project" 클릭
4. GitHub 저장소 선택
5. 프로젝트명 설정
6. **Environment Variables 설정** (중요!)
   - `GEMINI_API_KEY` 추가
   - 값: Google API 키
7. "Deploy" 클릭
8. 배포 완료! (예: `https://gemini-chatbot-abc123.vercel.app`)

### 3단계: 환경 변수 설정 (필수!)

> ✅ **중요**: 위의 단계 6에서 이미 설정했다면 완료됨!

이미 배포된 경우:

1. Vercel 대시보드 → 프로젝트 선택
2. Settings → Environment Variables
3. `GEMINI_API_KEY` 추가
4. 값에 Google API 키 입력
5. "Redeploy" 클릭하여 변경사항 적용

### 배포 후 URL

배포 완료 후 생성되는 URL:
- **메인 URL**: `https://your-app-name.vercel.app`
- **GitHub 연동**: 커밋 후 자동으로 배포됨

## 로컬 테스트

배포 전 로컬에서 테스트하려면:

```powershell
# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# http://localhost:3000 에서 테스트
```

## 🌍 배포 후 확인사항

- [ ] URL에 접속하면 챗봇 로드되는지 확인
- [ ] Gemini AI와 대화 가능한지 확인
- [ ] 반응형 디자인 (모바일) 테스트

## 📊 자동 배포 설정

GitHub 저장소에 푸시하면 Vercel이 자동으로 배포합니다:

```
main 브랜치 → Vercel 자동 배포 (프로덕션)
```

## 💾 프로젝트 백업

중요한 파일 백업:
- `package.json` - 의존성 목록
- `app/api/chat/route.ts` - Gemini API 백엔드
- `app/page.tsx` - 채팅 UI 로직
- `.env.local` - 로컬 환경 변수 (GitHub에 커밋 금지)

## 🐛 문제 해결

### 배포 실패
- GitHub 저장소 확인
- `package.json` 파일 존재 확인
- Vercel 로그 확인

### API 키 오류
- [Google AI Studio](https://makersuite.google.com/app/apikey)에서 새 키 생성
- `.env.local`에 입력
- 로컬 테스트

### 느린 응답
- 프로덕션 빌드 최적화
- Vercel 서버 리전 확인

## 📚 추가 참고 자료

- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Google Gemini API](https://ai.google.dev)

---

**축하합니다! 이제 클라우드에서 24/7 작동하는 Gemini AI 챗봇이 완성되었습니다! 🎉**
