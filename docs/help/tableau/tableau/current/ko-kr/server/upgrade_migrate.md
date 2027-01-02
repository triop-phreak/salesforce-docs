---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e3ecd6d1de3ba9ba101a2bf3f6f922d9d255d5e876cc318fc6134642a4aedb0
title: 새 하드웨어로 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/ko-kr/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63a0265a55ea7926b5a967b4465ab568f2d017aed08de6ef4d2d9f2d6ff4cfd2
description: Migrate Tableau Server to new hardware.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 새 하드웨어로 마이그레이션

다음 절차를 따라 Tableau Server를 컴퓨터 간에 마이그레이션할 수 있습니다. Tableau가 실행되고 있는 컴퓨터 하드웨어를 업그레이드하는 경우 이 작업을 수행할 수 있습니다.

특히 이러한 단계에서는 Tableau Server 데이터를 프로덕션 컴퓨터에서 Tableau Server가 설치된 새 컴퓨터로 이동하는 방법에 대해 설명합니다. 시작하기 전에 백업 만들기, 수작업이 필요한 모든 자산 수집 등을 비롯한 [업그레이드 준비](https://help.tableau.com/current/server/ko-kr/server-upgrade-prepare.htm)의 단계를 완료해야 합니다. 자세한 내용은 [Tableau Server의 전체 백업 및 복원 수행](https://help.tableau.com/current/server/ko-kr/backup_restore.htm)을 참조하십시오. Tableau Server 데이터 및 구성을 복원하려면 이 백업이 필요합니다.

실행 중인 서버와 동일한 유형의 ID 저장소가 있는 백업에서만 복원할 수 있습니다. 예를 들어 로컬 인증을 사용하는 서버의 백업은 로컬 인증으로 초기화된 Tableau Server로 복원될 수 있지만 Active Directory 인증을 사용하는 서버의 백업은 로컬 인증으로 초기화된 서버로 복원할 수 없습니다.

**참고:** 이 작업에는 TSM 명령줄을 사용해야 할 수 있는 단계가 포함되어 있습니다. TSM CLI를 사용하려면 설치의 노드 중 하나에서 관리자 권한으로 명령줄에 액세스하고 TSM 관리자 자격 증명을 사용하여 TSM 명령을 실행해야 합니다.

1. Tableau Server 원래 설치에서 제품 키를 비활성화합니다. 새 컴퓨터에서 제품 키를 활성화할 수 있도록 이 작업을 수행해야 합니다. 자세한 내용은 아래에서 "Tableau Server 제품 키 활성화"를 참조하십시오.
2. 새 컴퓨터에 Tableau Server를 설치하고 라이선스를 활성화하고 초기 설정을 구성하고 관리자 사용자를 만듭니다. 자세한 내용은 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server/ko-kr/install_config_top.htm)을 참조하십시오.
3. _.tsbak_ 백업 파일을 `basefilepath.backuprestore` 변수로 지정된 폴더 위치에 복사합니다. 기본적으로 `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`입니다.
    
    **참고:** 백업 파일의 위치를 변경할 수 있습니다. 자세한 내용은 [tsm 파일 경로](https://help.tableau.com/current/server/ko-kr/cli_default_filepaths_tsm.htm)를 참조하십시오.
4. 다음으로, Tableau Server를 중지합니다.
    
    `tsm stop`
5. `[tsm maintenance restore](https://help.tableau.com/current/server/ko-kr/cli_maintenance_tsm.htm#tsm3)` 명령을 사용하여 제품 데이터를 새 Tableau Server 설치로 복원합니다.
    
    `tsm maintenance restore -f <filename>`
    
    여기서, `<filename>`은 3단계에서 복사한 _.tsbak_ 파일의 이름입니다.
    
    Tableau Server 데이터 복원에 대한 자세한 내용은 [백업에서 복원](https://help.tableau.com/current/server/ko-kr/db_restore.htm)을 참조하십시오.
6. 서버를 시작합니다.
    
    `tsm start`
7. **분산 설치만 해당**: 새 Tableau Server 클러스터에 추가할 새 컴퓨터에 Tableau Server를 설치합니다. 단계는 [추가 노드 설치 및 구성](https://help.tableau.com/current/server/ko-kr/install_additional_nodes.htm)을 참조하십시오.
8. 이전 컴퓨터에서 제품 키를 비활성화하지 않은 경우 새 Tableau Server 설치를 테스트하고 프로덕션에 사용할 준비가 되었는지 확인한 후 비활성화하십시오. 자세한 내용은 아래에서 "Tableau Server 제품 키 활성화"를 참조하십시오.
    
    **참고**: 인터넷에 연결할 수 없는 경우 오프라인 활성화 파일을 만들어 비활성화 프로세스를 완료하라는 메시지가 나타납니다. 단계는 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오.

## Tableau Server 제품 키 활성화

동일한 Tableau Server 제품 키를 최대 세 번 활성화할 수 있습니다. 이를 통해 Tableau Server를 테스트(예: 샌드박스 또는 QA 환경에서 테스트)하고 Tableau를 프로덕션 환경에서도 사용할 수 있습니다. 활성화를 극대화하려면 동일한 컴퓨터에서 Tableau를 다시 설치하는 경우를 제외하고 한 컴퓨터에서 Tableau Server를 제거할 때 제품 키를 비활성화해야 합니다. 이렇게 하면 다른 컴퓨터에서 활성화를 사용할 수 있습니다. 예를 들어 Tableau Server를 한 컴퓨터 또는 VM에서 다른 컴퓨터 또는 VM으로 이동하는 경우 제품 키를 비활성화한 다음 원래 컴퓨터에서 Tableau를 제거해야 합니다. 새 컴퓨터에 Tableau를 설치할 때 충돌 없이 키를 활성화할 수 있습니다. 역할 기반 라이선스를 사용하는 경우 Creator 또는 Explorer 키를 활성화해야 합니다. 그렇지 않으면 Tableau에 대한 관리자 액세스 권한이 상실될 수 있습니다. Tableau Server를 동일한 컴퓨터에서 제거했다가 다시 설치하는 경우 키를 비활성화할 필요가 없습니다. 다시 설치하면 Tableau가 키를 자동으로 사용합니다. 예를 들어 컴퓨터의 한 드라이브에서 동일한 컴퓨터의 다른 드라이브로 Tableau를 이동하는 경우가 있습니다. 제품 키를 비활성화하는 방법에 대한 자세한 내용은 [tsm licenses deactivate](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMDeactivate)를 참조하십시오.