---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e7c9606420ac50c6376f14dba5104ac599064bd40471a42f8a5b5adeea37eca1
title: Agentforce 시작하기
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/fundamentals/guides/get-started-agentforce.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/get-started-agentforce.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: bbab998424e3b47091e00a898518829f4fad2c27792d35be24cb760913e84d60
products:
  - 기본 사항
  - Architect Site Content Repo
---
# Agentforce 시작하기

이 섹션에서는 Salesforce Agentforce 플랫폼에서 지능형 AI 에이전트를 구축할 수 있는 실용적인 지침을 제공하며, 에이전트 패턴, 구현, 엔터프라이즈 아키텍처 및 전체 개발 수명 주기를 다룹니다.

## Agentforce를 활용한 에이전트 패턴 및 구현

[Agentforce를 활용한 에이전트 패턴 및 구현](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/agentic-patterns)은 AI 에이전트의 주요 유형과 구축 방법을 기술적으로 설명합니다. 이 백서에는 다음이 포함됩니다.

- **에이전트 분류**: 대화형, 사전 예방형, 환경형, 자율 및 공동 작업형 5개의 핵심 AI 에이전트 유형이 사용 사례 요구 사항에 맞게 매핑됩니다.

- **CRM 사용 사례**: 실제 비즈니스 프로세스 예와 함께 각 에이전트 유형에 대한 고객 관계 관리 시나리오

- **아키텍처 청사진**: Flow, Apex, Data 360, Agent-to-Agent(A2A) 통신 및 MCP(모델 컨텍스트 프로토콜) 상호 운용성에 대한 기술적 예를 제공하는 Agentforce 플랫폼 참조 아키텍처입니다.

- **구현 지침**: 직접 조작에서 목표 지향 위임으로 전환되며, 사용자를 대신해 이해, 추론, 행동할 수 있는 에이전트를 위한 패턴들을 제공합니다.

이 백서는 다양한 유형의 에이전트를 이해하고 Agentforce 플랫폼에서 효과적으로 구현하는 방법을 알고 싶어하는 개발자와 아키텍처를 대상으로 합니다.

## 엔터프라이즈 에이전트 아키텍처 및 디자인 패턴

[엔터프라이즈 에이전트 아키텍처 및 디자인 패턴](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/enterprise-agentic-architecture)은 패턴 기반 방법론을 사용하여 다중 에이전트 아키텍처에 구조를 제공합니다. 이 문서에서는 다음을 제공합니다.

- **설계 패턴 접근법**: 개체 지향 패턴 개념에 기반한 에이전트 솔루션 디자인 패턴 원칙을 제시하며, 신뢰성, 반복성, 확장성 및 관리 용이성을 갖춘 아키텍처 설계에 중점을 둡니다.

- **다중 에이전트 논리**: 엔터프라이즈 문제 및 기회를 비롯한 다중 에이전트 아키텍처의 이유입니다.

- **패턴 카탈로그**: 자연어 기반 의도 패턴에서 우려 사항을 분리하는 복잡한 다중 에이전트 패턴, 프레젠테이션 및 상호 작용 계층에서 추론을 위한 UX 중심 에이전트 패턴 등 다양한 에이전트 패턴 모음

- **패턴 구성 요소**: 구성 요소 다이어그램, 사용 권장 사항, 대표적인 사용 사례를 포함한 표준 패턴 요소

이 백서는 에이전트를 더 큰 아키텍처 내의 구성 요소, 조합자, 실행자 및 협업자로 인식함으로써, 사용자 여정 전반에 걸쳐 이전에는 불가능했던 경험을 창출할 수 있는 풍부한 에이전트 솔루션을 구상할 수 있도록 도와줍니다.

## 에이전트 개발 수명 주기: 기획에서 프로덕션까지

[에이전트 개발 수명 주기: 기획에서 프로덕션까지](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/agent-development-lifecycle)는 ADLC(Agent Development Lifecycle), 자율 에이전트 구축 방법론에 대한 포괄적인 가이드를 제공합니다. 이 문서는 다음을 다룹니다.

- **ADLC 프레임워크**: 에이전트 개발 수명 주기는 기존의 소프트웨어 개발 수명 주기(SDLC) 방법론과 달리, 자율 에이전트 및 결정적이지 않은 동작에 초점을 맞춥니다.

- **5단계**: 5개의 핵심 ADLC 단계(아이디어 및 설계, 개발(내부 루프), 테스트 및 유효성 검사, 배포, 연속 모니터링 및 조정(외부 루프)).

- **Agentforce Platform**: 에이전트 설계, 데이터 처리, 배포, 지속적인 모니터링 등 전체 에이전트 개발 수명 주기 전반에 걸쳐 Agentforce 기능을 제공합니다.

- **Pro-Code 구현**: 프로토타입 제작, 기능 엔지니어링, 모델 배포, 성능 튜닝, 서비스 점검을 포함하여 Agentforce 에이전트 개발에 대한 프로 코드 워크플로 및 실제 예입니다.

