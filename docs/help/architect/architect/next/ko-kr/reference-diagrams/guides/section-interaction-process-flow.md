---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ebb8f4d82ed54d61f7ea94c532dc12829bd120b718df59f3078e91efc6a28662
title: 상호 작용 프로세스 플로
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 2939679316234a6f1b898371fd773f81f4f8971d566abfc48b8df9876ba90d30
products:
  - 참조 다이어그램
  - Architect Site Content Repo
---
# 상호 작용 프로세스 플로

상호 작용 프로세스 플로 다이어그램은 시스템 구성 요소, 서비스, 사용자 간의 상호 작용, 데이터 플로, 프로세스 단계 순서를 보여줍니다. 해당 다이어그램을 통해 아키텍처 및 개발자는 시스템의 다양한 부분이 통신하는 방식, 아키텍처를 통해 이벤트가 전파되는 방식, 비동기 및 동기 프로세스가 오케스트레이션되는 방식을 이해할 수 있습니다. 시스템 동작을 이해하고 지체 지점을 식별하고 프로세스 플로를 최적화하기 위한 필수 문서를 제공합니다.

이 섹션에는 상호 작용 프로세스 플로와 관련된 6개의 참조 다이어그램이 포함되어 있습니다.

| 다이어그램 이름                                                                                                                        | 설명                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [플랫폼 이벤트를 통한 비동기 처리](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/asynchronous-processing-via-platform-events) | 플랫폼 이벤트에서 비동기 처리가 작동하는 방식을 보여줍니다. 버스에 게시된 이벤트는 구독자에 의해 처리됩니다.                              |
| [클레임 체크(Claim Check)](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/claim-check)                                                                 | 레코드가 수정될 때 게시되는 이벤트가 표시됩니다. 이벤트의 메시지 본문이 데이터베이스에 저장되며, 메시지 버스를 통해 참조만 전달됩니다. |
| [고객 개인화 플로우](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/customer-personalization-flow)                             | 고객 상호 작용에서 개인 설정 엔진을 통해 전달 시스템에 이르는 정보의 전체 플로와 관련된 시간 기반 상호 작용을 표시합니다.             |
| [HTTP를 통한 외부 연동](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/external-integrations-via-http)                           | HTTP 프로토콜을 사용하는 외부 연동을 보여주는 양식 작성 결정 가이드의 예제 솔루션 아키텍처 다이어그램입니다.                                   |
| [호스피탈리티 충성도 관리 프로세스](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/hospitality-loyalty-management-process)           | 호스피탈리티 충성도 관리 프로세스 내에서 시스템 간의 시간 기반 상호작용을 보여줍니다.                                                                                    |
| [대기열](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/queuing)                                                                         | 이벤트가 게시되고 대기열에 기록되며, 구독자가 순서대로 이벤트를 처리하는 대기열 패턴의 예시를 보여줍니다.                       |
