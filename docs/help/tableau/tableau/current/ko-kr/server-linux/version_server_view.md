---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d7c55b8c2e87a626e9dae3809fb1961be23401447c47021d0539c3b5cf74c70
title: 서버 버전 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/version_server_view.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c59b09409ee482eff2b23bcf698ac648415db15ecf9c6a4455fc50ba49b451c4
description: View the Tableau Server and TSM version numbers.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 버전 보기

실행 중인 Tableau Server의 버전이 중요한 이유는 버전에 따라 액세스할 수 있는 기능이 결정되기 때문입니다. 또한 버전은 업그레이드하는 경우에도 중요합니다. 경우에 따라서는 업그레이드의 원본 버전과 대상 버전에 따라 업그레이드 방법이 결정되기 때문입니다. 버전을 찾는 방법을 알면 버전을 쉽게 확인할 수 있습니다.

- Tableau Server에서 버전 보기 - 모든 서버 사용자는 서버 웹 UI의 도움말 메뉴에서 Tableau Server의 버전을 볼 수 있습니다.
- TSM(Tableau 서비스 관리자)에서 버전 보기 - TSM 관리자는 TSM CLI(명령줄)에서 TSM 및 Tableau Server의 버전을 볼 수 있습니다.

## Tableau Server 웹 UI에서 서버 버전 보기

- Tableau Server에 로그인한 상태에서 정보 아이콘(![정보 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/icon_info.png)) 및 Tableau Server 정보를 클릭합니다.
    
    ![검색 도움말, 서버 도움말, 지원 및 Tableau Server 정보에 대한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/help_menu.png)
    
    Tableau Server 정보 대화 상자에 Tableau Server 버전이 나열됩니다.
    
    ![Tableau Server 버전 2018.2.5(20182.18.1214.0751) 및 64비트 Linux가 있는 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/about_server_linux.png)

## TSM 명령줄에서 서버 버전 및 TSM 버전 보기

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm version`

TSM(Tableau 서비스 관리자) 및 Tableau Server의 버전이 출력에 표시됩니다.

예:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## 짧은 버전, 긴 버전 및 version\_code

버전 번호를 알아야 하는 대부분의 경우 “짧은” 버전을 알아야 합니다. 이 버전 번호는 Tableau Server 정보 대화 상자에 표시되며 주 버전, 부 버전 및 유지 관리 버전의 세 부분으로 구성됩니다. 짧은 버전의 형식은 `nnnn.n.n`입니다. 예: `2018.2.5`.

긴 버전에는 주 버전 번호 및 부 버전 번호와 기타 빌드 관련 정보가 포함되며 형식은 `nnnnn.nn.nnnn.nnnn`입니다. 예: 20182.18.1214.0751. 이 설명서에서 `<version_code>`에 대한 참조는 긴 버전을 나타냅니다. 이 설명서에서 `version_code` 또는 긴 버전을 참조하는 가장 일반적인 경우는 설치 위치나 스크립트 또는 bin 디렉터리 경로를 설명할 때입니다.

Tableau Server는 경로 이름에 긴 버전이 포함되는 하위 디렉터리가 있는 `/packages` 디렉터리에 설치됩니다. 즉, `/packages` 디렉터리 내의 위치로 이동할 때는 긴 버전을 포함해야 합니다. 예를 들어 `/scripts` 디렉터리는 `/opt/tableau/tableau_server/packages/scripts.<version_code>/`입니다.

예: `/opt/tableau/tableau server/packages/scripts.20182.18.1214.0751`

### 긴 버전 번호 찾기

또한 긴 버전은 Tableau Server 정보 대화 상자에서 괄호로 표시됩니다.

![버전이 하이라이트되어 있는 Tableau Server 버전 정보 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/about_server_linux-long.png)