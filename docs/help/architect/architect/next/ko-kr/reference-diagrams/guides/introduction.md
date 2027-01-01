---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 36c7e15405e64dd1d2d6952ed60612b3300e27691273956ca959fd1b3f416e62
title: Salesforce 다이어그램 구축 방법
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 57d8bbafdb7310a9d9ddab147845bbffc42760363a7078b4038a0a709f4a8a52
products:
  - 참조 다이어그램
  - Architect Site Content Repo
updated_at: 2024-09-15T00:00:00Z
---
## 소개

다이어그램은 필수 도구이며 아키텍처 작업의 핵심 부분입니다. 이를 통해 다양한 유형의 이해당사자에게 다양한 아이디어를 전달할 수 있습니다.

다이어그램은 구현 및 제품의 현실에 대한 신뢰할 수 있는 단일 소스로 제공되므로 배달 팀이 일관성을 유지할 수 있도록 지원합니다. 또한 다이어그램은 비즈니스 이해당사자가 올바른 구매 및 기술 결정을 내릴 수 있도록 하는 중요한 방법입니다.

**다이어그램은 항상 다음을 준수해야 합니다.**

- 왼쪽에서 오른쪽, 그리고 맨 위에서 아래로 가능한 한 가깝게 읽으세요.
- 가독성을 위해 적절한 정보 범위를 사용하여 간결하게 메시지를 전달하세요.
- 다이어그램의 내용, 범위 및 목적을 설명하는 명확한 설명과 함께 카드 및 머리글을 비롯한 [Salesforce 다이어그램 표준 구성 요소](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/kit-of-parts) 활용

## 다이어그램 범위

다이어그램의 범위는 특정 주제에 대해 전달할 중요 정보로만 제한해야 합니다. 커뮤니케이션하려는 메시지를 수집하기 위해 필요하지 않은 항목은 제외해야 합니다. 다이어그램 콘텐츠의 초점을 더욱 명확하게 커뮤니케이션하고 좁히기 위해 다양한 개념을 포착하기 위해 다중 다이어그램을 만들 수 있거나 만들어야 합니다.

- 대상에게 전달할 중요한 정보/메시지를 정의하세요.
- 메시지를 명확하게 전달하기 위해 논리적 범위를 분류하세요.
- 템플릿으로 사용할 가장 적절한 다이어그램 유형 식별

## 다이어그램 유형

Salesforce 다이어그램은 템플릿을 쉽게 활용하고 다이어그램 규칙을 이해할 수 있도록 가장 유용하거나 인기 있는 다이어그램 유형을 정의했습니다. 현재 리소스는 다음과 같이 분류됩니다:

### 기능 맵

- 솔루션에 포함된 속성 조합과 관련된 주요 기능을 파악하세요.
- 기능, 비즈니스 동인, 가치에 집중

✨ [참조 아키텍처 갤러리에서 기능 맵을 찾으세요](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-capability-map)

### 시스템 영역

- 해당 구현과 관련된 제품 및/또는 기술 시스템 수집
- 속성, 특정 속성 측면, 속성 전반의 연결에 집중하세요.

✨ [참조 아키텍처 갤러리에서 시스템 조경 예제 및 템플릿 찾기](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-system-landscape)

### 솔루션 아키텍처

- 통합, 동작 및/또는 기능이 있는 제품 또는 기술을 포함하세요.
- 속성 전반의 세부 연결 및/또는 커뮤니케이션 측면에 집중하세요.

✨ [참조 아키텍처 갤러리에서 솔루션 아키텍처 예제 및 템플릿 찾기](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-solution-architecture)

### 로드맵

- 조직이 시간에 따른 기능, 구성 요소, 기능, 시스템의 전략적 구현을 계획하고 시각화할 수 있도록 지원
- 구현 순서, 종속성, 우선순위를 명확하게 확인하세요.

✨ [참조 아키텍처 갤러리에서 로드맵 예제 및 템플릿 찾기](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-roadmap)

### 상호 작용/프로세스/플로

- 프로세스 지원에 필요한 시간 기반 단계, 데이터 흐름 또는 상호 작용을 파악하세요.
- 순차적 번호 매김을 통해 측면 및 속성의 순서를 명확하게 표현하세요.

✨ [참조 아키텍처 갤러리](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/section-interaction-process-flow)에서 상호 작용, 프로세스 및 플로 다이어그램의 예 및 템플릿 찾기

### 데이터 모델/ERD

- 메타데이터 구현을 위한 엔티티(개체), 관계 및 개념 수집

✨ [데이터 모델 갤러리에서 데이터 모델 예제 및 템플릿 찾기](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)

[참조 아키텍처 갤러리](https://staging.architect.salesforce.com/diagrams) 또는 전용 [데이터 모델 갤러리](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)에서 다이어그램 유형의 예를 참조하십시오. 템플릿을 활용하여 사용 사례에 맞는 다이어그램을 빠르고 쉽게 만드세요.

## 다이어그램을 만드는 단계:

- 전달해야 하는 메시지의 **범위**을 정의합니다.

  - _대상인에 대해 생각하고, 어떤 속성/관점을 표시해야 하는지, 메시지를 캡처하는 데 필요한 정보, 무엇을 제외할 수 있는지 생각해 보십시오._

- 명확한 **제목**을 가진 **머리글**과 다이어그램의 목적, 범위 및 메시지를 포착하는 간결하고 신중하게 작성된 **설명**이 있는지 확인하십시오.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="도표의 목적, 범위 및 메시지를 포착하는 명확한 제목과 간결하고 세심한 설명이 있는 머리글이 있는지 확인하십시오."></img>

- **카드**를 사용하여 등록 정보를 캡처합니다(시스템, 개념, 엔티티 등).

- **카드 속성**에서 필요에 따라 속성 세부 사항 또는 주요 측면 / 기능 캡처

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="카드 속성"></img>

- 카드 속성 간의 **커넥터**를 사용하여 필요에 따라 관계를 표시하세요.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="커넥터"></img>

- 유용하고 사용 가능하며/또는 적절한 경우 **카드 아이콘**을 포함합니다.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="카드 아이콘"></img>

- **바닥글** 및 **바닥글 아이콘**을 사용하여 다른 주요 속성 측면을 캡처하세요.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="바닥글 아이콘"></img>

**경고:** 현재 Lucidchart의 제한으로 인해 템플릿에서 생성된 다이어그램의 바닥글 아이콘이 카드에서 도킹 해제됩니다. 바닥글의 가운데로 아이콘을 끌어 다시 고정해야 합니다.

자세한 내용 및 모범 사례는 [표준 구성 요소 페이지](https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/kit-of-parts)를 참조하십시오.

**Salesforce 다이어그램에 대한 의견이나 질문이 있으신가요?** [여기](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link)에서 여러분의 의견을 알려주세요.
