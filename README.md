# AuthStarter

React Native CLI + TypeScript starter app สำหรับ Login และสมัครสมาชิก พร้อม quality gate และ GitHub Actions CI

## Features

- Login พร้อม form validation และ loading/error states
- สมัครสมาชิกและตรวจอีเมลซ้ำ
- Home screen และ logout
- Mock auth service แบบ asynchronous ซึ่งเปลี่ยนเป็น REST API ได้ภายหลัง
- Unit/component tests ด้วย Jest
- CI ตรวจ lint, TypeScript, tests และ Android debug build

## Requirements

- Node.js 22.11 ขึ้นไป
- JDK 17
- Android Studio + Android SDK + NDK `27.0.12077973`
- Xcode และ CocoaPods สำหรับ iOS

## Getting started

```bash
corepack enable
yarn install --immutable
yarn start
```

เปิด terminal อีกหน้าต่างแล้วรันแพลตฟอร์มที่ต้องการ:

```bash
yarn android
# หรือ
cd ios && bundle exec pod install && cd ..
yarn ios
```

บัญชี demo:

- Email: `demo@example.com`
- Password: `password123`

ข้อมูลสมัครสมาชิกถูกเก็บใน memory เท่านั้นและจะหายเมื่อ reload app

## Quality checks

```bash
yarn validate
```

คำสั่งนี้รัน ESLint, TypeScript type check และ Jest ตามลำดับ

## Project structure

```text
src/
├── components/   # UI components ที่ใช้ซ้ำ
├── screens/      # Login, Register และ Home
├── services/     # Authentication/data access
├── types/        # TypeScript domain types
└── utils/        # Validation และ pure utilities
```

## Connecting a backend

เปลี่ยน implementation ใน `src/services/authService.ts` ให้เรียก API จริง โดยคง method signatures เดิม (`login`, `register`, `logout`) ไว้ หน้าจอและ types ส่วนอื่นไม่ต้องเปลี่ยน แนะนำให้เก็บ access token ใน Keychain/Keystore ผ่าน secure-storage library แทน AsyncStorage ก่อนใช้งาน production

## CI/CD

`.github/workflows/ci.yml` ทำงานเมื่อ push เข้า `main`/`develop` และทุก pull request โดยมีสอง jobs:

1. `quality` — lint, typecheck, tests
2. `android-debug` — ติดตั้ง JDK/Android NDK และ build debug APK

ก่อนทำ release/CD ควรเพิ่ม Android release keystore และ iOS signing certificates เป็น repository/environment secrets ห้าม commit credentials ลง Git

### Firebase App Distribution with Fastlane

Fastlane provides two Android lanes:

```bash
bundle exec fastlane android ci
bundle exec fastlane android firebase
```

The `ci` lane builds a debug APK. The `firebase` lane builds the same APK and distributes it to the Firebase tester group configured by `FIREBASE_TESTER_GROUP` (default: `QA-Team`). It requires:

- `FIREBASE_APP_ID`
- `GOOGLE_APPLICATION_CREDENTIALS`, pointing to a Firebase service-account JSON file
- Optional `RELEASE_NOTES`

GitHub Actions exposes the distribution as a manually triggered `Firebase Distribution` workflow. The job reads `FIREBASE_SERVICE_ACCOUNT_JSON` and `FIREBASE_APP_ID` from the `firebase-distribution` GitHub Environment.
