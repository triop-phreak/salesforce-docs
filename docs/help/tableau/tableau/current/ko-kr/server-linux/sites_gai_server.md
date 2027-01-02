---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45b4c3c3fb4a779633c98da9a1686c2028181ee99b85b73bc5c2e0959050b060
title: 사이트에 Tableau의 AI 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8538e3cb7c6ccafaec6916e46c1ce811c35f7b30304393ed780c4ec1cc0e933
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 사이트에 AI 설정

_Tableau Server 버전 2025.3 이상에서 지원됩니다._

**참고**: Tableau Server에서 Tableau Agent를 사용할 경우 코어 기반 환경에는 추가 용량이 필요하지 않습니다.

Tableau Cloud에 대해 Tableau Agent를 설정하는 방법에 대한 자세한 내용은 [Tableau Cloud 사이트에서 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.

Tableau Server 관리자는 사이트에 대해 생성형 AI 기능을 구성할 수 있습니다.Tableau의 AI를 사용하면 사용자가 웹 작성, Tableau Prep 및 대시보드(버전 2026.3 이상)에서 Tableau Agent와 상호 작용하여 데이터 분석을 단순화하고, 계산을 작성하며, 대시보드에 대해 학습하고, 데이터에 대한 인사이트를 얻고, 질문할 수 있습니다.

버전 2025.3부터 Tableau Server는 AI 모델에 직접 연결할 수 있으며, 버전 2026.3부터는 사용자 지정 게이트웨이(베타)를 통해 요청을 라우팅할 수도 있습니다.

Tableau Agent 사용에 대한 자세한 내용은 다음 리소스를 참조하십시오.

- [Tableau Agent로 뷰 작성 및 데이터 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/desktop_einstein.htm)
- [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)
- [대시보드의 Tableau Agent(베타)](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)

## 고려 사항

Tableau Server에서 Tableau의 AI는 사용자의 자체 LLM 공급자에 연결하여 사용하는 방식으로 작동합니다.Tableau Server에 대해 Tableau의 AI를 구성할 때 다음 사항을 고려하십시오.

### PII 및 데이터 보안

Tableau Cloud와 달리 Tableau Server에서 Tableau의 AI는 Tableau Server 배포에서 선택한 LLM 공급자로 직접 연결되거나 사용자 지정 게이트웨이(버전 2026.3 이상)를 통해 연결됩니다.요청은 Einstein 트러스트 레이어 및 관련 데이터 거버넌스 기능(기본 제공 PII 마스킹 포함)이 사용되지 않습니다.Tableau가 사용자 질문과 함께 필드별 값의 몇 가지 무작위 샘플을 LLM 공급자 계정으로 보냅니다.자세한 내용은 [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm)를 참조하십시오.

### 청구

Tableau Server에서 Tableau Agent에 연결할 때는 사용자의 LLM 공급자 인스턴스를 사용합니다.데이터는 이 전용 연결을 통해 전송되기 때문에 요청은 Einstein 트러스트 레이어를 거치지 않으며 관련 청구도 발생하지 않습니다.사용량에 따른 요금은 사용자의 관련 LLM 공급자 계약에 따라 직접 청구됩니다.

### 엔터프라이즈 규정 준수

Tableau Server 버전 2026.3부터 LLM 공급자에 직접 연결하는 대신 사용자 지정 게이트웨이(베타)를 구성할 수 있습니다.이를 통해 AI 트래픽을 선택한 모델로 라우팅하고 사용자 지정 로그 기록, 속도 제한 및 제로 트러스트 네트워크 정책과 같은 정책을 적용할 수 있습니다.

사용량 추적 및 감사를 지원하기 위해 Tableau는 모든 `/chat/completions` 및 `/embeddings` 요청에서 요청 사용자의 ID를 사용자 지정 HTTP 헤더로 게이트웨이에 전송합니다. 따라서 Tableau Server 로그에 의존하지 않고 게이트웨이가 수신한 정보만으로 사용량과 활성 사용자 수를 직접 측정할 수 있습니다.

**참고**: ID는 본문이 아니라 요청 헤더에 포함되어 전달됩니다.이 베타 버전에서 요청 본문은 사용자 필드가 포함되지 않은 사용자 지정 API 사양을 사용합니다.로그를 집계할 때는 페이로드가 아닌 헤더를 기준으로 해야 합니다.

베타 버전에서는 Tableau Agent로부터 오는 요청을 LLM 게이트웨이가 처리할 수 있도록, 베타 API 사양을 준수하는 중간 게이트웨이를 추가해야 합니다.자세한 내용은 [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta)를 참조하십시오.

Tableau에는 다음과 같은 사용자 ID 요청 헤더가 포함됩니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>요청 헤더</b></td><td><b>설명</b></td></tr><tr><td><code>Tableau-User</code></td><td>사용자의 표시 이름</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>사용자의 이메일</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Tableau 사이트 이름</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>호출되는 모델</td></tr></tbody></table>

**최선형 조회**: 추적하려면 조회가 성공해야 합니다.예를 들어 `Tableau-UserEmail`은 최선형 조회 방식으로 처리됩니다.서버 구성에 따라 해당 헤더가 생략되어 전달되지 않는 경우, 조회는 실패하지만 요청 자체는 성공적으로 처리됩니다.정확한 추적을 위해 `Tableau-User`와 같이 항상 존재하는 헤더를 사용하여 사용량/활성 사용자 통계를 작성해야 합니다.

## Tableau Server에서 AI를 사용하기 위한 필수 요건

Tableau Server에 Tableau Agent를 구성하고 설정하려면 다음이 필요합니다.

- Tableau Server 관리자 역할.Tableau의 AI 사이트 설정은 해당 사이트로 국한되며, 사용하도록 설정하면 해당 사이트에 액세스할 수 있는 모든 사용자가 AI 기능을 사용할 수 있습니다.
- 활성 LLM 공급자 계정 또는 사용자 지정 게이트웨이 끝점.인증 방법에 따라 API 키, 끝점 URL 또는 OAuth 자격 증명을 포함하는 활성 배포 환경이 필요합니다.
- API 키.API 키 인증 모드를 사용할 경우 Tableau Server를 OpenAI, Azure OpenAI LLM 공급자 또는 사용자 지정 게이트웨이에 연결하려면 이 정보가 필요합니다.표준 보안 모범 사례를 따르고 API 키를 정기적으로 교체하는 것이 좋습니다.
- Azure OpenAI를 사용하는 경우 Azure에 배포된 채팅/완성 모델 및 임베딩 모델.
- Tableau Agent가 사용자 요청을 이해하고 관련 출력을 반환하는 등의 작업을 완료하는 데 사용할 LLM 모델.버전 2026.3부터 OpenAI 직접 연결을 사용하는 경우 제안된 기본값을 그대로 사용할 수 있습니다.또한 사용자의 자체 모델을 선택할 수도 있습니다.Azure OpenAI 또는 사용자 지정 게이트웨이 연결을 사용하는 경우 사용할 모델을 직접 선택해야 합니다.
    
    Tableau에서는 최상의 결과를 위해 다음과 같은 모델을 권장합니다.
    
    - 사용자 요청 이해(소형/빠른 작업 모델): gpt-4o-mini 이상
    - 분석 작업 수행(복잡한 추론 또는 대규모 모델): gpt-4o 이상 또는 Claude Songnet 4.6 이상
    - 데이터 컨텍스트 처리(임베딩 모델): text-embedding-3-small 또는 LLM 공급자가 지원하는 유사한 소형 임베딩 모델.
- Tableau Server의 정방향 프록시를 사용하는 경우 LLM과 통신하도록 프록시를 구성해야 합니다.자세한 내용은 [정방향 프록시 구성](#configure_fwd_proxy)을 참조하십시오.

## 지원되는 연결

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>연결 유형</b></td><td><b>지원되는 호스트/공급자</b></td><td><b>지원되는 인증 모드</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI API</td><td>API 키</td></tr><tr><td><b>Azure OpenAI</b>(Tableau Server 버전 2026.2 이상)</td><td>Microsoft Azure OpenAI 서비스</td><td>API 키</td></tr><tr><td><b>사용자 지정 게이트웨이(베타)</b>(Tableau Server 버전 2026.3 이상)</td><td>모든 모델</td><td>인증 없음, API 키, OAuth</td></tr></tbody></table>

## 사용 가능한 기능

Tableau Server에서 다음 Tableau의 AI 기능을 사용할 수 있습니다.

- Tableau 웹 작성: 대화형 UI를 사용하여 비주얼리제이션을 작성하거나 작업 완료: 사용자가 Tableau Server 웹 작성 및 Tableau Desktop(버전 2025.3 이상)에서 Tableau Agent의 도움을 받아 데이터를 탐색하고 비주얼리제이션을 작성하고 계산을 만들고 인사이트를 발견할 수 있습니다.Tableau Agent에 대한 자세한 내용은 [Tableau Agent로 데이터 탐색](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm)을 참조하십시오.
- 대시보드의 Tableau Agent(베타): Tableau Server+가 필요합니다.OAuth 인증과 함께 사용자 지정 게이트웨이를 사용하는 경우에는 사용할 수 없습니다.이 기능을 설정하려면 베타 프로그램에 참여해야 합니다.대시보드 소비자 및 작성자는 대시보드 개요 또는 대시보드의 비주얼리제이션에 대한 인사이트를 빠르게 확인할 수 있습니다.또한 대시보드 Q&A를 사용하여 자신의 데이터에 대해 질문할 수도 있습니다.대시보드 작성자는 대시보드 수준에서 각 기능을 사용하도록 설정하거나 해제할 수 있습니다.특정 워크시트를 포함 또는 제외하거나 특정 유형의 인사이트에만 집중하도록 대시보드 인사이트를 구성할 수도 있습니다.자세한 내용은 [대시보드의 Tableau Agent(베타)](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.
    
    **참고**: 대시보드의 Tableau Agent를 사용하려면 Tableau Agent를 사용하려는 모든 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한 기능이 사용자에게 필요합니다.전체 데이터 쿼리 사용 권한이 있어야 Tableau Agent 작동에 필요한 기초 데이터에 액세스할 수 있습니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.
- Tableau Prep의 Tableau Agent: 데이터 정리 및 변환을 위한 단계 제안: 사용자가 Tableau Agent를 사용하여 데이터를 정리하고, 계산된 필드를 만들고, 흐름을 작성할 수 있습니다.이 기능은 Tableau Server의 Tableau Prep 웹 작성 및 Tableau Prep Builder(버전 2025.3 이상)에서 사용할 수 있습니다.Tableau Prep의 Tableau Agent에 대한 자세한 내용은 [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)을 참조하십시오.

## Tableau의 AI 구성

Tableau의 AI를 구성하는 단계와 입력해야 하는 정보는 선택한 LLM 공급자에 따라 다릅니다.사이트별로 다른 LLM 공급자를 구성할 수 있습니다.

### 1단계: LLM 공급자 또는 사용자 지정 게이트웨이에 연결

1. Tableau Server에 서버 관리자로 로그인합니다.
2. 생성형 AI 기능을 설정하려는 사이트에서 설정을 선택합니다.
3. Tableau의 AI에서 연결을 클릭합니다.
    
    ![LLM 공급자에 연결하기 위한 Tableau Server 사이트 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tab_gai_server_connect_264.png)
4. LLM에 연결 대화 상자의 LLM 공급자 드롭다운에서 공급자를 선택합니다.
    
    ![LLM 모델 공급자 옵션이 표시된 Tableau Server의 LLM에 연결 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tab_gai_server_connect_dropdown_264.png)
5. 선택에 따라 다음을 수행합니다.
    
    - OpenAI: API 키를 입력합니다.
    - Azure OpenAI: API 키 및 리소스 이름을 입력합니다.
        
        **참고**: Azure OpenAI 포털의 Azure OpenAI 끝점 URL에서 리소스 이름을 찾을 수 있습니다.예를 들어 URL이 'https://acme-jsmith.openai.azure.com/'인 경우 리소스 이름은 'acme-jsmith'입니다.문제 해결 도움말은 [Azure OpenAI 통합 문제 해결](#Troubleshoot)을 참조하십시오.
    - 사용자 지정 게이트웨이(베타): 고지 사항에 동의하여 베타 프로그램에 참여합니다.
        
        - 사용자 지정 게이트웨이 URL을 입력합니다(예: https://gateway.example.com/v1).
            
            **참고**: 사용자 지정 게이트웨이 URL에 올바른 버전을 사용해야 합니다.
        - 인증 모드를 선택합니다.
            
            - 인증 없음: 게이트웨이가 내부 네트워크 규칙(예: IP 허용 목록 또는 VPC/VPN 경계)을 통해 보호되는 경우 선택합니다.
            - API 키: 내부 API 게이트웨이에 필요한 토큰/키를 입력합니다.
            - OAuth: 필요한 OAuth 클라이언트 세부 정보를 제공합니다.
                
                - 클라이언트 ID 및 클라이언트 암호: ID 공급자가 생성한 응용 프로그램 자격 증명입니다.
                - 리디렉션 URL: Tableau Server에 필요한 콜백 끝점입니다.`/auth/add_oauth_token`으로 끝나는 유효한 URL을 입력하십시오(예: `https://<your-server-name>/auth/add_oauth_token`).HTTPS 대신 HTTP를 사용하는 경우 도메인 이름은 `localhost`여야 합니다.
                - OAuth 구성 파일: IDP용으로 구성된 사용자 지정 XML 구성 파일을 업로드합니다.자세한 내용은 Tableau 커넥터 SDK에서 [XML 요소](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements)를 참조하십시오.
6. 연결을 클릭합니다.

### 2단계: 모델 설정 구성

OpenAI를 사용하는 경우 권장 모델(기본적으로 선택됨)을 선택한 다음 적용을 클릭합니다.Tableau는 최적의 성능을 위해 이러한 모델을 권장합니다.Tableau가 권장 모델을 변경할 때마다 모델이 자동으로 업데이트됩니다.

Azure OpenAI 또는 사용자 지정 게이트웨이를 사용하는 경우 모델을 직접 선택해야 합니다.Azure OpenAI의 경우 선택한 모델을 먼저 배포하고 이름을 지정해야 합니다.배포된 모델에 사용하는 이름은 모델 필드에 입력할 이름과 동일합니다.그런 다음 해당 이름을 필드에 입력할 수 있습니다.

수동으로 선택한 모델은 사용자가 직접 유지 관리해야 하며, 모델이 더 이상 지원되지 않을 때 설정을 업데이트하지 않으면 사용자가 Tableau Agent에 액세스하지 못할 수 있습니다.

1. 모델 편집을 클릭합니다.
2. 모델 설정 대화 상자에서 LLM 호스트 또는 게이트웨이가 제공하는 특정 모델 ID를 선택하거나 입력합니다.
    
    - 사용자 요청 이해: 소형 모델 식별자를 선택하거나 입력합니다(예: gpt-4o-mini 이상).
    - 비주얼리제이션, 계산된 필드 만들기와 흐름 작성: 주 추론 모델 식별자를 선택하거나 입력합니다(예: gpt-4o 또는 clade Songnet 4.6).
    - 데이터 컨텍스트 처리: 임베딩 모델 식별자를 선택하거나 입력합니다(예: text-embedding-3-small).
        
        ![Tableau Server의 모델 설정 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tab_gai_server_models_264.png)
3. 적용을 클릭합니다.

### 3단계: 사용자가 사용할 수 있도록 AI 기능 설정

**참고**: 대시보드의 Tableau Agent를 사용하려면 Tableau Server 버전 2026.3 이상과 Tableau Server+가 필요하며, OAuth 인증과 함께 사용자 지정 게이트웨이를 사용하는 경우에는 사용할 수 없습니다.

1. 기능별 AI 설정에서 이 사이트의 사용자에게 제공하려는 각 기능(웹 작성의 Tableau Agent, Tableau Prep의 Tableau Agent, 대시보드의 Tableau Agent(베타))에 대해 설정을 클릭합니다.
2. 설정 페이지 상단에서 저장을 클릭합니다.
    
    ![Tableau Server를 위한 Tableau의 AI 사이트 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tab_gai_server_AI_site_setting_264.png)

## 최종 사용자 인증 환경(OAuth 게이트웨이)

OAuth를 사용하여 사용자 지정 게이트웨이를 구성한 경우, Tableau Agent에 액세스하는 최종 사용자에게는 LLM 게이트웨이에 로그인하고 Tableau Agent에 대한 액세스를 허용하라는 메시지가 표시됩니다.

1. 통합 문서 또는 작성 세션에서 Tableau Agent를 열고 질문을 입력하면 에이전트 패널에 LLM 게이트웨이에 로그인하라는 메시지가 표시됩니다.
2. 로그인을 클릭하면 별도의 브라우저 창에서 조직의 OAuth/ID 공급자 로그인 화면이 열립니다.
3. 인증이 완료되면 사용자가 Tableau로 리디렉션되고 Tableau Agent와 상호 작용할 수 있게 됩니다.

## 정방향 프록시 구성

Tableau Server가 정방향 프록시를 사용하여 인터넷에 연결하도록 구성된 경우 프록시 호스트 및 포트 설정을 사용하여 LLM에 접속하도록 Tableau Server를 구성할 수 있습니다.

변경 사항을 적용하려면 [tsm configuration set](https://help.tableau.com/current/server/ko-kr/cli_configuration_tsm.htm#TSMSet) 명령을 사용하십시오.

- HTTPS 프록시 호스트의 경우 다음 키-값 쌍을 사용합니다.
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    예를 들어 프록시 서버가 https://proxy.example.lan:8443에 있는 경우 다음 명령을 실행합니다.
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    그러면 Tableau Server가 다시 시작됩니다.프로덕션 환경을 구성할 때 이 점을 유의하십시오.
- HTTP 프록시 호스트의 경우 다음 키-값 쌍을 사용합니다.
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    이러한 키를 설정한 후 다음 실행
    
    `tsm pending-changes apply`
    
    그러면 Tableau Server가 다시 시작됩니다.프로덕션 환경을 구성할 때 이 점을 유의하십시오.

## Azure OpenAI 통합 문제 해결

Tableau Agent에 대해 Azure OpenAI를 구성하거나 연결할 때 오류가 발생하는 경우 다음 단계에 따라 네트워크 액세스를 테스트하고, 배포 이름을 확인하고, 일반적인 API 오류 코드를 해결하십시오.

### 네트워크 연결 및 API 액세스 확인

Tableau Server 호스트 컴퓨터의 터미널 또는 명령 프롬프트에서 curl 명령을 직접 실행하여 네트워크 보안 정책, 프록시 및 인증서가 Azure로의 아웃바운드 통신을 허용하는지 확인합니다.

#### 모델 검색 테스트

다음 curl 명령을 사용하여 Tableau Server가 Azure 리소스 끝점에 연결하고 모델 목록을 가져올 수 있는지 확인합니다.

**참고**: Azure OpenAI 포털의 Azure OpenAI 끝점 URL에서 리소스 이름을 찾을 수 있습니다.예를 들어 URL이 'https://acme-jsmith.openai.azure.com/'인 경우 리소스 이름은 'acme-jsmith'입니다.

**Windows**

Powershell 명령:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### 채팅 완성(추론) 테스트

다음 curl 명령을 사용하여 특정 배포에서 응답을 생성할 수 있는지 확인합니다.

**Windows**

Powershell 명령:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### 배포 이름과 기본 모델 이름 대조

일반적인 구성 실수는 Tableau 사이트 설정에 사용자 지정 Azure 배포 이름(예: tableau-gpt-4o) 대신 기본 모델 이름(예: gpt-4o)을 입력하는 경우에 발생합니다.

- **기본 모델 이름**: OpenAI에서 제공하는 기반 LLM 모델입니다(예: gpt-4o, text-embedding-3-large).
- **Azure 배포 이름**: Azure OpenAI Studio 또는 Azure AI Foundry에서 모델을 만들 때 할당된 사용자 지정 별칭입니다.

> [!IMPORTANT]
> 
> **중요**: 채팅 및 임베딩 모델 모두 Tableau 사이트 설정에 항상 정확한 배포 이름을 입력하십시오.배포에 할당된 모델 버전을 Tableau Server에서 지원해야 합니다.

### 일반적인 오류 코드 및 해결 방법

일반적인 오류에 대한 해결 방법을 확인하십시오.

- **HTTP 500 / UNKNOWN\_ERROR**: 모델을 가져오지 못함
    
    - **예상 원인**: 네트워크 액세스 문제, 잘못 구성된 끝점 또는 호스트 컴퓨터의 인증서 차단 문제입니다.
    - **조치**: Tableau Server 호스트에서 [모델 검색 테스트](#Test_model_discovery) 섹션에 설명된 curl 명령을 실행합니다.프록시/방화벽 설정을 확인하고 tsm 출력 및 서버 백엔드 로그를 검사합니다.
        
        **추가 리소스**:
        
        - [tsm security](https://help.tableau.com/current/server/ko-kr/cli_security_tsm.htm)
        - [Tableau Server 콘텐츠 탐색 서비스](https://help.tableau.com/current/server/ko-kr/server_process_content-exploration.htm)
- **HTTP 404**: 배포를 찾을 수 없음
    
    - **예상 원인**: 설정에 제공된 배포 이름이 Azure 리소스에 존재하지 않습니다.
    - **조치**: 기본 모델 이름(예: gpt-4o)이 아니라 사용자 지정 Azure 배포 이름(예: tableau-gpt-4o)을 사용하고 있는지 확인합니다.
- **HTTP 401 / 403**: 권한 없음 / 금지됨
    
    - **예상 원인**: API 키가 유효하지 않거나 Azure RBAC 역할 사용 권한이 없습니다.
    - **조치**: Tableau Server 사이트 설정에서 API 키를 확인합니다.키 또는 관리 ID에 Azure OpenAI 리소스에 대한 활성 사용 권한이 있는지 확인합니다.