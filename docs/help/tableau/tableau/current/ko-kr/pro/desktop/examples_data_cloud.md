---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57d5455200f34475850c09cfd945b2a1e79861004659b7b94fc5204a4cc6ba83
title: Salesforce Data 360
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 938485f940e3e4d1c4bceb167ef84bf6fa7133217755be92c108f03ece83f56a
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Salesforce Data Cloud 커넥터는 Tableau Desktop 2023.2와 함께 출시되었습니다.이 커넥터를 사용하면 Tableau가 Data Cloud에 원활하게 연결되며 Tableau Desktop, Tableau Cloud, Tableau Server 및 Tableau Prep에서 사용할 수 있습니다.이전 CDP 커넥터에 비해 Salesforce Data Cloud 커넥터는 연결이 더 쉽고, API 이름 대신 개체 레이블을 표시하며, 가속화된 쿼리로 구동됩니다.

**참고:** Data Cloud의 이전 명칭은 CDP(Customer Data Platform)였습니다.Customer Data Platform 커넥터는 2023년 10월에 사용 중단되었고, Tableau Desktop 2024.2에서 새로운 연결에 사용할 수 없게 되었으며, Tableau Desktop 2024.3 이상에서 완전히 제거됩니다.CDP 커넥터를 사용하는 기존 자산은 Salesforce Data Cloud 커넥터를 사용하여 다시 만들어야 합니다.

