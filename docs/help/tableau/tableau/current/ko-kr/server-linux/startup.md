---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03950dcdca50601c539717bb4e836eb6da1afa11dacbaa2395a8397adda6847c
title: 관리자 계정 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dae972bbf94e438dc854f7a55c296d70ff1889ae90e628a0cdb6c2551d575d58
description: Add the initial administrator account to activate Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 관리자 계정 추가

Tableau Server 활성화의 최종 단계는 초기 관리자 계정을 추가하는 것입니다. 관리자는 사용자, 그룹 및 프로젝트 관리 기능을 비롯한 서버에 대한 모든 액세스 권한을 가집니다.

초기 관리자 사용자를 만들 때 서버가 실행되고 있어야 합니다.

Tableau Server ID 저장소가 LDAP 또는 Active Directory를 사용하도록 구성된 경우 지정한 초기 관리자 사용자는 디렉터리에 계정이 있어야 합니다. 초기 관리자 사용자는 일반적으로 `tsm`을 실행하는 데 사용되는 Tableau Server 컴퓨터의 사용자 계정과 다릅니다.

하지만 이러한 계정은 Tableau Server ID 저장소를 LDAP 또는 Active Directory를 사용하도록 구성하고 초기 관리자 사용자가 Tableau Server 컴퓨터에서 `tsmadmin` 그룹의 멤버인 경우 같을 수 있습니다.

## 필수 요건

이 항목의 절차를 계속 진행하기 전에 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)에 설명된 다음 필수 요건을 완료하십시오.

- [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)
- [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm)
- [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)

Tableau Server의 초기화가 완료되면 설치 프로그램에 Tableau Server 관리자를 생성하는 페이지가 표시됩니다.

- 설치 중에 로컬 ID 저장소를 구성한 경우 사용할 이름 및 암호를 지정합니다.
- 설치 중에 LDAP 또는 Active Directory ID 저장소를 구성한 경우 디렉터리의 멤버인 사용자 계정을 지정해야 합니다.
- 사용자 이름 접미사가 Tableau Server의 주 도메인과 일치하지 않으면 `username` 값에 at 기호(@)를 포함할 수 없습니다. 예를 들어 Tableau Server가 도메인 "myco.com"에 연결하는 경우 사용자 이름 "user@example.com@myco.com"을 사용할 수 없습니다.

원격으로 설치하는 경우 Tableau Server가 설치되는 물리적 컴퓨터에서 TSM에 로그인해야 합니다. 또는 컴퓨터에 원격으로 액세스하고 셸에서 tabcmd [initialuser](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#initialu) 명령을 실행할 수 있습니다.

Tableau Server에 대한 초기 관리 계정을 만들어야 합니다.

- 설치 중에 로컬 ID 저장소를 구성한 경우 사용할 이름 및 암호를 지정합니다.
- 설치 중에 LDAP 또는 Active Directory ID 저장소를 구성한 경우 디렉터리의 멤버인 사용자 계정을 지정해야 합니다.
- 사용자 이름 접미사가 Tableau Server의 주 도메인과 일치하지 않으면 `username` 값에 at 기호(@)를 포함할 수 없습니다. 예를 들어 Tableau Server가 도메인 "myco.com"에 연결하는 경우 사용자 이름 "user@example.com@myco.com"을 사용할 수 없습니다.

초기 사용자를 만들려면 다음 `tabcmd` 명령을 실행합니다.

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

예를 들면 다음과 같습니다.

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

HTTP 프로토콜을 80 이외의 포트에서 실행하는 경우 호스트 이름 다음에 포트를 지정합니다(예: `--server http://localhost:8080`).

명령을 실행하면 셸에 관리 암호를 입력하라는 메시지가 표시됩니다.

## 다음 단계

Tableau Server 관리자 계정을 생성한 후 [설치 후 작업](https://help.tableau.com/current/server-linux/ko-kr/config_post_install.htm)의 구성 항목에 따라 배포를 계속 진행하십시오.

**중요:** 기본 제공 관리 뷰를 사용하려면 PostgreSQL 드라이버를 설치해야 합니다. 모든 지원되는 커넥터에 대한 드라이버 링크 및 설치 지침은 [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers)에서 찾을 수 있습니다.