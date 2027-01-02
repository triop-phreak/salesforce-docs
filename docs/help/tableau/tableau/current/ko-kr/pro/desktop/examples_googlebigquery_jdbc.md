---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 471111711f869f8bd3b6aadf2ce2c1a9a28f3c46e056742b7063c2b6cd50a6be
title: Google BigQuery JDBC
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_googlebigquery_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_googlebigquery_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fa14d77526a3c6c6cc4f685192fb309ce5ffdde8edeae5b6b6857f0479cdcbd
description: Connect Tableau Desktop and Tableau Cloud to Google BigQuery using the JDBC connector.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google BigQuery JDBC

이 문서에서는 Tableau Desktop 및 Tableau Cloud를 Google BigQuery(JDBC)에 연결하는 방법을 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- Google BigQuery 청구 프로젝트 ID(대/소문자 구분)
- Google BigQuery 사용 권한:
    - 성능 향상을 위해 Storage API를 사용하는 경우 사용자 계정에 `bigquery.readsessions.getData` 사용 권한이 있어야 합니다.
    - 대규모 테이블(예: 10GB)을 쿼리하는 경우 사용자 계정에 `bigquery.readsessions.create` 사용 권한이 있어야 합니다.

## 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다.컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers?_ga=2.201087918.1238604288.1679430176-92598674.1667837264)(링크가 새 창에서 열림) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## Tableau Desktop에서 연결 만들기

Tableau Desktop에서는 Google BigQuery 커넥터를 통해 2가지 인증 방법을 사용할 수 있습니다.서비스 계정을 사용하거나 OAuth를 사용하여 로그인할 수 있습니다.

#### 서비스 계정을 사용하여 로그인하려면 다음 단계를 완료하십시오.

1. Tableau를 시작하고 **연결**에서 **Google BigQuery JDBC**를 선택합니다.
2. **청구 프로젝트 ID**를 입력합니다.청구 프로젝트 이름이 아니라 Google Cloud 청구 프로젝트 ID를 사용해야 합니다.
3. **인증**에서 **서비스 계정(JSON) 파일을 사용하여 로그인**을 선택합니다.
4. 파일 경로를 입력하거나 **찾아보기** 단추를 사용하여 검색합니다.
5. (선택 사항) **고급** 탭으로 이동합니다.
6. 추출을 빠르게 가져오려면 **고급** 탭에서 **Storage API 사용**을 선택합니다.
7. **모든 프로젝트 열거** 옵션을 선택 취소하면 처리 시간을 개선하는 데 도움이 됩니다.
8. 변경을 수행한 후 **로그인**을 선택합니다.
9. 비밀번호를 입력하여 계속합니다.
10. Tableau에서 Google BigQuery 데이터에 액세스할 수 있도록 **동의**를 선택합니다.그런 다음 브라우저를 닫으라는 메시지가 표시됩니다.인증이 완료되면 제공한 청구 프로젝트 ID를 사용하여 통합 문서가 만들어집니다.

#### OAuth를 사용하여 로그인하려면 다음 단계를 완료하십시오.

1. **Tableau**를 시작하고 **연결**에서 **Google BigQuery JDBC**를 선택합니다.
2. 청구 프로젝트 ID를 입력합니다.청구 프로젝트 이름이 아니라 Google Cloud 청구 프로젝트 ID를 사용해야 합니다.
3. **인증**에서 **OAuth를 사용하여 로그인**을 선택합니다.
4. (선택 사항) **고급** 탭으로 이동합니다.
5. 추출을 빠르게 가져오려면 **고급** 탭에서 **Storage API 사용**을 선택합니다.
6. **모든 프로젝트 열거** 옵션을 선택 취소하면 처리 시간을 개선하는 데 도움이 됩니다.
7. **로그인**을 선택합니다.
8. 데이터가 있는 계정을 선택합니다.
9. **계속**을 선택하여 Tableau에서 Google BigQuery 데이터에 액세스할 수 있도록 허용합니다.인증이 완료되면 제공한 청구 프로젝트 ID를 사용하여 통합 문서가 만들어집니다.

## Tableau Cloud에서 연결

Tableau Cloud에서는 Google BigQuery 커넥터를 통해 OAuth 인증 방법을 사용할 수 있습니다.

1. Tableau를 시작하고 **연결**에서 **Google BigQuery JDBC**를 선택합니다.
2. 청구 프로젝트 ID를 입력합니다.청구 프로젝트 이름이 아니라 Google Cloud 청구 프로젝트 ID를 사용해야 합니다.
3. **인증**에서 OAuth를 사용하여 로그인을 선택합니다.
4. (선택 사항) **고급** 탭으로 이동합니다.
5. 추출을 빠르게 가져오려면 **고급** 탭에서 **Storage API 사용**을 선택합니다.
6. **모든 프로젝트 열거** 옵션을 선택 취소하면 처리 시간을 개선하는 데 도움이 됩니다.
7. **로그인**을 선택합니다.
8. 데이터가 있는 계정을 선택합니다.
9. **계속**을 선택하여 Tableau에서 Google BigQuery 데이터에 액세스할 수 있도록 허용합니다.인증이 완료되면 제공한 청구 프로젝트 ID를 사용하여 통합 문서가 만들어집니다.

## 기존 통합 문서 마이그레이션

Google BigQuery API 커넥터에서 JDBC 커넥터로 통합 문서를 마이그레이션하려면 수동으로 데이터 원본을 Google BigQuery(JDBC)로 변경하고 다시 게시해야 합니다.