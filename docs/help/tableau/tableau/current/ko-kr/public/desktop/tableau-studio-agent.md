---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e97836c02b32bdf8ae4655124d69dca69755fd4f6346e10744acd480332a192f
title: Tableau Studio용 Tableau Agent 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7607ec9ceb3bce313ac745a0ec889eebb0705cc496328bc187949b258ff35757
description: Tableau Agent는 Tableau Studio에 기본 제공되는 AI 기반 작성 도우미로, 자연스러운 대화를 통해 비주얼리제이션을 작성하고 구체화할 수 있습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Studio용 Tableau Agent 사용

Tableau Agent는 Tableau Studio에 기본 제공되는 AI 기반 작성 도우미로, 자연스러운 대화를 통해 비주얼리제이션을 작성하고 구체화할 수 있습니다.차트, 계산된 필드, 워크시트를 처음부터 수동으로 구성하는 대신 원하는 내용을 설명하기만 하면 Tableau Agent가 연결된 데이터 원본을 바탕으로 Tableau Studio에서 직접 변경 사항을 제안하고 작성하고 적용합니다.

## 일반 요구 사항

다음 요구 사항을 충족해야 합니다.

1. Tableau Desktop 버전 2026.3.1을 다운로드하여 설치하고 제품 키가 Tableau Studio용으로 프로비저닝되었는지 확인합니다.
2. Creator 이상의 사이트 사용 권한이 있는지 확인합니다.
3. 사이트에서 Tableau Agent를 설정합니다.
4. 적격 라이선스가 있는 Tableau 사이트에 로그인합니다.
    
    **Tableau Cloud**: Tableau Cloud+, Tableau+ 또는 Tableau Cloud 평가판 사이트가 필요합니다.자세한 내용은 [클라우드 사이트에서 Tableau용 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
    
    **Tableau Server**(버전 2026.3 이상): Tableau Server+가 필요합니다.OAuth 인증과 함께 사용자 지정 게이트웨이를 사용하는 경우 대시보드의 Tableau Agent를 사용할 수 없습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

**참고**: Tableau+, Tableau Cloud+ 또는 Tableau Server+가 없는 경우 Tableau Cloud 새 사이트 평가판을 사용하여 Tableau Studio를 살펴볼 수 있습니다.평가판을 사용하면 기존 사이트와 분리된 새 Tableau Cloud 사이트가 생성됩니다.시작하려면 [평가판에 등록](https://www.tableau.com/ko-kr/products/trial)해야 합니다.그런 다음 평가판 사이트에 사이트 관리자로 로그인하고 Tableau Agent를 설정합니다.자세한 내용은 [Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)을 참조하십시오.  
  
Tableau+, Tableau Cloud+ 또는 Tableau Server+ 사용자인 경우 평가판이 필요하지 않습니다.최신 버전의 Tableau Desktop을 다운로드하고 자격 증명으로 로그인하십시오.사이트 관리자는 모든 사용자에 대해 Tableau Agent 사이트 설정을 사용하도록 설정해야 합니다.

## Tableau Agent 설정

Tableau Agent를 처음 실행할 때 Anthropic EULA에 동의하고 프로젝트 파일을 저장할 프로젝트 디렉터리를 선택해야 합니다.

### Tableau Agent 호출

두 가지 방법으로 에이전트를 열 수 있습니다.

- 확장 프로그램 메뉴: 확장 프로그램 메뉴를 확장하고 Tableau Agent를 선택합니다.
- Tableau Agent 아이콘: Tableau Studio의 툴바 오른쪽에 있는 Agent 아이콘을 선택합니다.

### Anthropic EULA 동의

Tableau Studio에서 Tableau Agent를 사용하기 전에 메시지가 표시되면 Anthropic EULA에 동의해야 합니다.

1. Tableau Studio를 시작합니다.
2. Tableau Agent를 호출합니다.
3. 계속하려면 Anthropic EULA를 검토하고 동의합니다.
4. 조직이 정책을 중앙에서 관리하는 경우 추가 관리자 승인이 필요한지 확인합니다.

### Tableau Agent의 데이터 보안 방식

Tableau Agent는 연결된 Tableau 사이트가 Tableau Cloud에 있는지 아니면 Tableau Server에 있는지에 따라 데이터 및 상호 작용 내용을 보호합니다.

- **Tableau Cloud:** Tableau Agent는 Einstein 트러스트 레이어를 기반으로 합니다.에이전트와 상호 작용할 때 데이터와 대화는 LLM에 저장되지 않으며 고객 데이터는 전역 모델 학습에 사용되지 않습니다.
- **Tableau Server**: Tableau Agent는 조직에서 지정한 LLM 공급자에 직접 연결됩니다.이러한 요청은 Einstein 트러스트 레이어를 우회하므로 PII 보호, 데이터 보존 및 보안은 조직과 LLM 공급자 간의 엔터프라이즈 계약에 따라 엄격하게 관리됩니다.

사용자 지정 Salesforce 조직을 연결하지 않고 기본 Tableau Agent 설정을 사용하는 경우, 보안이 유지되는 공유 Salesforce 조직에 자동으로 연결됩니다.이 기본 구성에는 Einstein 트러스트 레이어와 생성형 AI가 사전 사용 설정되어 있으므로 별도의 설정 없이 즉각적인 데이터 보호가 보장됩니다.

구성된 Salesforce 조직에 연결된 경우 Einstein 트러스트 레이어는 프롬프트가 LLM에 전송되기 전에 패턴 기반 데이터 마스킹을 사용하여 PII(개인 식별 정보)를 보호합니다.

Einstein 트러스트 레이어는 Salesforce 플랫폼에 내장된 안전한 AI 아키텍처입니다.이는 생성형 AI 솔루션을 탐색하는 동안 회사를 안전하게 보호하는 데 사용되는 일련의 계약, 보안 기술, 데이터 및 개인 정보 보호 제어 기능입니다.

추가 보안 계층으로, Einstein 트러스트 레이어는 LLM이 처리 직후 프롬프트와 응답을 모두 삭제하도록 합니다.

자세히 알아보려면 [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm)를 참조하십시오.

## Tableau Agent를 사용한 데이터 시각화

기본 제공 차트 템플릿, Tableau 스킬, Tableau 작성 환경과 긴밀히 통합된 Tableau Agent는 원시 데이터에서 의미 있는 인사이트를 도출하는 과정을 가속화하도록 설계되었습니다.

Tableau Agent 창을 연 상태에서 자연어를 사용하여 비주얼리제이션을 만들거나 계산 문제를 해결하거나 스토리를 전달하는 최적의 방법을 구상할 수 있습니다.

막대, 라인, 폭포형 또는 박스 플롯과 같이 원하는 차트를 요청할 수 있습니다.에이전트는 일치하는 템플릿(채팅에 '일치하는 템플릿'이 표시됨)을 선택하고 데이터 원본 및 필드에 맞게 다시 바인딩합니다.템플릿은 에이전트만 사용할 수 있으므로 템플릿 갤러리를 살펴볼 수는 없습니다.Studio에서 Bookmarks 폴더의 책갈피(.tbm 파일)를 템플릿으로 사용할 수도 있습니다.

Tableau 스킬은 특정 종류의 작업을 위해 작성된 지침입니다.스킬 라이브러리에서 찾을 수 있습니다.에이전트는 적합한 경우 스킬을 사용하며, /skill-name으로 직접 호출할 수도 있습니다.

### 채팅 기록에 액세스

매번 새 세션을 처음부터 시작하지 않고 채팅 기록을 사용하여 이전 작업을 계속할 수 있습니다.

1. Agent 창 오른쪽 위에서 채팅 기록을 엽니다.
2. 주제별로 이전 채팅을 검색합니다.
3. 새로운 컨텍스트가 필요한 경우 새 채팅을 시작합니다.
4. 작업 중복을 방지하려면 적절한 경우 이전 출력과 자산을 재사용합니다.

Tableau Agent는 기본 설정 및 작업 관련 컨텍스트와 같은 세부 정보를 채팅 전체에서 기억할 수 있으며, 이러한 기억을 활용하여 응답을 맞춤화할 수 있습니다.Tableau Agent 창에서 기억된 내용을 보거나 관리할 방법은 없습니다.에이전트는 이를 내 Tableau 리포지토리의 폴더(My Tableau Repository/Tableau Agent/.memories)에 기록합니다.

### 에이전트 모드 사용

Tableau Studio는 작업 복잡성 및 속도에 따라 다양한 작업 방식을 지원합니다.

#### 플랜 모드

더 길고 추론이 많이 필요하거나 토큰을 많이 사용하는 작업에는 플랜 모드를 사용합니다.

- 다단계 분석 및 모호성이 높은 요청에 가장 적합합니다.
- 작업 전에 에이전트가 신중하게 추론하도록 합니다.
- 반복적인 계획 및 구체화가 예상되는 경우 유용합니다.

#### 자동 실행 모드

그 외의 경우 자동 실행 모드를 사용합니다.

- 일상적인 흐름에서는 에이전트가 중단을 최소화하여 실행합니다.
- 더 빠른 종단 간 실행을 원하는 경우에 적합합니다.
- 신뢰할 수 있는 프로젝트 설정 및 명확한 프롬프트와 함께 사용하는 것이 가장 좋습니다.

### 스킬 사용

Tableau Studio 스킬은 Tableau Studio에서 Tableau Agent의 전문 작업을 지원하기 위해 설계된 재사용 가능한 워크플로우 및 선별된 기능입니다.데이터 품질 감사, 손상된 계산 문제 해결, 통합 문서 검토, 중복 워크시트 정리 등과 같은 반복적이거나 복잡한 프로세스를 수동으로 완료하는 대신 일반 언어를 사용하여 원하는 목표를 설명할 수 있습니다.그러면 Tableau Agent가 작성 워크플로우 내에서 적절한 스킬을 자동으로 식별하고 적용합니다.

스킬에는 기본 제공 스킬과 사용자 지정 스킬의 두 가지 기본 범주가 있습니다.

#### 기본 제공 스킬

Tableau Studio에는 시작하는 데 도움이 되도록 Tableau에서 만든 여러 스킬이 설치되어 있습니다.기본 제공 스킬은 지속적으로 추가됩니다.

#### 사용자 지정 스킬

Tableau Agent의 기본 기능을 확장하려면 자체 스킬을 작성하거나 Tableau Exchange에서 특정 작업에 맞는 사전 구축된 스킬을 찾을 수 있습니다.

### 이전 메시지 편집

이전 메시지를 편집하여 채팅의 이전 시점으로 돌아가 다른 방향으로 진행할 수 있습니다.프롬프트 흐름이 잘못되었거나 대체 방향을 비교하려는 경우에 사용합니다.

메시지를 편집하면 대화만 변경됩니다.에이전트가 통합 문서에 적용한 변경 사항은 실행 취소되지 않으므로 에이전트가 생성한 시트, 계산 또는 서식은 모두 그대로 유지됩니다.통합 문서 변경 사항을 되돌리려면 Tableau에서 실행 취소를 사용하십시오.

1. Tableau Agent 창에서 변경하려는 메시지 위로 마우스오버합니다.
2. 편집 아이콘(연필 모양)을 선택합니다.
3. 메시지를 업데이트한 다음 보내기를 선택합니다.변경 사항을 삭제하려면 취소를 선택합니다.

**참고**: 채팅의 첫 번째 메시지는 편집할 수 없습니다.그 시점 이전으로 돌아가야 하는 경우 대신 새 채팅을 시작하십시오.