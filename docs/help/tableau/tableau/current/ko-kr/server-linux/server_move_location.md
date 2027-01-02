---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8e7cf783fbfca74071a3dc26c9173ccc02e1b9e564630942f0f38afd94a9345
title: Tableau Server를 다른 드라이브로 이동
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00c6a0cd6f234a660db3fb13fc47a4abcf4838d3369b8ef0f6d36ed5c86778e6
description: Move Tableau Server to another drive on Windows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server를 다른 드라이브로 이동

Tableau Server를 다른 드라이브로 이동해야 하는 경우(예를 들어 새로운 정책에 따라 시스템 드라이브에 응용 프로그램 데이터를 저장할 수 없거나 원래 드라이브의 공간이 부족한 경우) 아래의 절차를 수행하여 이 작업을 완료할 수 있습니다. 다음 단계는 Tableau Server를 한 드라이버에서 동일한 컴퓨터의 다른 드라이브로 이동할 때의 예제 단계이며 사용자의 설치 및 구성이 정확하게 반영되지 않았을 수 있습니다. Tableau Server를 새 컴퓨터로 이동하는 것에 대한 지침은 [새 하드웨어로 마이그레이션](https://help.tableau.com/current/server-linux/ko-kr/upgrade_migrate.htm)을 참조하십시오.

## 시작하기 전에

시작하기 전에 다음을 확인하십시오.

- 기존 설치의 데이터 및 자산에 대한 최신 백업과 내보낸 설정이 있습니다. Tableau Server 설치를 새 드라이브에 복원하려면 이 백업이 필요합니다. 백업 만들기에 대한 자세한 내용은 [Tableau Server의 전체 백업 및 복원 수행](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm)을 참조하십시오.
    
    실행 중인 서버와 동일한 유형의 ID 저장소가 있는 백업에서만 복원할 수 있습니다. 예를 들어 로컬 인증을 사용하는 서버의 백업은 로컬 인증으로 초기화된 Tableau Server로 복원될 수 있지만 Active Directory 인증을 사용하는 서버의 백업은 로컬 인증으로 초기화된 서버로 복원할 수 없습니다.
- `tsmadmin` 그룹의 멤버인 계정을 사용하여 Tableau Server 컴퓨터에 액세스해야 합니다. 앞으로 작업하게 될 컴퓨터로, 이 컴퓨터에 `tsmadmin` 그룹 멤버인 계정으로 로그온해야 합니다.
- 이동하는 Tableau Server 버전에 대한 설치 프로그램의 복사본이 있습니다. Tableau Server를 새 드라이브에 설치할 때 필요합니다.
- 현재 설치에 사용되는 인증 방법을 알고 있습니다. 예를 들어 Tableau Server가 SSL, SAML 또는 Kerberos를 사용하도록 구성된 경우 관련 인증서 또는 keytab 파일을 따로 백업한 다음 Tableau Server를 다시 설치한 후 새 드라이브에 복사해야 합니다.
- 현재 설치의 초기 노드 설정 및 구성을 알며, 파악하고 있습니다.

Tableau Server를 다른 드라이브로 이동할 준비가 되었으며 데이터 및 모든 자산을 완벽하게 백업하여 다른 컴퓨터의 안전한 위치에 대항 파일을 저장한 경우:

1. `tsmadmin` 그룹의 멤버인 계정을 사용하여 초기 노드에서 터미널 세션을 엽니다.
2. `tableau-server-obliterate` 스크립트를 실행합니다.
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Tableau Server의 다중 노드(분산) 설치 환경인 경우 클러스터의 각 노드에서 tableau-server-obliterate 스크립트를 실행하십시오.
3. `tableau-server-obliterate` 스크립트를 실행한 컴퓨터를 다시 시작합니다.
4. 새 디렉터리에서 Tableau Server를 설치하고 초기화합니다. 자세한 내용은 [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)을 참조하십시오.
5. [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm).
6. (선택 사항). [로컬 방화벽 구성](https://help.tableau.com/current/server-linux/ko-kr/config_firewall_linux.htm).
7. (선택 사항). LDAP를 확인합니다.
8. Tableau Server를 초기화합니다. 자세한 내용은 [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)을 참조하십시오.
9. _.tsbak_ 백업 파일을 `basefilepath.backuprestore` 변수로 지정된 폴더 위치에 복사합니다. 기본적으로 `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`입니다.
    
    **참고:** 백업 파일의 위치를 변경할 수 있습니다. 자세한 내용은 [tsm 파일 경로](https://help.tableau.com/current/server-linux/ko-kr/cli_default_filepaths_tsm.htm)를 참조하십시오.
10. Tableau Server를 중지합니다.
    
    `tsm stop`
11. 앞서 저장한 Tableau Server 데이터 백업 및 자산을 복원합니다. 여기에는 데이터베이스 복원 및 수동으로 복원해야 하는 모든 자산이 포함됩니다.
    
    자세한 내용은 [핵심 Tableau Server 기능 복원](https://help.tableau.com/current/server-linux/ko-kr/backup_restore.htm#Restorin)을 참조하십시오.
12. Tableau Server를 시작합니다.
    
    tsm start

## Tableau Server 제품 키 활성화

동일한 Tableau Server 제품 키를 최대 세 번 활성화할 수 있습니다. 이를 통해 Tableau Server를 테스트(예: 샌드박스 또는 QA 환경에서 테스트)하고 Tableau를 프로덕션 환경에서도 사용할 수 있습니다. 활성화를 극대화하려면 동일한 컴퓨터에서 Tableau를 다시 설치하는 경우를 제외하고 한 컴퓨터에서 Tableau Server를 제거할 때 제품 키를 비활성화해야 합니다. 이렇게 하면 다른 컴퓨터에서 활성화를 사용할 수 있습니다. 예를 들어 Tableau Server를 한 컴퓨터 또는 VM에서 다른 컴퓨터 또는 VM으로 이동하는 경우 제품 키를 비활성화한 다음 원래 컴퓨터에서 Tableau를 제거해야 합니다. 새 컴퓨터에 Tableau를 설치할 때 충돌 없이 키를 활성화할 수 있습니다. 역할 기반 라이선스를 사용하는 경우 Creator 또는 Explorer 키를 활성화해야 합니다. 그렇지 않으면 Tableau에 대한 관리자 액세스 권한이 상실될 수 있습니다. Tableau Server를 동일한 컴퓨터에서 제거했다가 다시 설치하는 경우 키를 비활성화할 필요가 없습니다. 다시 설치하면 Tableau가 키를 자동으로 사용합니다. 예를 들어 컴퓨터의 한 드라이브에서 동일한 컴퓨터의 다른 드라이브로 Tableau를 이동하는 경우가 있습니다. 제품 키를 비활성화하는 방법에 대한 자세한 내용은 [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMDeactivate)를 참조하십시오.

obliterate 스크립트를 사용하여 Tableau Server를 제거할 때 "`-l`" 스위치를 사용하여 스크립트를 비활성화하고 Tableau 제품 키 정보를 삭제하는 옵션이 있습니다. 이렇게 하면 Tableau Desktop이 설치된 경우 Tableau Desktop을 포함한 모든 Tableau 라이선스 정보가 비활성화되고 제거됩니다. 키를 비활성화하려는 경우 스크립트를 실행하기 _전에_ 키를 비활성화하는 것이 좋습니다. 자세한 내용은 [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/remove_tableau.htm)를 참조하십시오.