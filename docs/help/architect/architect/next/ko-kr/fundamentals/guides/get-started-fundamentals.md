---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5fef82400a58d0f1a8471e7aafcb113a29d784d88a4b2dbfb22299feb8ba14e3
title: 기초부터 시작하기
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/fundamentals/guides/get-started-fundamentals.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/get-started-fundamentals.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f1ea9fb28034738e34772decd3b7617fbc8eb411c5413f01d6c4845f6dedbd4d
products:
  - 기본 사항
  - Architect Site Content Repo
---
# 기초부터 시작하기

이 섹션에서는 Salesforce Platform이 핵심에서 작동하는 방식을 이해하기 위한 필수 지식을 제공합니다. Salesforce 아키텍처에 처음이시거나, 이해를 심화하고자 하시는 분들을 위해, 이 기본 기사들이 견고한 아키텍처 기반 구축에 도움을 드릴 것입니다.

## Salesforce Platform 아키텍처

[아키텍처 기본 사항](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/architecture-basics)은 Salesforce Platform에서 솔루션을 구성하는 방법을 이해할 수 있는 시작 지점입니다. 이 기사는 모든 설계자가 마스터해야 하는 세 가지 필수 영역에 대해 다룹니다.

- **트랜잭션**: Salesforce가 총괄자 제한 및 실행 컨텍스트를 통해 트랜잭션을 정의하고 제어하는 방법에 대해 알아봅니다. 플랫폼의 실행 순서와 모든 데이터베이스 작업 전반에서 데이터 무결성을 보장하는 방법을 이해합니다.

- **메타데이터 vs. 데이터**: 메타데이터와 데이터 간의 중요한 차이점과 Sandbox 개발에서 프로덕션 배포 및 패키지 관리에 이르기까지 응용 프로그램 수명 주기에 미치는 영향을 알아봅니다.

- **플랫폼 API**: 사용 가능한 다양한 Salesforce Platform API를 살펴보고, 각 API를 사용하는 시기를 이해하고, API 버전 관리 및 서비스 점검 계획을 수립하는 방법을 알아봅니다.

이 기사로 시작하여 플랫폼이 자원을 관리하고 제한을 적용하며 응용 프로그램 개발을 위한 API를 제공하는 방법에 대한 기본적인 이해를 구축합니다.

## Salesforce Platform - 미래를 위한 혁신

[Salesforce Platform - Transformed for Tomorrow](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/platform-transformation)는 Salesforce의 플랫폼 아키텍처를 재구성한 포괄적인 혁신 과정을 문서화합니다. 이 자세한 백서에서는 다음을 살펴봅니다.

- **현대 플랫폼 아키텍처**: Salesforce가 일종의 아키텍처에서 AI 기반 응용 프로그램 및 에이전트 환경을 지원하는 독립 서비스가 있는 구조로 발전한 방법을 알아봅니다.

- **Hyperforce 인프라스트럭처**: 여러 퍼블릭 클라우드 제공업체에서 운영되는 Salesforce의 차세대 인프라에 대해 알아보고, 이 인프라가 향상된 확장성, 규정 준수, 그리고 데이터 거주 기능을 제공하는 방법을 살펴봅니다.

- **건축 원칙**: 플랫폼 개발을 안내하는 6가지 핵심 원칙을 이해합니다. 엔터프라이즈급 Trust, 멀티테넌트 설계, 메타데이터 기반 아키텍처, API First 접근 방식, 개방형 및 상호 운용 가능한 시스템, Agentic 기능

- **플랫폼 레이어**: 인프라에서 사용자 환경까지 현대 Salesforce Platform을 구성하는 상호 연결된 계층과 포괄적인 비즈니스 기능을 제공하기 위해 함께 작동하는 방법을 살펴봅니다.

이 기사는 특히 AI와 클라우드 네이티브 아키텍처 시대에 Salesforce가 엔터프라이즈 애플리케이션의 미래를 어떻게 포지셔닝했는지를 이해하는 데 필수적입니다.

## 플랫폼 다중 테넌트 아키텍처

[플랫폼 멀티테넌트 아키텍처](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/platform-multitenant-architecture)에서는 Salesforce Platform이 신뢰할 수 있고 확장 가능하며 사용자 정의할 수 있는 환경을 제공하는 방법에 대해 자세히 알아봅니다. 이 기사는 다음을 설명합니다.

- **멀티테넌트 설계**: 단일 공유 데이터베이스 및 스키마가 수십만 조직의 테넌트별 데이터, 메타데이터, 비즈니스 논리를 안전하게 격리하는 방법을 이해합니다.

- **플랫폼 데이터 레이어**: 범용 데이터 사전(UDD), 유연한 열, 색인화 시스템, 플랫폼이 메타데이터와 데이터를 모두 효율적으로 저장하는 방법을 살펴봅니다.

- **응용 프로그램 개발**: 플랫폼의 브라우저 기반 도구, API, 쿼리 언어, Apex를 포함한 노코드, 로우코드, 프로코드 개발 방식을 지원하는 방법에 대해 알아봅니다.

- **내부 처리**: 플랫폼이 쿼리, 검색, 대량 작업, 스키마 수정, 멀티테넌트 격리를 처리하여 최적의 성능 및 보안을 보장하는 방법을 알아봅니다.

이 기술 요약은 Salesforce Platform을 확장 가능하고 안전하며 사용자 정의할 수 있는 기본 메커니즘을 이해해야 하는 아키텍처에게 매우 유용합니다.

## 플랫폼 공유 아키텍처

[플랫폼 공유 아키텍처](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/platform-sharing-architecture)는 보안 데이터 액세스 모델을 구성하는 포괄적인 가이드입니다. 이 문서는 다음을 다룹니다.

- **공유 구성 요소**: 프로필, 권한 집합, 역할 계층, 조직 전체 기본값, 공유 규칙, 팀, 영역 등을 포함하여 공유 모델을 구성하는 모든 구성 요소에 대해 알아봅니다.

- **구현 시나리오**: 실제 고객 시나리오와 다양한 공유 구성 요소가 함께 작동하여 복잡한 데이터 액세스 요구 사항을 충족하는 방법을 살펴봅니다.

- **모범 사례**: 대용량 데이터, 소유권 왜곡, 영역 관리, 조직 변경 계획에 대한 고려 사항을 이해합니다.

- **문제 해결**: 체계적인 접근 방식을 통해 사용자가 레코드에 액세스하거나 액세스할 수 없는 이유를 진단하고 일반적인 공유 모델 문제를 해결하는 방법을 알아봅니다.

새 공유 모델을 설계하거나 기존 공유 모델을 최적화하는지 여부와 상관없이 이 가이드는 안전하고 유연하며 유지 관리 가능한 데이터 액세스 아키텍처를 만드는 데 필요한 Knowledge 제공합니다.

---

이 네 개의 기사는 Salesforce Platform 아키텍처 지식의 기반을 이룹니다. 아키텍처 기본 사항부터 시작하여 기본 개념에서 고급 아키텍처 패턴으로의 이해를 점진적으로 구축하려면 순서대로 해당 개체를 읽는 것이 좋습니다.
