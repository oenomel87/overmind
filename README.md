```
npm install
npm run dev
```

```
open http://localhost:3000
```

## SQLite 환경 설정

1. `.env.example` 파일을 `.env`로 복사합니다.
2. `SQLITE_PATH` 값을 원하는 DB 파일 경로로 설정합니다. (미설정 시 `./data/overmind.sqlite` 사용)
3. 서버 시작 시 SQLite 파일이 없으면 자동으로 생성되고, 최초 요청 전에 연결 유효성을 검사합니다.
