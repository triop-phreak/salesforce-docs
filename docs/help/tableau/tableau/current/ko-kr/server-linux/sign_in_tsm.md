---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5ebc11751aca0b6f7dd1337d65dcc325c46edacda9d49719cf379c5588af30d
title: Tableau 서비스 관리자 웹 UI에 로그인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b60cabb3548612b8238ab863aac13074b124860e5ae53bfb732cc4dabe2f5991
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 서비스 관리자 웹 UI에 로그인

이 항목에서는 TSM(Tableau 서비스 관리자) 웹 UI에 로그인하는 방법에 대해 설명합니다. 사용자 인증, 서버 프로세스, 캐싱 및 기타 서버 관련 설정과 같은 Tableau Server 설정을 구성할 때 TSM 웹 페이지를 사용합니다. 명령줄 셸에서 TSM을 구성할 수도 있습니다. [tsm 명령줄 참조](https://help.tableau.com/current/server-linux/ko-kr/tsm.htm)를 참조하십시오.

> [!IMPORTANT]
> 
> **중요:** TSM 로그인은 Tableau Server 로그인과 _다릅니다._ TSM은 서버를 구성하는 데 사용되므로 TSM을 실행하는 컴퓨터에 대한 관리 권한이 있는 계정이 필요합니다. 엔터프라이즈의 구조에 따라 TSM 관리자는 Tableau Server 계정이 없는 사용자일 수 있습니다. Tableau Server 관리자는 사이트, 사용자, 제품 및 기타 콘텐츠 관련 작업을 만들고 편집하기 위한 관리 페이지에 액세스할 수 있습니다. Tableau Server에 Tableau Server 관리자로 로그인하는 것에 대한 자세한 내용은 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_server_admin.htm)을 참조하십시오.

Tableau Desktop을 실행하고 있으며 Tableau Server에 로그인하여 콘텐츠 및 데이터 원본을 게시하거나 액세스하려는 경우 [Desktop에서 Tableau Server에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.

## 요구 사항

- TSM에 로그인하는 데 사용하는 계정에는 Tableau Server가 설치된 로컬 컴퓨터를 변경할 수 있는 권한이 있어야 합니다.
    
    구체적으로, TSM에 로그인할 때 사용하는 계정은 초기화 중에 만들어진 TSM 권한 부여 그룹의 멤버여야 합니다. [TSM 권한 부여 그룹](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#TSM)의 기본 이름은 `tsmadmin`입니다.
    
    TSM 권한 부여 그룹의 사용자 계정을 보려면 Bash 셸에서 다음 명령을 실행합니다. 이 예에서는 기본 그룹 이름인 `tsmadmin`을 사용합니다.
    
    `grep tsmadmin /etc/group`
    
    사용자 계정이 그룹에 없는 경우 다음 명령을 실행하여 `tsmadmin` 그룹에 사용자를 추가합니다.
    
    `sudo usermod -G tsmadmin -a <username>`
    
    Linux 기반 Tableau Server는 핵심 인증 시나리오에서 PAM에 의존합니다. TSM 관리를 위한 PAM 통합에 대한 자세한 내용은 [TSM 인증](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Authenti)을 참조하십시오.
- Tableau Server의 분산 배포를 실행하는 경우 초기 노드를 실행하는 컴퓨터의 호스트 이름 또는 IP 주소를 입력합니다. 입력한 자격 증명에는 위에 지정된 대로 초기 노드를 실행하는 컴퓨터에 대한 관리 액세스 권한이 있어야 합니다.
- 서버 URL에 HTTPS 프로토콜을 지정합니다. Tableau Server는 설치 프로세스의 일부로 자체 서명 인증서를 설치합니다. 따라서 프로토콜을 `https`로 지정해야 합니다. TSM 연결의 자체 서명 인증서와 인증서 신뢰에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.
- URL에서 TSM 웹 UI의 포트(`8850`)를 지정합니다.
- 로컬 방화벽을 실행 중인 경우 8850 포트를 여십시오. [로컬 방화벽 구성](https://help.tableau.com/current/server-linux/ko-kr/config_firewall_linux.htm)을 참조하십시오.
- TSM을 실행하는 컴퓨터의 호스트 이름 또는 IP 주소를 지정해야 합니다. Tableau Server 앞에 부하 분산 또는 프록시 솔루션을 설정한 경우 부하 분산 장치 또는 프록시 주소를 지정하지 마십시오.
- 보안 모범 사례로, TSM 포트(기본값은 `8850`)를 인터넷에 노출하지 않는 것이 좋습니다.

## TSM 웹 UI 로그인

1. 브라우저를 열고 Tableau Server URL을 입력한 다음 전용 TSM 웹 UI 포트를 추가합니다.
    
    예를 들어 다음과 같은 URL을 입력할 수 있습니다.
    
    `https://localhost:8850/`(서버 컴퓨터에서 직접 작업하는 경우)
    
    `https://MarketingServer:8850/`(서버 이름을 아는 경우)
    
    `https://10.0.0.2:8850/`(서버 IP 주소를 아는 경우)
2. 로그인 페이지가 나타나면 관리자 사용자 이름 및 비밀번호를 입력합니다.
    
    **참고**: Tableau Server는 설치 프로세스 중에 자체 서명 인증서를 만들고 구성합니다. 이 인증서는 TSM 웹 UI에 대한 트래픽을 암호화하는 데 사용됩니다. 자체 서명 인증서이므로 브라우저에서 기본적으로 이 인증서를 신뢰하지 않습니다. 따라서 인증서를 연결하기 전에 인증서의 신뢰성에 대한 경고가 브라우저에 표시됩니다.
    
    ![Tableau 서비스 관리자의 로그인 페이지. 로컬 관리자 권한이 있는 계정 필요](/tableau/current/ko-kr/server-linux/ko-kr/Img/login-tsm-gui.png)