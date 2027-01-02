---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a064567b74aa48b9dd9c3fe62512820e8f7ade9048d879b9d4fb6e3bc023367
title: Tableau의 연결된 앱을 사용하여 응용 프로그램 통합
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34400deb54937d59c28b71c73763b1f4705e7fb3e12237102e798d9f2c627165
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 연결된 앱을 사용하여 응용 프로그램 통합

Tableau 2022.1부터 Tableau의 연결된 앱을 사용하면 Tableau Server 사이트와 Tableau 콘텐츠가 내장된 외부 응용 프로그램 간의 명시적 신뢰 관계를 수립하여 원활하고 안전한 인증 경험을 지원할 수 있습니다. Tableau의 연결된 앱 기능이 REST API 권한 부여를 지원하도록 확장되었습니다. 그리고 2023년 10월부터는 Tableau 메타데이터 API에서 연결된 앱을 사용한 REST API 권한 부여가 인식됩니다. 2025년 2월부터 Tableau VizQL 데이터 서비스에서 연결된 앱을 사용한 REST API 권한 부여가 인식됩니다.

**참고:** Tableau의 연결된 앱과 Salesforce의 연결된 앱은 서로 다르며 다른 기능을 제공합니다. 현재 Tableau의 연결된 앱은 Tableau 뷰 및 메트릭을 외부 응용 프로그램에 내장하는 데 최적화되어 있으며 Tableau REST API에 대한 액세스 권한을 부여하는 데 사용됩니다. (2023년 10월에 Tableau는 Tableau Cloud 및 Tableau Server 버전 2023.3에서 메트릭을 내장하는 기능을 사용 중지합니다.)

2가지 유형의 연결된 앱(직접 신뢰 또는 OAuth 2.0 신뢰)을 구성할 수 있습니다.

### 직접 신뢰

_직접 신뢰_를 사용하면 다음을 수행할 수 있습니다.

- 내장할 수 있는 콘텐츠와 콘텐츠를 내장할 수 있는 위치에 대한 액세스 제한
- IdP(ID 공급자) 통합 없이 SSO(Single Sign-On)를 사용하여 내장된 콘텐츠에 액세스할 수 있는 기능 제공
- 외부 응용 프로그램에서 직접 인증할 수 있는 기능 제공
- JWT(JSON 웹 토큰)를 사용하여 사용자 대신 Tableau REST API 및 Tableau 메타데이터 API(Tableau Server 2023년 10월부터 해당)에 대한 액세스 권한을 프로그래밍 방식으로 부여
- JWT(JSON 웹 토큰)를 사용하여 사용자 대신 Tableau REST API 및 Tableau VizQL 데이터 서비스(Tableau Server 2025년 2월부터 해당)에 대한 액세스 권한을 프로그래밍 방식으로 부여
- 사용자 또는 응용 프로그램이 수행할 수 있는 Tableau REST API 기능의 범위 지정
- 다음과 같은 추가 기능을 사용하도록 설정:
    - 어설션을 사용한 동적 그룹 멤버십(Tableau Server 2024.2부터)
    - 사용자 특성 함수(Tableau Server 2025.1부터)
    - SCIM용 외부 토큰(Tableau Server 2025.3부터)

이 연결된 앱 유형에 대한 자세한 내용은 [직접 신뢰를 사용하여 연결된 앱 구성](https://help.tableau.com/current/server-linux/ko-kr/connected_apps_direct.htm)을 참조하십시오.

### OAuth 2.0 신뢰

_OAuth 2.0 신뢰_를 사용하면 다음을 수행할 수 있습니다.

- 내장할 수 있는 콘텐츠와 콘텐츠를 내장할 수 있는 위치에 대한 액세스 제한
- IdP(ID 공급자)를 통해 SSO(Single Sign-On)를 사용하여 내장된 콘텐츠에 액세스할 수 있는 기능 제공
- 표준 OAuth 2.0 프로토콜을 사용하여 액세스 권한 제공
- 사용자 대신 Tableau REST API 및 메타데이터 API(Tableau Server 2023년 10월부터 해당)에 대한 액세스 권한을 프로그래밍 방식으로 부여
- 사용자 대신 Tableau REST API 및 VizQL 데이터 서비스(Tableau Server 2025년 2월부터 해당)에 대한 액세스 권한을 프로그래밍 방식으로 부여
- 사용자 또는 응용 프로그램이 수행할 수 있는 Tableau REST API 기능의 범위 지정
- 다음과 같은 추가 기능을 사용하도록 설정:
    - 어설션을 사용한 동적 그룹 멤버십(Tableau Server 2024.2부터)
    - 사용자 특성 함수(Tableau Server 2025.1부터)
    - SCIM용 외부 토큰(Tableau Server 2025.3부터)

이 연결된 앱 유형에 대한 자세한 내용은 [OAuth 2.0 신뢰를 사용하여 연결된 앱 구성](https://help.tableau.com/current/server-linux/ko-kr/connected_apps_eas.htm)을 참조하십시오.

## 이 섹션의 다른 문서