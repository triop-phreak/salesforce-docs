---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32b8f23eb971ef5b9578223450e4e9493614ffaf4f718fdd6872e14a13c8626d
title: Databricks
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc0adf9128a543db6e99a7f8e7beda8f68617c35eec79bee51e9a4ec70f121e5
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Databricks

이 문서에서는 Tableau를 Databricks 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름
- 데이터 원본에 대한 HTTP 경로
- 인증 방법:
    - Databricks 로그인(권장)
    - 개인용 액세스 토큰
    - 서비스 사용자
- 선택한 인증 방법과 함께 사용되는 로그인 자격 증명:
    - Databricks 로그인 세부 정보(OAuth)
    - 개인용 액세스 토큰 비밀번호
    - 서비스 사용자 클라이언트 ID 및 암호
- Databricks 컴퓨팅 리소스에 대한 연결 세부 정보
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Databricks를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 서버 호스트 이름을 입력합니다.
    2. 데이터 원본에 대한 HTTP 경로를 입력합니다.
    3. 인증 방법을 Databricks 로그인(권장), 개인용 액세스 토큰 또는 서비스 사용자 중에서 선택합니다.
        
        참고: Databricks 사용자 이름 및 비밀번호를 사용하는 기본 인증은 2024년 7월 기준으로 지원이 종료되었습니다. 자세한 내용은 [Databricks에서 관리하는 비밀번호의 수명 종료(영문)](https://docs.databricks.com/en/security/auth/password-deprecation.html)를 참조하십시오.
    4. 선택한 인증 방법에 대한 로그인 자격 증명을 입력합니다.
        
        - Databricks 로그인의 경우 구성된 OAuth 응용 프로그램으로 로그인합니다. 자세한 내용은 [Tableau Server에서 Databricks 로그인 구성(영문)](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html)을 참조하십시오.
        - 개인용 액세스 토큰의 경우 해당하는 **비밀번호**를 입력합니다. 액세스 토큰에 대한 자세한 내용은 Databricks 웹 사이트에서 [개인용 액세스 토큰(영문)](https://docs.databricks.com/aws/en/dev-tools/auth/pat)을 참조하십시오.
        - 서비스 사용자의 경우 클라이언트 ID 및 암호를 제공합니다. (Databricks 서비스 사용자 관리에 대한 자세한 내용은 Databricks 웹 사이트에서 [서비스 사용자 관리(영문)](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals)를 참조하십시오.)
    5. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    6. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 아래에서 원하는 스키마를 선택하거나 텍스트 상자를 사용하여 스키마 이름을 검색합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## Databricks 최상의 방법 및 문제 해결

통합 문서, 연결 및 일반적인 Tableau 성능을 최적화하는 방법에 대해 자세히 알아보려면 [통합 문서 성능 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/performance_tips.htm)에서 다양한 권고안을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- Databricks 클러스터에서 Tableau를 사용할 때 최상의 방법과 문제 해결에 대한 자세한 내용은 Databricks 설명서에서 [Tableau 및 Databricks 연결(영문)](https://docs.databricks.com/user-guide/bi/tableau.html)을 참조하십시오.