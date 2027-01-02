---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c79c959a93dd70576057f4acc6c9dfa6070e8f817d109994c6e39ef937a3821
title: Tableau Knowledge 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/ko-kr/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcfae473bfd00340518d49c4ba4fd7fb4b13e8f4c747b8f3b260908acab08465
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Knowledge 시작하기

Tableau Knowledge를 설정하고 시작하는 데 이 가이드를 사용하십시오.이 가이드에 설명된 절차는 초기 설정 단계를 안내하고 첫 번째 지식 그래프를 만드는 방법을 설명합니다.

**참고:** Tableau Knowledge는 현재 영어로만 제공됩니다.

## 라이선스 및 역할

Tableau Knowledge는 Tableau Cloud+ 및 Tableau+에서 사용할 수 있습니다.

Tableau Cloud 사이트 역할에 따라 수행할 수 있는 동작이 결정됩니다.

| 작업 | 필수 Tableau Cloud 사이트 역할 |
| --- | --- |
| 지식 그래프 만들기, 변경 또는 삭제 | Tableau Cloud 사이트 관리자 Creator, Tableau Cloud 사이트 관리자 Explorer 및 Tableau Cloud Creator |
| 사용자가 직접 또는 에이전트를 통해 지식 그래프 쿼리 | Tableau Cloud Explorer 또는 Tableau Cloud Viewer |

**참고:** 사용자가 지정된 자산에 대한 보기 권한이 없으면 해당 자산은 지식 그래프에 표시되지 않습니다.

## Tableau Knowledge 설정

Tableau Cloud에는 Tableau Knowledge 기능이 포함되어 있지만 사용하도록 설정할 때까지 숨겨져 있습니다.

Tableau Knowledge를 설정하려면:

