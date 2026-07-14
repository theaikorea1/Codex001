# 해외 화장품 시장 뉴스 (Global Cosmetics Watch)

해외(북미·유럽·일본·중국·동남아시아) 화장품·뷰티 시장의 최신 뉴스를 한 페이지에서 모아 볼 수 있는 웹페이지입니다.

- 별도의 API 키 없이 Google 뉴스 RSS를 서버에서 수집해 카테고리별로 보여줍니다.
- 페이지는 1시간(ISR `revalidate`)마다 자동으로 최신 뉴스로 갱신됩니다.
- 뉴스 소스 및 카테고리 구성은 `src/lib/news.ts`에서 관리합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 배포

Vercel 등 Next.js를 지원하는 플랫폼에 `npm run build` / `npm run start`로 배포할 수 있습니다.
