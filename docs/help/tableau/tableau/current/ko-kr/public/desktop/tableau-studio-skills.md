---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac5889c4d8a7b8c11efce5f8c1da3b4c505521795dc685025bbf99a62adf2d7e
title: Tableau Studio 스킬 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac7ad4bc81b435919d9345e2799a893cebaa43884fb25603160ffbb8540d090a
description: Tableau Studio 스킬은 Tableau Agent가 Tableau Studio에서 전문 작업을 완료할 수 있도록 지원하는 선별된 기능 및 재사용 가능한 분석 워크플로우입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Studio 스킬 추가

Tableau Studio 스킬은 Tableau Agent가 Tableau Studio에서 전문 작업을 완료할 수 있도록 지원하는 선별된 기능 및 재사용 가능한 분석 워크플로우입니다.

각 스킬을 통해 Tableau Agent는 통합 문서 검토, 손상된 계산 문제 해결, 데이터 품질 감사, 중복 워크시트 정리 등 특정 작업을 더욱 효과적으로 수행할 수 있습니다.일반 언어로 원하는 목표를 설명하기만 하면 Tableau Agent가 작성 워크플로우 내에서 직접 적절한 스킬을 자동으로 감지하고 호출합니다.

Tableau Studio에는 몇 가지 기본 제공 스킬이 설치되어 있습니다.Tableau Exchange에서 더 많은 스킬을 찾아 설치하거나 자신만의 사용자 지정 스킬을 만들 수도 있습니다.

## 스킬 작동 방식

각 스킬에는 간단한 트리거 문구 목록이 있습니다.Tableau Agent에 이러한 문구 중 하나와 일치하는 내용을 요청하면 에이전트가 일치하는 스킬을 자동으로 선택합니다.스킬을 직접 열거나 실행할 필요가 없습니다.또한 각 스킬에는 직접 액세스를 위한 자체 슬래시 명령이 있습니다.

스킬이 없으면 에이전트는 일반 지식을 사용하여 요청에 응답합니다.적절한 스킬을 설치하면 에이전트는 해당 작업에 대해 검증된 단계별 워크플로우를 따르고, 작업을 확인한 다음 수행할 수 있었던 작업과 수행할 수 없었던 작업을 명확하게 알려 줍니다.

## 사용할 수 있는 스킬 종류

스킬은 작업에 적합한 스킬을 찾을 수 있도록 7개 범주로 그룹화되어 있습니다.

| 범주 | 지원 작업 |
| --- | --- |
| 분석 지원 | 광범위한 분석 작업: 인계받은 통합 문서 파악, 가정(what-if) 분석 구축, 발표자를 위한 단계별 설명 작성, 비기술 이해관계자에게 대시보드 설명을 제공합니다. |
| 작성 및 디자인 | 대시보드 계획 또는 평가: 레이아웃, 색상, 도구 설명, 주석, 비주얼리제이션 평가 및 휴대폰 레이아웃을 지원합니다. |
| 계산 | 계산된 필드 읽기, 쓰기, 리팩터링, 변환(예: SQL 또는 DAX에서 변환), 문서화, 설명, 디버깅 및 최적화를 지원합니다. |
| 콘텐츠 품질 | 기본 점검: 맞춤법, 현지화 준비 상태, 차트 유형 적합성, 서식 일관성, 캡션 및 도구 설명 재작성을 지원합니다. |
| 데이터 및 모델 | 데이터 원본, 조인, 관계, 스키마, 추출 및 지리적 역할을 제공합니다. |
| 게시 및 배포 | 통합 문서 전달 준비: 사전 점검, 게시 준비, 성능, 정리, 중복 시트 감지 등을 지원합니다. |
| 메타(Tableau 관리자 전용) | Studio 자체에 대한 스킬: 시작하기, Tableau 기본 사항 학습, 프롬프트 작성 팁, 사용자만의 스킬 생성 또는 평가를 지원합니다. |

## 스킬을 찾을 수 있는 위치

스킬은 기본 제공 스킬과 사용자 지정 스킬의 두 가지 주요 유형으로 나뉩니다.

### 기본 제공 스킬

Tableau Studio에는 시작하는 데 도움이 되도록 Tableau에서 만든 여러 스킬이 설치되어 있습니다.기본 제공 스킬은 지속적으로 추가됩니다.