Tableau Desktop 2023.1 이하 버전을 사용하는 경우 [Tableau Desktop(버전 2023.1 이하)](#Tableau)을 참조하십시오.

## Tableau Desktop(버전 2023.2 이상)

Salesforce Data 360에 연결하려면 다음 단계를 완료하십시오.

1. 데이터 메뉴와 새 데이터 원본을 차례로 선택합니다.(Tableau Desktop을 방금 시작한 경우에는 이 단계를 무시하십시오.)
2. 연결 패널의 서버에 연결 섹션에서 Salesforce Data Cloud를 선택합니다.
3. 로그인하고 메시지가 표시되면 액세스를 허용합니다.
4. 데이터 공간을 선택합니다.데이터 공간은 Data Cloud에서 데이터의 논리적 분리를 나타냅니다.Salesforce 2023년 6월 릴리스 이전에는 데이터 공간이 존재하지 않았습니다.
5. Tableau Desktop 2024.1 이상을 사용하는 경우 개체를 사용하여 Data Cloud 개체 유형별로 필터링하거나 모든 개체를 선택합니다.

## Tableau Desktop(버전 2023.1 이하)

> [!WARNING]
> 
> **경고:** CDP(Customer Data Platform) 커넥터는 2023년 10월에 사용 중단되었고, Tableau Desktop 2024.2에서 새로운 연결에 사용할 수 없게 되었으며, Tableau Desktop 2024.3 이상에서 완전히 제거됩니다.CDP 커넥터를 사용하는 기존 자산은 Salesforce Data Cloud 커넥터를 사용하여 다시 만들어야 합니다.

### 1단계: Salesforce Data Cloud JDBC 드라이버 설치

**참고:**Tableau Desktop 버전 2023.1은 JDBC 드라이버 버전 18 이상과만 호환됩니다.

1. Salesforce CDP GitHub 사이트([Salesforce CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases))에서 최신 JDBC 드라이버(Salesforce-CDP-jdbc-\[version\].jar 파일)를 다운로드합니다.
2. 다운로드한 Salesforce-CDP-jdbc-\[version\].jar 파일을 다음 위치로 이동합니다.

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**참고:** 폴더를 보려면 숨기기 취소하십시오.

### 2단계: Tableau에서 Salesforce에 대한 액세스 사용

Tableau는 Salesforce에 대한 연결을 설정할 때 '연결된 앱' 기능을 활용합니다.Salesforce 기술 자료의 [Salesforce에서 Tableau의 액세스를 제어하는 방법(영문)](https://help.salesforce.com/s/articleView?id=004691758&type=1)에 설명된 대로 Salesforce를 구성한 경우 특정 사용 권한 집합 또는 프로필에 할당된 Salesforce 사용자로 액세스가 제한됩니다.

### 3단계: Tableau Desktop에서 Salesforce Data 360에 연결

1. Tableau Desktop(2021.1 이상)을 시작합니다.
2. 연결서버에 연결로 이동하고 Salesforce CDP를 선택합니다.
3. Salesforce CDP 대화 상자의 인증 섹션에서 _OAuth_가 선택되어 있고 OAuth 인스턴스 URL 섹션에서 _https://login.salesforce.com_이 선택되어 있는지 확인합니다.
4. 로그인을 선택하여 웹 브라우저에서 패널을 엽니다.
5. 사용자 이름 및 비밀번호를 사용하여 Salesforce에 로그인합니다.
6. Allow(허용)를 선택합니다.
7. 브라우저 패널을 닫습니다.

이제 Tableau Desktop이 Salesforce Data 360에 연결되었고 Tableau 작업을 수행할 수 있습니다.

## Tableau Cloud 및 Tableau Server

Tableau Cloud 웹 작성을 사용한 연결은 Tableau Desktop과 유사합니다.

- **Tableau Cloud:**[Tableau Cloud 웹 작성을 Data Cloud에 연결](https://help.tableau.com/current/online/ko-kr/config_oauth_sfdc_cdp_online.htm)

Tableau Server에는 추가 구성이 필요합니다.다음 링크를 사용하여 자세한 내용을 알아보십시오.

- **Tableau Server(Windows)**: [Tableau Server를 Data Cloud에 연결](https://help.tableau.com/current/server/ko-kr/config_oauth_sfdc_cdp.htm)
- **Tableau Server(Linux)**: [Tableau Server를 Data Cloud에 연결](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc_cdp.htm)

## 다음 단계

### 액셀러레이터를 사용하여 데이터 인사이트를 빠르게 확보

액셀러레이터를 사용하여 데이터를 빠르게 시각화할 수 있습니다.Tableau 액셀러레이터는 미리 작성된 대시보드로, 데이터 분석을 빠르게 시작하는 데 도움이 되도록 설계되었습니다.액셀러레이터는 특정 산업 및 엔터프라이즈 응용 프로그램에 맞춰집니다.사용자 고유의 데이터로 바꿀 수 있는 샘플 데이터로 구축되므로 최소한의 설정으로 인사이트를 얻을 수 있습니다.액셀러레이터는 [Tableau Exchange](https://exchange.tableau.com/ko-kr)에서 사용할 수 있습니다.액셀러레이터에 대한 자세한 내용은 [액셀러레이터를 사용하여 빠르게 데이터 시각화](https://help.tableau.com/current/online/ko-kr/accelerators.htm)를 참조하십시오.다음과 같은 Salesforce Data Cloud 액셀러레이터를 사용해 볼 수 있습니다.

#### Salesforce Data Cloud Identity Resolution 액셀러레이터

ID 확인 액셀러레이터를 사용하면 Salesforce Data Cloud에서 ID 확인을 해당하는 비즈니스 맞게 사용하는 방법을 탐색할 수 있습니다.수집된 원본, 통합된 개인에 대한 기여도 및 구성을 볼 수 있습니다.자세한 내용은 [Salesforce Data Cloud Identity Resolution](https://exchange.tableau.com/products/624)을 참조하십시오.

#### Salesforce Data Cloud Email Marketing Campaign 액셀러레이터

CDP 이메일 마케팅 캠페인 액셀러레이터를 사용하면 이메일 캠페인의 전체적인 효율성을 모니터링할 수 있습니다.전환율이 가장 높은 캠페인, 시간대별 이메일 추세 등을 탐색할 수 있습니다.자세한 내용은 [Salesforce Data Cloud Email Marketing Campaigns](https://exchange.tableau.com/products/688)를 참조하십시오.

#### Salesforce Data Cloud Customer Engagement 액셀러레이터

마케팅 및 영업 팀을 위한 이 액셀러레이터는 다음과 같은 채널 전체에서 고객의 참여 수준을 포괄적으로 보여주는 탐색용 대시보드입니다.

- 영업
- 이메일
- 메시지(SMS)
- 웹 사이트
- 푸시 알림

이 액셀러레이터는 고객 상호 작용에 가장 좋은 채널을 선택하고 관련된 메시징을 개발하며 긍정적인 고객 경험을 만들어 충성도 및 유지율을 높이는 데 도움이 됩니다.자세한 내용은 [Salesforce Data Cloud Customer Engagement](https://exchange.tableau.com/products/727)를 참조하십시오.

### 참고 항목:

- Salesforce 도움말: [Customer Data Platform에서 Tableau 설정](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau의 Customer Data Platform 데이터 사용](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ko_KR)