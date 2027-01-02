---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff91183bf9aceebf7e6d12755318b0a03eec2327f5ea9fbe42eb02b08c97c37f
title: 온프레미스 컴퓨터에서 클라우드의 VM으로 Tableau Server 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c54cdfa6597e0651c0029945190463aac7bbcd58ad902412900714441e1628cf
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 온프레미스 컴퓨터에서 클라우드의 VM으로 Tableau Server 마이그레이션

데이터 센터의 컴퓨터에서 클라우드의 VM(가상 컴퓨터)으로 Tableau Server를 마이그레이션할 수 있습니다. 이 마이그레이션의 일부로 다양한 Tableau Server 데이터 및 구성 설정을 온프레미스 컴퓨터에서 Tableau Server가 설치된 클라우드의 VM으로 이동해야 합니다.

**참고:** 이 작업에는 TSM 명령줄을 사용해야 할 수 있는 단계가 포함되어 있습니다.

### 필수 요건

온프레미스 컴퓨터에서 클라우드의 VM으로 Tableau Server를 마이그레이션하기 전에 다음 필수 요건을 검토하십시오.

- 클라우드 공급자에서 계정 및 환경을 설정합니다. 자세한 내용은 다음을 참조하십시오.
    - [Amazon Web Services에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_welcome.htm)
    - [Google Cloud Platform에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_welcome.htm)
    - [Microsoft Azure에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_welcome.htm)
    - [Alibaba Cloud에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_welcome.htm)
- [업그레이드 준비](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare.htm) 및 [Tableau Server 데이터 백업](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm)을 읽고 마이그레이션을 준비합니다.

### 클라우드의 VM으로 Tableau Server를 마이그레이션하려면

1. 추출 새로 고침, 통합 문서 게시 등과 같은 백그라운드 작업이 실행되고 있지 않은지 확인합니다. Tableau Server가 유휴 상태일 때 사용 중인 모든 데이터 원본 연결 유형을 기록하여 클라우드의 VM으로 마이그레이션한 새 Tableau Server에 적절한 드라이버를 설치할 수 있도록 하십시오.
2. Tableau Server를 중지합니다. 명령 프롬프트에서 다음을 입력합니다.
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm)
3. Tableau Server가 중지된 후 [업그레이드 준비](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare.htm) 및 [Tableau Server 데이터 백업](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm)의 단계에 따라 전체 백업을 수행합니다. 백업은 Tableau Server 데이터를 복원할 때 사용됩니다. 이 백업을 사용하여 클라우드의 VM에서 Tableau Server 데이터를 복원합니다.
4. 백업을 서버 외부로 이동하여 안전하게 저장합니다. 예를 들어 Amazon S3, Google Drive 등과 같은 클라우드 저장소에 백업을 저장할 수 있습니다.
5. 온프레미스 서버에서 SSL을 사용하는 경우 SSL 폴더의 복사본을 만듭니다. 인프라의 여러 요소와 클라우드의 VM에 설치된 새 Tableau Server 간의 통신 문제를 방지하기 위해 방화벽 규칙, 포트 등의 보안 규칙을 모두 기록하십시오.
6. 온프레미스 Tableau Server의 IP 주소를 사용하여 모든 DNS 항목을 제거하면 클라우드의 VM에서 Tableau Server에 DNS 항목을 다시 할당할 수 있습니다.
7. 클라우드에서 Tableau Server 권장 사항을 충족하는 VM을 시작합니다.
8. 클라우드의 VM에 Tableau Server를 설치합니다. 자세한 내용은 다음을 참조하십시오.
    - [Amazon Web Services에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_welcome.htm)
    - [Google Cloud Platform에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_welcome.htm)
    - [Microsoft Azure에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_welcome.htm)
    - [Alibaba Cloud에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_welcome.htm)
9. 설치가 완료되면 모든 SSL 파일을 클라우드의 VM에 있는 Tableau Server로 복사하고 새 서버에서 백업을 복원합니다.
10. 클라우드의 VM에서 Tableau Server를 구성하고 모든 SSH 및 포트 관련 항목을 설치합니다.
    
    **참고:** 데이터베이스의 IP 주소/포트를 변경한 경우 모든 연결 정보를 업데이트해야 합니다.
11. _.tsbak_ 백업 파일을 `basefilepath.backuprestore` 변수로 지정된 폴더 위치에 복사합니다. 기본적으로 `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`입니다.
    
    **참고:** 백업 파일의 위치를 변경할 수 있습니다. 자세한 내용은 [tsm 파일 경로](https://help.tableau.com/current/server-linux/ko-kr/cli_default_filepaths_tsm.htm)를 참조하십시오.
12. 다음으로, Tableau Server를 중지합니다. 명령 프롬프트에서 다음을 입력합니다.
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm)
13. 구성 정보를 포함하지 않는 프로덕션 데이터를 새 Tableau Server 설치로 복원합니다. 명령 프롬프트에서 다음을 입력합니다.
    
    `[tsm maintenance restore](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    여기서, `<filename>`은 11단계에서 복사한 _.tsbak_ 파일의 이름입니다.
    
    Tableau Server 데이터 복원에 대한 자세한 내용은 [백업에서 복원](https://help.tableau.com/current/server-linux/ko-kr/db_restore.htm)을 참조하십시오.
14. 서버를 시작합니다. 명령 프롬프트에서 다음을 입력합니다.
    
    [`tsm start`](https://help.tableau.com/current/server-linux/ko-kr/cli_start_tsm.htm)
15. **분산 설치만 해당**: 클라우드의 새 Tableau Server 클러스터에 추가할 새 VM에 Tableau Server를 설치합니다. 자세한 내용은 다음을 참조하십시오.
    - [추가 노드 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_additional_nodes.htm)
    - [분산 환경의 AWS 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_multiple_server.htm)
    - [분산 환경의 Google Cloud Platform 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_multiple_server.htm)
    - [분산 환경의 Microsoft Azure 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_multiple_server.htm)
    - [분산 환경의 Alibaba Cloud 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_multiple_server.htm)
16. 클라우드의 VM에서 Tableau Server를 테스트하여 예상대로 작동하는지 확인합니다. Tableau Server가 클라우드에서 잘 작동하는 경우 온프레미스 Tableau Server 제품 키를 비활성화하고 이 동일한 제품 키를 사용하여 클라우드의 VM에서 Tableau Server를 활성화할 수 있습니다.
    
    **참고:** 인터넷에 연결할 수 없는 경우 오프라인 활성화 파일을 만들어 비활성화 프로세스를 완료하라는 메시지가 나타납니다. 자세한 내용은 [오프라인으로 Tableau Server 비활성화](https://help.tableau.com/current/server-linux/ko-kr/deactivate_off.htm)를 참조하십시오.
17. 동일한 Tableau Server 제품 키를 프로덕션 환경, 테스트 환경 및 QA 환경에 대해 한 번씩 총 세 번 활성화할 수 있습니다. 새 Tableau Server 설치를 테스트하여 프로덕션 환경에 구현할 준비가 되었다는 사실을 확인한 후에는 이전 프로덕션 버전의 Tableau Server를 비활성화한 다음 제거해야 합니다. 이전 버전을 비활성화하려면 [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMDeactivate)를 참조하십시오.
    
    **참고**: 인터넷에 연결할 수 없는 경우 오프라인 활성화 파일을 만들어 비활성화 프로세스를 완료하라는 메시지가 나타납니다. 단계는 [오프라인으로 Tableau Server 비활성화](https://help.tableau.com/current/server-linux/ko-kr/deactivate_off.htm)를 참조하십시오.