1. 기본 제공 스킬 목록을 보려면 Tableau Agent로 이동합니다.
2. 채팅 상자에서 슬래시 명령을 선택하여 이미 기본 제공된 스킬과 해당 스킬이 수행하는 작업에 대한 간략한 설명을 확인합니다.
3. 특정 스킬을 찾으려면 스킬 목록을 스크롤하거나 검색 상자에 입력하여 찾습니다.

### 사용자 지정 스킬

Tableau Agent의 기본 기능을 확장하려면 자체 스킬을 작성하거나 Tableau Exchange에서 특정 작업에 맞는 사전 구축된 스킬을 찾을 수 있습니다.

Tableau Exchange에서 다음을 수행할 수 있습니다.

- 키워드로 검색
- 범주별로 찾아보기
- 태그로 필터링

모든 스킬이 설치되지 않은 이유는 무엇일까요?설치된 모든 스킬은 에이전트가 응답 방식을 결정할 때 서로 에이전트의 주의를 끌기 위해 경쟁합니다.필요한 스킬만 설치하면 에이전트가 집중할 수 있고 적절한 스킬이 실행될 가능성이 높아집니다.

### 스킬 액세스 및 사용 방법

#### 기본 제공 스킬 사용

Studio 에이전트로 수행하려는 작업을 설명하는 요청을 자연어로 입력합니다. 예를 들면 다음과 같습니다.

'처음입니다' 또는 '어디서 시작하나요?'라고 입력하면 Onboarding Concierge가 시작됩니다.'Tableau에 대해 알려 줘요' 또는 '마크 카드가 무엇인가요?'라고 입력하면 Studio Primer가 시작됩니다.'에이전트가 이 작업을 수행하지 않은 이유는 무엇인가요?' 또는 '…을 위해 어떤 스킬을 사용해야 하나요?'라고 질문하면 Prompt Coach가 시작됩니다.

#### Tableau Exchange에서 스킬 설치

1. Tableau Agent 채팅 상자의 오른쪽 상단 툴바에서 추가 동작으로 이동하여 스킬을 선택합니다.
2. \+ 스킬 추가를 선택합니다.
    
    스킬 교환 대화 상자가 새 창에서 열립니다.
    
    \[insert screenshot\]
3. 필요한 항목을 검색하거나 범주별로 탐색합니다.
4. 스킬을 선택하여 기능 및 예제 트리거 문구에 대해 자세히 알아봅니다.
5. 다운로드를 선택합니다.

스킬이 Tableau Agent 인스턴스에 다운로드되고, 바로 사용할 수 있도록 스킬 목록 하단에 표시됩니다.

#### 사용자 지정 스킬 만들기

1. Tableau Agent의 프롬프트에 '스킬 만들기'를 요청하거나 /skill-creator를 선택합니다.
2. Skill Creator가 제공하는 단계별 지침을 따릅니다.
3. 작업이 완료되면 Skill Grader 스킬(/skill-grader-studio)을 사용하여 검토하도록 Tableau Agent에 요청합니다.

### 스킬 실행

설치된 스킬을 시작하는 방법에는 두 가지가 있습니다.

- **원하는 작업을 설명합니다**.예를 들어 '이 데이터 원본의 데이터 품질을 확인해 줘요'와 같습니다.Tableau Agent는 요청과 일치하는 적합한 스킬을 찾습니다.
- **슬래시 명령을 사용합니다**.일부 스킬은 /datareview와 같은 슬래시 명령에도 응답합니다.\[TBD: confirm which Skills support slash commands and where users can see the list\]

## 적합한 스킬을 얻기 위한 팁

- 작업 내용을 구체적으로 명시: '게시하기 전에 이 통합 문서 검토'가 '이것 확인'보다 더 효과적입니다.
- 요청하기 전에 작업할 통합 문서를 열어 Tableau Agent가 읽을 수 있도록 합니다.
- 잘못된 스킬이 실행되거나 아무 스킬도 실행되지 않는 경우 Prompt Coach에 '이 요청을 어떻게 표현해야 하나요?'라고 묻습니다.Prompt Coach가 스킬의 정확한 트리거를 사용하는 붙여넣기용 문장을 제공합니다.
- 스킬은 작업의 일부를 수행할 수 없는 경우와 대신 수행한 작업을 알려 줍니다.각 응답 끝에 있는 요약을 읽으십시오.

### 참고 항목

Tableau Studio 개발자 가이드 \[TBD: link\]

Tableau Exchange의 스킬 \[TBD: link\]