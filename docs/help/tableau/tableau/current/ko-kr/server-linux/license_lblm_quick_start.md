---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0152feb1471a6f4259cf460fdd45c143c4c5d3e3996f878278b3063b25910803
title: "빠른 시작: Tableau Server에서 로그인 기반 라이선스 관리 사용"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3726bf64d0eeb0552ed34f4d26499f9f236a18d9ee8d3f5411ebadf357f81d4
description: Quick start for using login-based license management with Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 빠른 시작: Tableau Server에서 로그인 기반 라이선스 관리 사용

다음 단계를 사용하여 로그인 기반 라이선스 관리를 빠르게 가동 및 실행할 수 있습니다.

### 1단계: Tableau Server 설치

로그인 기반 라이선스 관리를 사용하여 Tableau를 활성화하려면 Tableau Server 버전 2021.1 이상을 설치하고 로그인 기반 라이선스 관리에 대해 사용하도록 설정한 제품 키를 사용하여 활성화해야 합니다.로그인 기반 라이선스 관리를 사용하여 Tableau Creator 사용자가 Tableau Desktop 또는 Tableau Prep Builder를 로그인하고 활성화할 수 있습니다.

**참고:** Tableau 고객 포털에서 로그인 기반 라이선스 관리에 대해 Tableau Server 제품 키를 사용할 수 없는 경우 Tableau 계정 담당자에게 문의하십시오.

다음 항목에서는 Tableau Server를 설치하고 로그인 기반 라이선스 관리를 사용하여 Tableau Desktop 및 Tableau Prep Builder를 활성화하는 방법에 대한 추가 정보를 제공합니다.

- [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)
- [Linux에서 Tableau Server 시작](https://help.tableau.com/current/server-linux/ko-kr/get_started_server.htm)

로그인 기반 라이선스 관리 구성 설정을 변경하거나 Tableau Server에서 로그인 기반 라이선스 관리를 사용하지 않도록 설정하려면 [로그인 기반 라이선스 관리 설정 변경](https://help.tableau.com/current/server-linux/ko-kr/license_lblm.htm#Step_2)을 참조하십시오.

### 2단계: 권한이 있는 사용자를 Tableau Server에 추가

Tableau Server를 활성화한 후 [권한이 있는 사용자를 추가](https://help.tableau.com/current/server-linux/ko-kr/users_add.htm)할 수 있습니다.사용자를 추가할 때 해당 사용자의 사이트 역할(예: Creator, Explorer 또는 사이트 관리자)을 선택해야 합니다.Tableau Desktop 또는 Tableau Prep Builder를 활성화하는 사용자를 Creator 사이트 역할(Creator 또는 사이트 관리자 Creator)에 할당해야 합니다.사이트 역할에 대한 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.

### 3단계: Tableau Desktop 또는 Tableau Prep Builder 활성화

Creator 사용자는 로그인 기반 라이선스 관리를 사용하여 활성화하기 전에 컴퓨터에 Tableau Desktop 및/또는 Tableau Prep Builder를 다운로드하여 설치해야 합니다.자세한 내용은 [사용자 인터페이스에서 Tableau Desktop 또는 Tableau Prep Builder 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm)를 참조하십시오.

1. Tableau Desktop 또는 Tableau Prep Builder를 시작합니다.
    
    Tableau Desktop 또는 Tableau Prep Builder를 처음 시작하는 경우 Tableau Prep Builder용 14일 무료 평가판을 시작하거나 Tableau Desktop Free Edition을 다운로드하거나 Tableau를 활성화하는 옵션이 있습니다.
2. Tableau 활성화를 클릭합니다.
3. Tableau 활성화 화면에서 서버에 로그인하여 활성화를 클릭하고 로그인 기반 라이선스 관리를 사용하여 Tableau에 로그인하고 활성화합니다.
4. 메시지가 표시되면 자격 증명을 사용하여 로그인할 Tableau Server의 URL을 지정합니다.
5. Tableau Server에 의해 인증되면 Tableau Desktop 및/또는 Tableau Prep Builder가 활성화되어 사용할 준비가 됩니다.