1. Salesforce 조직이 없는 경우 지금 만듭니다.Salesforce 조직을 설정하는 방법에 대한 자세한 내용은 [Tableau Cloud 사이트에 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
2. Tableau Cloud에서 설정을 클릭합니다.
3. 기능별 AI 설정 섹션을 찾습니다.
4. Tableau Knowledge라고 표시된 행을 찾습니다.
5. 동작 열(…)에서 말줄임표를 클릭하고 Tableau Knowledge를 설정으로 전환합니다.
6. 설정 페이지 맨 위에서 설정을 저장합니다.
7. Tableau Knowledge 탭이 왼쪽 탐색 패널에 나타납니다.

## Tableau Knowledge 홈 페이지 열기

Tableau Knowledge 홈 페이지를 열려면 왼쪽 탐색 패널에서 Tableau Knowledge를 클릭합니다.표시되지 않는 경우 [Tableau Knowledge 설정](#turn-on)을 참조하십시오.Tableau Knowledge가 새 창에서 열립니다.Tableau Cloud로 돌아가려면 페이지 하단의 Tableau Cloud로 돌아가기 단추를 클릭합니다.

## Tableau Knowledge 홈 페이지 탐색

Tableau Knowledge 홈 페이지를 열면 그래프 상태에 대한 개요가 표시됩니다.메트릭은 _오직_ 선택한 지식 그래프에만 관련이 있습니다.아직 그래프를 만들지 않았거나 활성화하지 않은 경우 대시보드에 데이터가 표시되지 않습니다.

이 대시보드는 다음과 같이 여러 섹션으로 구성됩니다.

1. **지식 그래프 선택기** - 선택기에는 최대 5개의 지식 그래프가 표시됩니다.기본 지식 그래프가 첫 번째에 표시됩니다.그래프를 선택하면 페이지의 나머지 부분이 선택한 그래프에 맞게 변경됩니다.기본 지식 그래프는 하나만 설정할 수 있습니다.자세한 내용은 [기본 지식 그래프](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm#default-graph)를 참조하십시오.
    
    **참고:** 보기 권한이 있는 노드만 지식 그래프에 표시됩니다.
2. **메트릭** - 메트릭 섹션에는 다음 데이터 요소가 있습니다.
    
    - **컨텍스트 범위** - AI 에이전트가 엔터티를 해석하고 관련 질문에 답하는 데 필요한 최소한의 비즈니스 컨텍스트를 갖춘 엔티티의 비율입니다.
    - **노드 총계** - 그래프에 포함된 총 노드 수입니다.
    - **관계** - 그래프 내 모든 노드를 연결하는 총 에지 수입니다.
    - **문제** - 지식 그래프에 대해 제기된 문제 수입니다.Knowledge용 Tableau Agent가 제공하는 제안을 활용하거나 채팅 메뉴를 통해 이러한 문제를 해결하여 문제 수를 최대한 낮게 유지하십시오.자세한 내용은 [Knowledge용 Tableau Agent](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm#assistant)를 참조하십시오.
3. **상태 점수** - 지식 그래프의 상태를 나타내는 백분율입니다.이 숫자가 높을수록 좋습니다.시스템은 품질 성과표 섹션의 각 항목 완료율 평균을 계산하여 이 백분율을 산출합니다.
4. **품질 성과표** - 상태 점수의 상세 내역을 제공합니다.상태 점수는 다음 메트릭으로 구성됩니다.
    
    - **인증** - 게시된 데이터 원본은 검토 및 인증 과정을 거쳐야 하며, 이를 통해 신뢰성을 확보합니다.이 그래프는 인증된 원본의 비율을 나타냅니다.
    - **소유권** - 모든 엔터티 유형에는 소유자가 지정되어야 합니다.이 그래프는 소유자가 지정된 자산의 비율을 나타냅니다.
    - **설명** -엔터티에 설명이 있으면 에이전트가 해당 엔티티의 용도를 이해할 수 있습니다.이 그래프는 설명이 있는 노드의 비율을 나타냅니다.
    - **연결된 노드** - 분리된 노드는 에이전트에게 혼란을 줄 수 있지만, 연결된 노드는 에이전트가 노드 간의 관계를 이해하는 데 도움을 줍니다.이 그래프는 연결된 노드의 비율을 나타냅니다.
5. **권장 동작** - 지식 그래프 성능을 개선하기 위해 Knowledge용 Tableau Agent가 제시하는 AI 생성 권장 사항 목록입니다.단추를 클릭하면 주의가 필요한 문제를 확인할 수 있습니다.

## 첫 번째 지식 그래프 만들기

1. Tableau Knowledge 홈 페이지에서 그래프 관리를 클릭합니다.
2. 지식 그래프 페이지 상단에서 \+ 그래프 만들기를 클릭합니다.
3. 첫 번째 단계는 그래프에 포함할 통합 문서를 선택하는 것입니다.통합 문서를 포함하려면 통합 문서 탭을 클릭합니다.사용 가능한 통합 문서가 위젯에 표시됩니다.위젯에서 결과를 검색하거나 필터링할 수 있습니다.통합 문서를 선택하려면 확인란을 클릭합니다.
4. 그다음 단계는 그래프에 포함할 게시된 데이터 원본을 선택하는 것입니다.원본을 포함하려면 게시된 데이터 원본 탭을 클릭합니다.사용 가능한 게시된 데이터 원본이 위젯에 표시됩니다.위젯에서 결과를 검색하거나 필터링할 수 있습니다.원본을 선택하려면 확인란을 클릭합니다.
5. 선택을 마쳤으면 계속을 클릭합니다.
6. 그래프 이름 필드에서 그래프에 고유한 이름을 지정합니다.
7. 선택적으로, 설명을 추가합니다.
8. 페이지 하단에서 그래프 만들기를 클릭합니다.
9. 지식 그래프 페이지를 새로 고칩니다.새 지식 그래프가 나타납니다.준비가 완료될 때까지 기다립니다.준비가 완료되면 다음 단계인 [기본 지식 그래프로 설정](#set-as-default)을 진행합니다.

## 기본 지식 그래프로 설정

그래프가 하나만 있으므로 해당 그래프를 기본 지식 그래프로 설정합니다.자세한 내용은 [기본 지식 그래프](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm#default-graph)를 참조하십시오.

기본 지식 그래프를 설정하지 않으면 오류 메시지가 표시됩니다.오류를 제거하려면 지식 그래프를 기본값으로 설정합니다.

지식 그래프를 기본값으로 설정하려면:

1. Tableau Knowledge 홈 페이지에서 그래프 관리를 클릭합니다.
2. 페이지에 만든 지식 그래프가 타일 형식으로 표시됩니다.
3. 해당 타일에서 더 보기 메뉴(세로 점 3개)를 클릭합니다.
4. 기본값으로 설정을 선택합니다.
5. 그래프 관리 페이지에서 지식 그래프 타일에 기본값 아이콘이 표시되는지 확인합니다.

## 지식 그래프 탐색

그래프 및 탐색기 보기를 통해 지식 그래프를 탐색하고, 특정 노드를 검색하거나 그래프를 드릴다운하여 개별 노드를 살펴볼 수 있습니다.

**그래프 보기의 경우**

노드를 검색하려면:

검색 창에 노드 이름을 입력합니다.입력하는 동안 검색 결과가 나타납니다.결과 중 하나를 클릭하면 해당 노드로 바로 이동합니다.

확대하려면:

탐색 모음에서 + 아이콘을 클릭합니다.

축소하려면:

탐색 모음에서 - 아이콘을 클릭합니다.

드릴다운하려면:

노드를 두 번 클릭합니다.

**탐색기 보기의 경우**

그래프를 탐색하려면:

그래프는 각 노드가 축소된 세로 트리로 표시됩니다.드릴다운하려면 관련 노드를 확장하면 됩니다.

노드를 검색하려면:

검색 창에 노드 이름을 입력합니다.입력하는 동안 검색 결과가 나타납니다.결과 중 하나를 클릭하면 해당 노드로 바로 이동합니다.

## 전역 비즈니스 기본 설정 추가

전역 비즈니스 기본 설정은 전체 지식 그래프에 적용됩니다.전역 비즈니스 기본 설정을 추가하면 에이전트가 다음을 수행할 수 있습니다.

- 조직 전체에서 데이터가 사용되는 방식 이해
- 특정 용어의 의미를 명확히 정의
- 회사의 운영 원칙에 부합 및 해석 제공

단일 자연어 지침을 직접 작성하거나, 비즈니스 기본 설정이 포함된 파일을 업로드하여 비즈니스 기본 설정을 구성할 수 있습니다.파일의 각 기본 설정마다 Tableau Knowledge가 비즈니스 기본 설정을 생성합니다.

파일을 사용하는 경우 다음 지침을 따르십시오.

- 각 비즈니스 기본 설정을 빈 줄로 구분하고, 단락당 하나의 기본 설정만 포함합니다.
- 지원되는 형식(PDF, DOCX, TXT, MD 또는 CSV) 중 하나로 파일을 저장합니다.

전역 비즈니스 기본 설정을 추가하려면:

1. Tableau Knowledge에서 왼쪽 탐색 메뉴의 그래프 관리를 클릭합니다.
2. 추가 + 단추를 클릭합니다.
3. 비즈니스 기본 설정 추가를 선택합니다.
4. 진행 방식을 선택합니다.'기본 설정 추가'를 선택하여 단일 지침을 추가하거나, 파일 업로드를 선택하여 기본 설정 파일을 업로드할 수 있습니다.
5. '기본 설정 추가'를 선택한 경우 다음과 같이 필드를 입력합니다.
    
    1. 제목 - 쉽게 식별할 수 있도록 비즈니스 기본 설정에 제목을 지정할 수 있습니다.
    2. 범위 - 이 필드는 변경할 수 없습니다.모든 엔터티(전역)로 표시되어야 합니다.
    3. 기본 설정 - 에이전트를 위한 지침을 추가합니다.예를 들어 '수익을 물을 때는 항상 TOTAL\_AMOUNT 합계 사용'을 지정할 수 있습니다.
    
    기본 설정을 저장합니다.
6. 문서 업로드를 선택한 경우:
    
    1. 파일을 업로드 창으로 끌어다 놓거나 찾아보기 단추를 사용하여 파일을 찾습니다.
    2. 다음과 같이 필드를 입력합니다.
        
        1. 제목 - 쉽게 식별할 수 있도록 비즈니스 기본 설정에 제목을 지정할 수 있습니다.
        2. 범위 - 변경하지 마십시오. 모든 엔터티(전역)로 표시되어야 합니다.
    
    기본 설정을 저장합니다.

## 지식 그래프를 Tableau MCP(모델 컨텍스트 프로토콜)에 연결

지식 그래프를 Tableau MCP 서버에 연결하면 Tableau Agent 및 다른 에이전트가 지식 그래프를 쿼리할 수 있습니다.Tableau MCP 서버를 시작하려면 [시작하기](https://tableau.github.io/tableau-mcp/docs/getting-started) 가이드를 읽으십시오.

## 자세한 내용

홈 페이지에서 둘러보기 시작 단추를 클릭하면 모든 메뉴 요소를 안내하고 Tableau Knowledge 페이지에 대한 상황별 도움말을 제공하는 화면 둘러보기가 열립니다.

## 참고 항목

- [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)
- [Tableau Cloud 도움말](https://help.tableau.com/current/online/ko-kr/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce 도움말: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)