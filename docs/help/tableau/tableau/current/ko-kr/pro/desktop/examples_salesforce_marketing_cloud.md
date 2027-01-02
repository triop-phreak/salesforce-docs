---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d950df61d45b2441366834283441bc51a5f639e3a250d16f191d3a52f05b46fc
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d652706d02a61a1c86e40ed719fe3f72dce1c6af36bb0c778478df24c28c96ea
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Salesforce Marketing Cloud

이 문서에서는 Tableau를 Salesforce Marketing Cloud 커넥터에 연결하는 방법을 설명합니다. 시작하려면 커넥터를 설치하고 API(응용 프로그래밍 인터페이스) 연결을 허용하도록 인스턴스를 구성해야 합니다. Marketing Cloud 커넥터를 사용하려면 플러그인(.taco 파일)과 드라이버가 필요합니다.

**참고:** MFA(다단계 인증)는 지원되지 않습니다.

## 필요한 드라이버

컴퓨터에 드라이버가 설치되어 있는지 확인해야 합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172)에 대한 링크와 함께 메시지가 표시됩니다.

## MFA 관련 문제 해결 방법

Salesforce Marketing Cloud에서 MFA를 사용하는 데 문제가 발생할 수 있습니다. 그러면 먼저 웹 UI 로그인에서 MFA를 사용하도록 설정한 다음 Tableau Exchange에서 단계를 수행해야 합니다. 관련 지침은 다음을 참조하십시오.

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### 커넥터 설치

다음 단계에 따라 Tableau에 커넥터를 설치하십시오.

1. Tableau의 **연결** 패널에서 **서버에 연결** 섹션으로 이동합니다.
2. 더 보기를 선택하고, 연결 목록에서 **Salesforce Marketing Cloud**를 선택합니다. 필요한 경우 Tableau에서 커넥터를 설치하고 다시 시작합니다.
3. 나타난 대화 상자에서 다음 정보를 입력합니다.
    1. 사용자에서 Marketing Cloud API 사용자의 이름을 입력합니다.
    2. 비밀번호에서 Marketing Cloud의 API 사용자 계정과 연결된 비밀번호를 입력합니다.
    3. 하위 도메인에서 Marketing Cloud 구성 요약에 SOAP 기본 URI의 일부로 나열된 하위 도메인을 입력합니다(예: `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. 로그인을 클릭하여 연결을 완료합니다.

## Marketing Cloud 인스턴스 구성

Marketing Cloud 커넥터를 사용하려면 API 통합을 구성하고 적절한 권한을 부여해야 합니다. 구성된 후 Tableau의 커넥터 대화 상자에 입력할 수 있는 하위 도메인 값이 인스턴스에 포함됩니다.

하위 도메인을 식별하는 정보는 Salesforce Marketing Cloud 사용 [설명서](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "Salesforce Marketing Cloud 하위 도메인 설명서에 대한 링크")를 참조하십시오.

**참고:** Marketing Cloud 관리자만 하위 도메인을 구성할 수 있습니다.

## 데이터 새로 고침

Tableau는 Marketing Cloud 커넥터에 대한 데이터 추출 연결만 지원합니다. 데이터 추출 항목을 새로 고쳐서 데이터를 업데이트할 수 있습니다. 자세한 내용은 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오. 새로 고침 일정에 대한 자세한 내용은 [통합 문서를 게시할 때 추출 새로 고침 예약](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_schedules.htm)을 참조하십시오.

#### 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.
- Salesforce 도움말: [Customer Data Platform에서 Tableau 설정](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau에서 Customer Data Platform 활성화](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau의 Customer Data Platform 데이터 사용](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ko_KR)