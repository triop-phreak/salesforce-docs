---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21415d21dcdb636c93364c28759842d952b938fb8c7a1d85a54c0ba1df34f1fa
title: Tableau Cloud 웹 작성을 Salesforce Data Cloud에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/ko-kr/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56c5d02945a659196f2e5d6cf7a0b282dcf27958115cd26c6eb23a10918a3268
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud 웹 작성을 Salesforce Data Cloud에 연결

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Salesforce Data Cloud 커넥터는 2023년 10월 Tableau Cloud에서 출시되었습니다. 이 커넥터를 사용하면 Tableau가 Data Cloud에 원활하게 연결되며 Tableau Desktop, Tableau Cloud, Tableau Server 및 Tableau Prep에서 사용할 수 있습니다. 이전 CDP 커넥터에 비해 Salesforce Data Cloud 커넥터는 연결이 더 쉽고, API 이름 대신 개체 레이블을 표시하며, 가속화된 쿼리로 구동됩니다.

**참고:** Data Cloud의 이전 명칭은 CDP(Customer Data Platform)였습니다. Customer Data Platform 커넥터는 2023년 10월에 사용 중단되었고, 2024년 6월에 Tableau Cloud에서 새로운 연결에 사용할 수 없게 되었으며, 2024년 10월 이후에는 Tableau Cloud에서 완전히 제거됩니다. CDP 커넥터를 사용하는 기존 자산은 Salesforce Data Cloud 커넥터를 사용하여 다시 만들어야 합니다.

Tableau Cloud 웹 작성을 Customer Data Platform에 연결하려면 다음 단계를 완료하십시오.

1. 탐색 페이지에서 새로 만들기를 선택한 다음에 통합 문서를 선택합니다. 또는 데이터 메뉴와 새 데이터 원본을 차례로 선택합니다.
2. 데이터에 연결 창에서 커넥터 탭을 선택합니다.
3. Salesforce Data Cloud를 선택합니다.
4. 로그인하고 메시지가 표시되면 액세스를 허용합니다.
5. 데이터 공간을 선택합니다. 데이터 공간은 Data Cloud에서 데이터의 논리적 분리를 나타냅니다. Salesforce 2023년 6월 릴리스 이전에는 데이터 공간이 존재하지 않았습니다.
6. 개체를 사용하여 Data Cloud 개체 유형별로 필터링하거나 모든 개체를 선택합니다.