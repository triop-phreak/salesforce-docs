---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16f736a4243285a7f452e2f850328e1c2cdbe04614443d7f81f4bb1178502f6e
title: 개발자 리소스 - REST API
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 179e6e2cff7981dc400fba64e6333a1f8631587c9c6d5b74d402769b62d32e2b
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 개발자 리소스 - REST API

Tableau Server REST API를 사용하여 Tableau를 기존 워크플로우에 통합하고 자동화할 수 있습니다. Tableau Server REST API를 사용하면 콘텐츠, 사용자, 사이트 및 흐름에 프로그래밍 방식으로 액세스하여 작업을 수행할 수 있습니다. HTTP를 통해 Tableau Server 또는 Tableau Cloud의 프로비저닝, 사용 권한 및 게시를 관리합니다. REST API를 사용하면 데이터 원본, 프로젝트, 통합 문서, 사이트 사용자, 사이트 및 흐름의 기반 기능에 액세스할 수 있습니다. 이러한 기능에 액세스하여 사용자 지정 응용 프로그램을 만들거나 서버 리소스와의 상호 작용을 스크립트로 만들 수 있습니다.

Tableau REST API는 다음과 같은 흐름 기능을 지원합니다.

흐름 게시, 흐름 예약, 필요에 따른 흐름 실행, 사용 권한 관리, 흐름 다운로드 등을 지원하는 새로운 흐름 끝점이 추가되었습니다. 흐름에 사용할 수 있는 새로운 REST API 끝점의 전체 목록은 [흐름 메서드(영어)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)를 참조하십시오.

또한 새 흐름 일정 만들기, 새 사이트 만들기, 기존 사이트 업데이트 및 기본 사용 권한 관리 같은 기능을 지원하도록 [기존 끝점](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm)이 업데이트되었습니다.

**참고**: REST API를 사용하여 흐름을 실행할 때 Data Management 라이선스가 필요합니다.