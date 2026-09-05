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

## Android environments

Android uses product flavors and `react-native-config` to select a checked-in,
non-secret configuration file for each environment:

```text
sit  -> .env.sit  -> com.authstarter.sit
uat  -> .env.uat  -> com.authstarter.uat
prod -> .env.prod -> com.authstarter
```

Run a debug build with:

```bash
yarn android:sit
yarn android:uat
yarn android:prod
```

Build distributable Android artifacts with:

```bash
yarn build:android:sit        # signed SIT release APK
yarn build:android:uat        # signed UAT release APK
yarn build:android:prod       # signed PROD release AAB
```

CI can build the unsigned-for-distribution SIT debug artifact with
`yarn build:android:sit:debug`.

Application code should import the validated configuration from
`src/config/env.ts`. Values stored in `.env.*` are bundled into the app and must
not contain passwords, service-account credentials, signing credentials, or
other secrets. Replace the example API URLs before connecting a real backend.

### Android release signing

SIT and UAT share a non-production signing key. PROD uses a separate production
key. Create the non-production key locally from the repository root:

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore android/app/authstarter-nonprod.keystore \
  -alias authstarter-nonprod \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Copy `android/keystore.properties.example` to `android/keystore.properties`,
then replace only the non-production placeholder passwords. Both the real
properties file and `*.keystore` files are ignored by Git. CI will receive the
same values from GitHub Environment secrets instead of committing them.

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
2. `android-sit-debug` — ติดตั้ง JDK/Android NDK และ build `sitDebug` APK

ก่อนทำ release/CD ควรเพิ่ม Android release keystore และ iOS signing certificates เป็น repository/environment secrets ห้าม commit credentials ลง Git

### Firebase App Distribution with Fastlane

Fastlane provides separate release build lanes for SIT and UAT:

```bash
bundle exec fastlane android sit_release
bundle exec fastlane android uat_release
APP_ENV=sit bundle exec fastlane android firebase
APP_ENV=uat bundle exec fastlane android firebase
```

The `firebase` lane builds the selected signed release APK and distributes it
to the corresponding Firebase project. GitHub Actions exposes it as a manually
triggered `Firebase Distribution` workflow with a `sit`/`uat` selector.

Create GitHub Environments named `sit` and `uat`. Add these variables to each:

```text
FIREBASE_APP_ID
FIREBASE_TESTER_GROUP
```

Add these secrets to both environments. SIT and UAT use the same non-production
signing values, while each environment uses its own Firebase service account:

```text
FIREBASE_SERVICE_ACCOUNT_JSON
NON_PROD_KEYSTORE_BASE64
NON_PROD_KEYSTORE_PASSWORD
NON_PROD_KEY_ALIAS
NON_PROD_KEY_PASSWORD
```

Generate `NON_PROD_KEYSTORE_BASE64` on macOS with:

```bash
base64 -i android/app/authstarter-nonprod.keystore | tr -d '\n'
```
