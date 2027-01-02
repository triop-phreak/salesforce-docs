---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a05e11e0d25f2df795ca1cd196fb8867ccbe3bd0632044dc4f53051df104cde
title: Google 애널리틱스 4
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f11a66f77dc3654a31dd497255bd15fd7bc5883e746e91c0367fd0a975a09a5
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google 애널리틱스 4

**참고:** Tableau는 Google API에서 다른 앱으로 정보를 사용하거나 전송할 때 [Google의 API 서비스 사용자 데이터 정책](https://developers.google.com/terms/api-services-user-data-policy) 및 사용 제한 요구 사항을 준수합니다.

이 문서에서는 Tableau를 Google 애널리틱스 4에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- Google 애널리틱스 이메일 주소 및 비밀번호

## 권장 사항

### 회사의 IT 정책을 사용하도록 사용자 지정 OAuth 클라이언트 설정

사용자 지정 OAuth 클라이언트를 사용하면 자체 IT 정책에 따라 OAuth 구성을 완전히 제어할 수 있습니다. 자체 OAuth 클라이언트를 사용하는 옵션을 통해 관리자는 Tableau 해제 주기와 Tableau의 OAuth 클라이언트 순환 일정 관리 업무에서 해방됩니다. 자체 OAuth 클라이언트를 구성하는 방법에 대한 자세한 내용은 [사이트에 대해 사용자 지정 OAuth 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_google.htm#custom)을 참조하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 **연결** 아래의 **추가 커넥터** 목록에서 **Google 애널리틱스 4**를 선택합니다.
2. **설치 후 Tableau 다시 시작**을 선택하여 커넥터를 설치합니다.
3. Tableau가 다시 시작되면 **연결** 아래의 설치된 커넥터 목록에서 **Google 애널리틱스 4**를 선택합니다.
4. Google 이메일 주소와 비밀번호를 사용하여 로그인합니다.
5. Tableau가 Google 애널리틱스 데이터를 보고 다운로드하도록 허용하는 사용 권한 확인란을 선택합니다.
6. Google 애널리틱스 4 대화 상자 창의 단계에 따라 연결을 완료합니다.

1. **계정** 및 **속성**을 선택합니다.
2. **날짜 범위**에서 기본 날짜 범위 또는 특정 날짜를 선택합니다.

날짜 범위는 고정 시작 날짜 및 종료 날짜이거나, 고정 시작 날짜에 상대적이거나 새로 고침 날짜(즉, 연결이 생성되거나 새로 고쳐진 최신 날짜)에 상대적일 수 있습니다.

4. 차원 및 메트릭(측정값)을 추가합니다.
    
    **참고:** 일부 차원과 측정값은 함께 사용할 수 없습니다. 자세한 내용은 Google 개발자 웹 사이트에서 [차원 및 메트릭 참조(영문)](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/)를 참조하십시오.
5. 연결 특성을 검토하고 **연결**을 선택합니다.

1. (선택 사항) **데이터 원본** 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다.
    
    예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
2. 시트 탭을 선택하여 분석을 시작합니다. 시트 탭을 선택하면 Tableau에서 추출을 생성하고 데이터를 가져옵니다.

**참고:** Tableau는 Google 애널리틱스 4에 대한 추출만 지원합니다. 추출 항목을 새로 고침하여 데이터를 업데이트할 수 있습니다. 자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

## Google 애널리틱스 4 문제 해결

### 보고서 유형

Google 애널리틱스 4 커넥터는 Google 애널리틱스 데이터 API의 기본 핵심 보고 기능을 사용합니다. 동질 집단, 피벗, 실시간 및 깔때기 보고서는 현재 지원되지 않습니다.

## 할당량

Google 애널리틱스 4 커넥터 사용에는 핵심 할당량 범주의 Google 애널리틱스 데이터 API 할당량이 적용됩니다. 자세한 내용은 [구글 애널리틱스 데이터 API 가이드(영문)](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)에서 확인할 수 있습니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/public/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

[Google 애널리틱스를 최대한 활용하기 위한 5가지 도움말](https://www.tableau.com/ko-kr/learn/whitepapers/5-tips-get-more-google-analytics) - Tableau 백서를 읽어 보십시오(등록 또는 로그인 필요).