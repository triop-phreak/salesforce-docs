---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7d585f312b3b21ed99d3872e61d2540f4441089e85663481861b3a38cb0c9ff
title: 개발자 리소스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 845e1b583b4dca44291086ba12947f60a45a20fa367c8a84f1d62aa89386945a
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 개발자 리소스

[Tableau 개발자 포털](https://www.tableau.com/ko-kr/developer)은 Tableau 확장 및 자동화와 관련된 모든 사항을 다루는 장소입니다. 개발자 포털에서 다음과 같은 정보에 액세스할 수 있습니다.

- **JavaScript API** - Tableau 뷰를 사용자의 웹 응용 프로그램에 통합할 수 있습니다.
- **Tableau Cloud Manager REST API** - 테넌트에 속한 여러 Tableau Cloud 사이트와 해당 사용자를 중앙에서 관리하고 구성합니다.
- **Tableau REST API** - Tableau Server 또는 Tableau Cloud에서 HTTP를 통해 프로비저닝, 사용 권한 및 게시를 관리할 수 있습니다. REST API를 사용하면 데이터 원본, 프로젝트, 통합 문서, 사이트 사용자 및 사이트의 기반이 되는 기능에 액세스할 수 있습니다. 이러한 기능에 액세스하여 사용자 지정 응용 프로그램을 만들거나 서버 리소스와의 상호 작용을 스크립트로 만들 수 있습니다.
- **Tableau SDK** - C, C++, Java 또는 Python을 사용하여 모든 데이터에서 추출을 만든 다음 추출을 게시할 수 있습니다.
- **Tableau Metadata API** - GraphQL를 사용하면 Tableau 콘텐츠 및 관련 외부 자산과 메타데이터를 검색하고 쿼리할 수 있습니다.
- **웹 데이터 커넥터** - JavaScript에서 HTTP를 통해 액세스할 수 있는 거의 모든 데이터에 대한 Tableau 연결을 만들 수 있습니다. 이러한 데이터에는 내부 웹 서비스, JSON 데이터, XML 데이터, REST API 및 다른 많은 소스가 포함될 수 있습니다.
- ODBC 커넥터 - 광범위한 데이터 원본에서 지원하는 데이터 액세스 프로토콜인 ODBC(Open Database Connectivity)를 사용하여 연결을 만듭니다. Tableau Desktop에서는 기본 제공 ODBC 커넥터를 사용하여 모든 ODBC 호환 소스에 연결할 수 있습니다.

이러한 리소스 외에도 완벽한 설명서와 예제를 구할 수 있으며 Tableau 개발자 커뮤니티에서 도움을 받을 수 있습니다.

### **Tableau Cloud 사용자를 위한 참고 사항**

- Tableau Cloud에 대한 REST API 호출을 수행할 때 사이트가 존재하는 인스턴스의 URL을 사용해야 합니다. 예를 들어 https://10ay.online.tableau.com/을 사용합니다.
    
    자세한 내용은 [URI를 사용하여 리소스 지정](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources)에서 **Tableau Cloud에서 리소스 지정**을 참조하십시오.
- Tableau REST API로 제공되는 메서드 중 일부는 Tableau Cloud에 적용할 수 없습니다. 자세한 내용은 [API 참조](https://help.tableau.com/current/api/rest_api/ko-kr/help.htm#REST/rest_api_ref.htm)에서 범주별 API 목록을 참조하십시오.

[개발자 커뮤니티로 이동](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)