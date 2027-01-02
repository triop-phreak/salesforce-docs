---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5b1452285b96888c3ed88222fad1e4eb0357d1d78f68ec05d7a17d1eddc46b1
title: Tableau Studio 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7221232232cc6f93573509cfac86e04a12ef2cb42725a4e8facfe5649a2f030a
description: Tableau Studio는 익숙한 Tableau Desktop 환경에 Tableau Agent의 강력한 기능을 제공합니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Studio 시작하기

Tableau Studio는 익숙한 Tableau Desktop 환경에 Tableau Agent의 강력한 기능을 제공합니다.원활한 작성 환경을 경험할 수 있도록 설계된 이 가이드에서는 새롭게 디자인된 시작 페이지 탐색, 데이터 원본에 원활하게 연결, Tableau Agent를 통한 AI 지원 활용 등 플랫폼 전반의 주요 기능을 소개합니다.또한 캔버스 모드를 사용하여 시각적 작업 영역을 최적화하고 사용자 지정 작업 영역 확장 프로그램 및 패키지로 기능을 확장하는 방법도 설명합니다.

## 일반 요구 사항

다음 요구 사항을 충족해야 합니다.

1. Tableau Desktop 버전 2026.3.1을 다운로드하여 설치하고 제품 키가 Tableau Studio용으로 프로비저닝되었는지 확인합니다.
2. Creator 이상의 사이트 사용 권한이 있는지 확인합니다.
3. 사이트에서 Tableau Agent를 설정합니다.
4. 적격 라이선스가 있는 Tableau 사이트에 로그인합니다.
    
    - **Tableau Cloud**: Tableau Cloud+, Tableau+ 또는 Tableau Cloud 새 사이트 평가판이 필요합니다.자세한 내용은 [클라우드 사이트에서 Tableau용 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
    - **Tableau Server**(버전 2026.3 이상): Tableau Server+가 필요합니다.OAuth 인증과 함께 사용자 지정 게이트웨이를 사용하는 경우 대시보드의 Tableau Agent를 사용할 수 없습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

**참고**: Tableau+, Tableau Cloud+ 또는 Tableau Server+가 없는 경우 Tableau Cloud 새 사이트 평가판을 사용하여 Tableau Studio를 살펴볼 수 있습니다.평가판을 사용하면 기존 사이트와 분리된 새 Tableau Cloud 사이트가 생성됩니다.시작하려면 [평가판에 등록](https://www.tableau.com/ko-kr/products/trial)해야 합니다.그런 다음 평가판 사이트에 사이트 관리자로 로그인하고 Tableau Agent를 설정합니다.자세한 내용은 [Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)을 참조하십시오.  
Tableau+, Tableau Cloud+ 또는 Tableau Server+ 사용자인 경우 평가판이 필요하지 않습니다.최신 버전의 Tableau Desktop을 다운로드하고 자격 증명으로 로그인하십시오.사이트 관리자는 모든 사용자에 대해 Tableau Agent 사이트 설정을 사용하도록 설정해야 합니다.

## 시작 페이지

Tableau Studio를 열면 새 시작 페이지가 가장 먼저 표시됩니다.새롭게 시각적으로 업데이트된 디자인으로, 시작 과정을 간소화하고 Tableau Agent 필드를 중심으로 구성되어 있습니다.

시작 페이지는 우선적으로 Tableau의 채팅을 통해 작성 작업을 수행할 수 있도록 합니다.새로운 디자인은 기존 기능을 그대로 유지하면서 새로운 작성 환경을 제공하고 숙련된 사용자가 익숙한 전체 Tableau 인터페이스로 바로 이동할 수 있도록 돕기 위해 고안되었습니다.

여기에서 자연어를 사용하여 Tableau Agent를 통해 데이터로 작업할 수 있습니다.에이전트는 연결된 데이터 원본을 바탕으로 변경 사항을 제안하고, 작성하고, Tableau Studio에 직접 적용합니다.

### 데이터에 연결

Tableau Studio에서 연결을 선택하면 새 연결 메뉴가 새롭게 간소화된 디자인으로 표시되어 데이터에 더 쉽게 접근할 수 있습니다.파일 유형과 서버의 긴 목록 대신 게시된 데이터 원본, 파일, 커넥터 및 저장된 데이터 원본의 네 가지 명확한 옵션 중에서 선택할 수 있습니다.각 옵션에는 아이콘과 간단한 설명이 포함되어 있어 선택하기 전에 기능을 확인할 수 있습니다.

연결 메뉴는 새로운 환경의 나머지 부분과 동일한 목표를 반영합니다. 즉, 기능을 그대로 유지하면서 새롭게 시작할 수 있는 방식을 제공합니다.이전에 연결 패널에서 찾던 파일 유형과 데이터베이스를 계속 사용할 수 있습니다.이들은 이제 전체 원본 목록을 검색할 수 있는 파일 및 커넥터 메뉴를 통해 액세스할 수 있습니다.

여기에서 서버에 게시된 데이터에 연결하거나 컴퓨터의 파일을 열고, 서버 또는 클라우드 데이터베이스에 연결하거나, 저장된 데이터 원본에 다시 연결할 수 있습니다.연결이 완료되면 Tableau Agent가 데이터 원본으로 즉시 작업할 수 있습니다.

## Tableau Agent

Tableau Agent는 Tableau Studio에 기본 제공되는 AI 기반 작성 도우미로, 자연스러운 대화를 통해 비주얼리제이션을 작성하고 구체화할 수 있습니다.차트, 계산된 필드, 워크시트를 처음부터 수동으로 구성하는 대신 원하는 내용을 설명하기만 하면 Tableau Agent가 연결된 데이터 원본을 바탕으로 Tableau Studio에서 직접 변경 사항을 제안하고 작성하고 적용합니다.

### Studio 스킬 사용

Tableau Studio 스킬은 기본 작업 영역, 채팅 인터페이스 및 슬래시 명령을 포함한 핵심 작성 컨트롤을 유지하면서 Tableau Agent의 기능을 확장하는 선별된 기능 및 재사용 가능한 분석 워크플로우입니다.스킬은 수동으로 열거나 실행할 필요 없이 데이터 품질 감사, 계산 문제 해결 또는 통합 문서 검토와 같은 특수 작업에 대한 단계별 지침을 제공합니다.

Tableau 스킬은 일반 에이전트 비서와 유사하지만 다음과 같은 점에서 다릅니다.

- **실행 신뢰성:** 일반 에이전트 비서는 광범위한 모델 지식과 개방형 표현에 의존하지만, 설치된 스킬은 특정 작업에 맞춰 테스트를 거친 단계별 워크플로우를 따릅니다.
- **트리거 메커니즘**: 일반 프롬프트에는 상세한 설명이 필요한 반면, 스킬은 짧은 트리거 문구나 슬래시 명령을 통해 자동으로 활성화됩니다.
- **원본 범위**: 기본 제공 스킬은 Tableau Studio에 사전 설치되어 제공되지만, 사용자 지정 스킬은 전문 워크플로우에 맞게 만들거나 Tableau Exchange에서 다운로드할 수 있습니다.

스킬에 대한 자세한 내용은 [Tableau Studio 스킬 추가](https://help.tableau.com/current/pro/desktop/ko-kr/tableau-studio-agent-skills.htm)를 참조하십시오.

### 바이브 코딩 확장 프로그램

바이브 코딩을 사용하면 Tableau 확장 프로그램을 만드는 데 더 이상 개발자 전문 지식이 필요하지 않습니다.요구 사항을 일반 언어로 설명하기만 하면 확장 프로그램을 쉽게 구성할 수 있습니다.

Tableau Agent는 확장 프로그램의 스캐폴딩, 읽기, 패치, 유효성 검사 및 게시(개인 공간 포함)를 관리합니다.적절한 화면과 호스팅 모드를 자동으로 선택하며, 작성 기능은 비주얼리제이션, 대시보드 및 작업 영역 확장 프로그램을 지원합니다.

## 캔버스 모드

캔버스 모드는 주 툴바(실행 취소/다시 실행, 프레젠테이션, 포커스, 표현 방식 및 Tableau Agent 컨트롤), 데이터 원본 탭, 아래쪽 상태 표시줄을 포함한 핵심 작성 컨트롤을 유지하면서 시각적 작업 영역을 확장합니다.데이터 탭, 행 및 열 선반, 마크, 필터 및 페이지 카드는 숨겨집니다.

캔버스 모드는 프레젠테이션 모드와 유사하지만 다음과 같은 점에서 다릅니다.

- **상태 유지:** 프레젠테이션 모드 설정은 .twb 파일에 저장되고 다시 열 때 복원됩니다.캔버스 모드 상태는 저장되지 않으므로 통합 문서를 다시 열면 재설정됩니다.
- 주 툴바 표시 여부: 캔버스 모드에서는 주 툴바가 계속 표시되지만 프레젠테이션 모드에서는 숨겨집니다.

- **데이터 원본 탭 및 상태 표시줄:** 캔버스 모드에서는 둘 다 계속 액세스할 수 있지만 프레젠테이션 모드에서는 숨겨집니다.

## 작업 영역 확장 프로그램

작업 영역 확장 프로그램은 작업 영역 수준에서 실행되는 Tableau 확장 프로그램 유형이므로 단일 통합 문서에 연결되지 않습니다.이 확장 프로그램을 사용하면 Tableau Studio에 사용자 지정 사이드 패널 앱이 추가됩니다.작업 영역 확장 프로그램은 '내 Tableau 리포지토리' 디렉터리에 로컬로 로드됩니다.

1. 작업 영역 확장 프로그램을 추가하려면 확장 프로그램의 .trex 파일을 다운로드하여 Tableau 리포지토리에 저장하면 됩니다.
2. Tableau Studio에서 확장 프로그램을 선택한 다음 작업 영역 확장 프로그램 추가를 선택합니다.
3. 표시되는 대화 상자에서 Tableau 리포지토리로 이동하여 로드하려는 확장 프로그램을 선택합니다.

참고: 작업 영역 확장 프로그램은 .twbx에 패키징할 수 없습니다.가져온 패키지에 포함되어 있는 경우 패키지 가져오기를 사용하십시오.

작업 영역 확장 프로그램에 대한 자세한 내용은 [작업 영역 확장 프로그램 사용](https://help.tableau.com/current/pro/desktop/ko-kr/tableau-studio-workspace-extensions.htm)을 참조하십시오.

## 패키지

패키지를 사용하면 작업 영역, 비주얼리제이션 및 대시보드 확장 프로그램 등의 확장 프로그램과 함께 웹 콘텐츠를 .twbx 파일 내에 직접 번들로 묶어 쉽게 공유할 수 있습니다.

패키지를 사용자 지정하려면 Tableau Agent를 사용하여 편집하거나 원본 파일의 압축을 풀어 IDE 내에서 수정할 수 있습니다.

액세스 및 배포는 사용 권한을 통해 관리됩니다. 표준 통합 문서 사용 권한은 사용을 제어하고, 게시하려면 게시 권한이 필요하며, 사이트 관리자가 전체 가용성, 팝업 동작 및 다운로드 원본을 제어합니다.

관리자는 설정으로 이동한 후 패키지를 선택하여 사이트에서 패키지를 사용하도록 설정할 수 있습니다.

## 이 섹션의 다른 문서