# AI Wardrobe

React Native + Expo Router 기반의 로컬 우선 모바일 옷장 프로토타입입니다. 첫 단계에서는 Spring Boot 백엔드와 외부 AI API를 연결하지 않습니다.

## 구성

- `apps/mobile`: iOS/Android 앱 (Expo SDK 54, TypeScript)
- Wardrobe, Discover, Stylist, Profile 하단 탭
- 아이템 상세 화면에서 부위별 착용감과 자유 형식 피드백 수정
- AsyncStorage에 수정 내용을 기기 로컬로 저장
- 상품 카탈로그(`Product`)와 사용자 보유 아이템(`OwnedGarment`) 분리

샘플 상품에는 실측/출처/이미지가 확인되지 않은 상태입니다. 데모 일러스트는 실제 상품 이미지가 아니며, 추천 결과도 생성하지 않습니다.

## 실행

Node.js LTS와 npm이 필요합니다.

```sh
npm install
npm start
```

Expo Go 앱을 iOS 또는 Android 스마트폰에 설치하고, 개발 서버에 표시되는 QR 코드를 스캔하세요. 스마트폰과 컴퓨터가 같은 네트워크에 있어야 합니다. 연결이 안 되면 `npx expo start --tunnel`을 사용하세요.

iOS 시뮬레이터는 `npm run ios`, Android 에뮬레이터는 `npm run android`로 실행합니다.

## 검증

```sh
npm run typecheck
npm test
```

## 데이터 구조

`apps/mobile/src/data`에는 명시적인 저장소 경계(`wardrobeRepository`)가 있습니다. 현재 구현은 AsyncStorage를 사용하며, 이후 동일 인터페이스를 HTTP API 기반 구현으로 교체할 수 있습니다. 샘플 데이터 초기화는 프로필 탭에서 할 수 있습니다.