이 문서는 SDLC에 익숙한 개발자 및 엔터프라이즈 아키텍처가 에이전트 기반 시스템으로 전문 지식을 확장하고 프로덕션 지원 에이전트를 구축하기 위한 이론적 Knowledge 실용적인 기술을 모두 제공하려는 경우에 고안되었습니다.

## AI 기반 에이전트 엔터프라이즈를 위한 IT 아키텍처

[에이전트 엔터프라이즈 - AI 기반 미래를 위한 IT 아키텍처](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/agentic-enterprise-it-architecture)는 CIO, CDO 및 IT 리더들이 에이전트 엔터프라이즈로 전환하기 위한 여정을 계획하는 데 도움이 되는 전략적 가이드입니다. 이 문서는 다음을 다룹니다.

- **IT 전환**: 향후 3~5년을 위한 엔터프라이즈 IT 아키텍처와, 에이전트 기반 인력의 대규모 배포를 위한 요구 사항을 다룹니다.

- **비즈니스 역량**: 에이전트 시스템으로 구현되는 새로운 엔터프라이즈 역량에는 인간 생산성 증대, 적응적 개선, 조직 회복력 등이 포함됩니다.

- **참조 아키텍처**: 지능형 AI 에이전트로 구성된 디지털 인력과 인간 작업자의 통합을 위한 전략적 가이드와 참조 아키텍처를 제공합니다.

- **전략적 계획**: 정보 사일로, 수동 프로세스, 잘못 정렬된 인센티브를 에이전트 기반 솔루션으로 해결하는 엔터프라이즈 전환 접근 방식을 다룹니다.

이 문서는 에이전트 엔터프라이즈 구축에 대한 전략적 영향 및 IT 아키텍처 요구 사항을 이해해야 하는 경영진에게 필수적입니다.

## MuleSoft를 활용한 에이전트 엔터프라이즈 아키텍처 설계

[MuleSoft를 활용한 에이전트 엔터프라이즈 아키텍처 설계](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/mulesoft-architecting-agentic-enterprise)는 MuleSoft의 통합 플랫폼을 이용해 지능형 엔터프라이즈를 설계하는 관점을 제시합니다. 이 문서는 다음을 다룹니다.

- **Composable Integration Foundation**: MuleSoft의 3계층 API 주도 연결 모델(시스템, 프로세스, 익스피리언스 API)은 에이전트 실행성의 기반으로 작용합니다.

- **에이전트 패브릭**: 에이전트 에코시스템 전반에서 에이전트 검색, 오케스트레이션, 거버넌스, 관찰 가능성을 위한 MuleSoft 에이전트 패브릭 기능.

- **오픈 표준 지원**: 모델 컨텍스트 프로토콜(MCP) 및 Agent2Agent(A2A)와 같은 개방형 표준을 지원하여 간단한 명령과 복잡한 다중 에이전트 공동 작업을 활성화합니다.

- **거버넌스 및 보안**: 통합된 에이전트 관리 및 거버넌스를 통해 사일로를 줄이고 보안 태세를 개선하며 운영 복잡성을 낮춥니다.

이 문서는 에이전트를 기존 엔터프라이즈 시스템과 통합하고 에이전트 에코시스템 전체에서 적절한 거버넌스, 보안, 관찰 가능성을 보장해야 하는 아키텍처에게 유용합니다.

## MuleSoft 에이전트 패브릭 - 심층 분석

[MuleSoft Agent Fabric - Deep Dive](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/mulesoft-agent-fabric-deep-dive)은 MuleSoft의 Agent Fabric 사용에 대한 포괄적인 개요를 제공합니다. 적용 범위:

- **에이전트 패브릭 비전**: 에이전트 확장을 관리하고 이기종 에이전트 및 도구 전체에서 관리되고 조율되는 엔터프라이즈 에이전트 네트워크를 활성화하는 통합 플랫폼입니다.

- **4개의 핵심 기둥**: 중앙 집중식 검색(Agent Registry), 지능형 오케스트레이션(Agent Broker), 엔터프라이즈 거버넌스 및 보안(Flex Gateway), 엔드 투 엔드 관찰 가능성(Agent Visualizer).

- **사양 우선 아키텍처**: YAML 기반 선언적 에이전트 네트워크 정의가 실행에서 분리되어 이식성, 재사용, 버전 관리, 수명 주기 관리를 활성화합니다.

- **확장 가능한 오케스트레이션 패턴**: 추적 가능성, 컨텍스트 크기 제어, 신뢰성 및 엔터프라이즈 규모의 운영을 개선하기 위한 계층적 및 도메인 주도 에이전트 네트워크 설계.

이 문서는 보안, 관찰 가능성, 엔터프라이즈 시스템과의 원활한 통합을 보장하면서 확장 가능한 다중 에이전트 네트워크를 설계, 오케스트레이션, 관리해야 하는 아키텍처 및 개발자에게 유용합니다.
