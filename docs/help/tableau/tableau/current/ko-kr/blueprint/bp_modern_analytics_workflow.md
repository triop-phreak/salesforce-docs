---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e515462def860672f79cbbf7751e8fa0b965757c31b672ff38646b05907f95e5
title: 최신 분석 워크플로우
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_modern_analytics_workflow.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_modern_analytics_workflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6d1108135df9b871e8a208e73ad87c2611b4b9d5e25a4bbd443e5a351bf982b
description: Blueprint explanation of the Modern Analytics Workflow for asking, answering, and sharing data questions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 최신 분석 워크플로우

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

조직에 최신 분석 워크플로우를 도입하면 사람들이 데이터를 사용하여 스스로 질문하고 답할 수 있고, 팀 내외에서 인사이트를 쉽게 공유할 수 있으며, 정확하고 신뢰할 수 있는 안전한 데이터로 의사 결정을 내릴 수 있습니다. 워크플로우를 구성하는 다섯 가지 주요 작업은 액세스 및 뷰, 상호 작용, 분석 및 발견, 공유, 그리고 승격 및 관리입니다.  

![최신 분석 워크플로우 다이어그램입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_modern_analytics_workflow_551x501.png)

최신 분석 워크플로우

다음은 최신 분석 워크플로우의 작업을 실행하는 역할입니다.

- IT 부서 및/또는 BI 전문가 — Tableau Server 관리자는 Tableau 배포를 설치, 관리, 모니터링 및 유지 관리합니다. 서버 관리자 또는 위임받은 사이트 관리자는 사용자 프로비저닝을 수행하고, 보안 및 사용 권한을 유지 관리하며, 거버넌스 감독을 제공합니다. Tableau Cloud의 경우 Tableau Cloud 사이트 관리자가 사용자 프로비저닝을 수행하고 보안 및 사용 권한을 유지 관리하며 거버넌스 감독을 제공하는 한편, IT 전문가가 인증 및 데이터 연결과 같은 기존에 투자한 기술과 통합하는 작업을 담당합니다. Tableau Server와 Tableau Cloud 모두, 프로젝트 리더 사용 권한을 통해 프로젝트 수준으로 관리의 범위를 지정할 수 있습니다.
- 콘텐츠 제작자 — Tableau Creator는 Tableau Prep Builder, Tableau Desktop 및 데이터 연결을 포함한 전체 Tableau Server 또는 Tableau Cloud 작성 기능에 대한 라이선스가 부여되어 콘텐츠를 만들 수 있습니다. Tableau Explorer는 기존 콘텐츠를 사용하여 웹 작성 내에서 모든 작성을 수행합니다. 적절한 사용 권한이 부여된 사이트 관리자 및 Tableau Creator 또는 Tableau Explorer는 콘텐츠 유효성 검사, 승격 및 인증할 수 있습니다.
- 정보 소비자 — Tableau Viewer는 데스크톱, 태블릿 및 스마트폰을 통해 Tableau Server 또는 Tableau Cloud의 콘텐츠에 액세스하여 콘텐츠를 보고 콘텐츠와 상호 작용합니다. 서버 및 사이트 관리자, Creator 및 Explorer도 콘텐츠를 소비할 수 있습니다.

분석 기술이 향상되면, 적절한 라이선스 및 사용 권한을 부여받은 사용자가 콘텐츠 소비에서 콘텐츠 작성, 콘텐츠 승격으로 전환할 수 있으므로 이러한 역할 사이의 경계는 더욱 유동적으로 바뀝니다.