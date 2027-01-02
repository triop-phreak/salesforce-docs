---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5123b91f635a95553a19bf4c380f1ba5352e59a6417b10da93ae8fd525ccf824
title: 비활성 통합 문서 및 데이터 원본에 대한 추출 새로 고침을 자동으로 일시 중단
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/extract_auto_suspend.md
canonical_url: https://help.tableau.com/current/online/ko-kr/extract_auto_suspend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d84d8360e9afb0c83068f9435c5cdf962083f005a8cca8ead0dde9d864c61c70
description: Automatically suspend extract refreshes for inactive workbooks and data sources to save resources.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비활성 통합 문서 및 데이터 원본에 대한 추출 새로 고침을 자동으로 일시 중단

리소스를 절약하기 위해 Tableau에서 비활성 통합 문서 및 게시된 데이터 원본에 대한 추출 새로 고침 작업을 자동으로 일시 중단할 수 있습니다.이 기능은 전체 추출 새로 고침에만 적용되며 매주 한 번 이상의 빈도로 실행되는 새로 고침 작업에만 적용됩니다.

다음에는 적용되지 않습니다.

- 증분 추출 새로 고침
- 매주 한 번 이하로 실행되는 새로 고침 작업
- Bridge에서 업데이트하는 게시된 데이터 원본

비활성 통합 문서의 추출 새로 고침 작업은 통합 문서가 32일간 비활성 상태를 유지하면 그 후에 중단됩니다.

**참고:** 데이터 원본에 대한 추출 새로 고침 자동 일시 중단에 대한 지원은 Tableau Cloud 2023년 7월 릴리스부터 제공됩니다.

통합 문서의 경우 다음 이벤트가 발생하면 통합 문서의 비활성 카운트다운 타이머가 재설정됩니다.

- 통합 문서 시트 보기
- 통합 문서에서 데이터 기반 알림 또는 구독 설정
- 통합 문서 다운로드
- 통합 문서의 위치 이동 또는 소유자 변경

게시된 데이터 원본의 경우 데이터 원본에서 데이터를 가져오는 이벤트가 있으면 비활성 카운트다운 타이머가 재설정됩니다.여기에는 다음이 포함됩니다.

- 데이터 원본에 연결된 통합 문서 뷰 로드
- 데이터 원본의 데이터에 질문 페이지 방문
- Tableau Desktop이 데이터 원본에 연결
- 웹 작성에서 통합 문서를 게시하지 않고 게시된 데이터 원본을 사용하는 통합 문서 열기
- 데이터 원본을 흐름 입력으로 사용하는 Tableau Prep 흐름 실행(예약된 Prep Conductor 실행 포함)
- 게시된 데이터 원본을 사용하는 Tableau Pulse 메트릭 요약문 또는 사용자 뷰
- 사용자가 트리거한 데이터 원본의 '지금 실행' 새로 고침

## 알림

통합 문서 또는 데이터 원본의 소유자에게 이메일 알림이 전송되는 시점은 다음과 같습니다.

- 추출 새로 고침 일정이 일시 중단되기 3일 전
- 추출 새로 고침 일정이 일시 중단된 시점

## 일시 중단된 추출 새로 고침 다시 시작

다른 사용자가 통합 문서를 사용해도 일시 중단된 추출 새로 고침이 자동으로 다시 시작되지 않습니다.사이트 관리자가 수동으로 수행해야 합니다.

일시 중단된 추출 새로 고침을 확인하고 다시 시작하려면:

1. 사이트에 관리자로 로그인하고 **작업**을 클릭합니다.
2. **추출 새로 고침** 탭을 클릭합니다.
3. 하나 이상의 항목을 선택합니다.
4. **동작** 메뉴에서 **다시 시작**을 선택합니다.