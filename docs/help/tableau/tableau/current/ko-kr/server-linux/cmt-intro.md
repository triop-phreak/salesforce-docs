---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc187bc0d89fc68bf8c4a890c1c2d130a9b2c6997ce5faca2b8b24eb981427cd
title: Tableau Content Migration Tool 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 537cb901fb7c90aa8f48d903a7656529f32950925fda93cbf245c54c01522da5
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Content Migration Tool 정보

이 문서 집합에서는 Tableau Content Migration Tool의 설정, 사용 및 유지 관리에 대해 안내합니다.

**참고**: Tableau Server에서 Tableau Cloud로 이동할 때는 Tableau Content Migration Tool에서 마이그레이션을 권장하지 않습니다. Tableau Server에서 Tableau Cloud로 마이그레이션하려면 [Tableau 마이그레이션 SDK](https://help.tableau.com/current/api/migration_sdk/ko-kr/index.html)를 사용하십시오. Tableau Content Migration Tool 권장 사용 사례 참조: [Tableau Content Migration Tool 사용 사례](https://help.tableau.com/current/server-linux/ko-kr/cmt-use-cases.htm#cmt-use-cases)

## Content Migration Tool란?

Content Migration Tool은 Tableau Server 사이트 간에 콘텐츠를 복사하거나 마이그레이션할 수 있는 손쉬운 방법을 제공합니다. 단일 Tableau Server 설치의 여러 사이트 간에 이 작업을 수행하거나 사용자 기반 라이선스가 있는 경우 개별 설치(예: Tableau Server의 개발 인스턴스와 프로덕션 설치)의 사이트 간에 이 작업을 수행할 수 있습니다. Content Migration Tool 사용자 인터페이스는 한 번 사용할 수 있는 “마이그레이션 계획” 또는 다수의 마이그레이션에 사용할 수 있는 템플릿 형태의 마이그레이션 계획을 작성하는 데 필요한 단계를 안내합니다.

콘텐츠를 마이그레이션하기 전에 Tableau Blueprint의 [콘텐츠 거버넌스(영어)](https://help.tableau.com/current/blueprint/ko-kr/bp_governance_in_tableau.htm#content-governance-in-tableau) 섹션을 검토하는 것이 좋습니다.

## 도움말 및 지원

이 설명서로 해결할 수 없는 문제가 있는 경우 [Tableau 기술 지원](http://www.tableau.com/ko-kr/support/request)에 문의하십시오.

## 이 섹션의 다른 문서