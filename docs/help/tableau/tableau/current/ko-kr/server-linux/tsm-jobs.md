---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccc0d4234475248848de443f439903bd2957e18874697c51a9071b2e2705cf67
title: Tableau 서비스 관리자 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42d3ef21a02f3c903102c911eaa79b8082248d5f5bf7c3c786f6a94f2cf6b32f
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 서비스 관리자 작업

TSM 작업은 Tableau Server를 구성하고 유지 관리하는 데 도움을 주는 관리 작업입니다. 이러한 작업은 Tableau 서비스 관리자가 실행합니다.

다음은 몇 가지 주요 TSM 작업입니다.

- **정리**: 이 작업은 Tableau Server에 cleanup 명령이 실행될 때 만들어집니다. cleanup 명령은 오래된 로그 파일 및 임시 파일을 삭제합니다. TSM CLI cleanup 명령에 대한 자세한 내용은 [tsm maintenance](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)를 참조하십시오.
- **배포**: 이 작업은 Tableau Server에 수행된 모든 구성 업데이트를 적용하기 위해 만들어집니다. 이 작업은 TSM 웹 인터페이스 또는 TSM CLI를 통해 시작할 수 있습니다. 이 TSM CLI 명령에 대한 자세한 내용은 [tsm pending-changes](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm)를 참조하십시오. 다음은 SSL 사용, 서비스 계정 사용자 사용, 서버 토폴로지 변경과 같은 몇 가지 구성 업데이트의 예입니다.
    
    수행되는 토폴로지 변경의 수와 복잡성에 따라 이 작업에 이전 실행 시간보다 긴 시간이 걸릴 수 있습니다. 예를 들어 이전 변경 내용은 핫 토폴로지 변경이었고 현재 변경 내용은 핫 토폴로지 변경이 아니라면 현재 작업을 완료하는 데 이전 작업보다 오랜 시간이 걸릴 수 있습니다.
- **백업 생성**: 이 작업은 Tableau Server에 backup 명령이 실행될 때 만들어집니다. backup 명령은 Tableau 데이터(파일 저장소 및 리포지토리의 데이터)의 백업 파일을 만듭니다. TSM CLI backup 명령에 대한 자세한 내용은 [tsm maintenance backup](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm)을 참조하십시오.
    
    백업 작업을 완료하는 데 걸리는 시간은 백업되어야 하는 데이터의 양에 따라 달라집니다. 이 작업이 마지막으로 실행된 이후에 백업되어야 하는 데이터의 양이 증가한 경우 작업을 완료하는 데 이전 시간보다 더 긴 시간이 걸립니다.
- **Tableau Server 초기화**: 설치 프로세스 중에 Tableau Server를 초기화하기 위해 이 작업이 시작됩니다. 이 TSM CLI 명령에 대한 자세한 내용은 [tsm initialize](https://help.tableau.com/current/server-linux/ko-kr/cli_initialize_tsm.htm)를 참조하십시오.
- **복원**: 이 작업은 Tableau Server에 restore 명령이 실행될 때 만들어집니다. restore 명령은 Tableau Server 데이터 백업 파일을 복원합니다. TSM CLI restore 명령에 대한 자세한 내용은 [tsm maintenance](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm-maintenance-restore)를 참조하십시오. 복원 작업을 완료하는 데 걸리는 시간은 백업 파일의 크기에 따라 달라집니다. 백업 파일이 이전보다 큰 경우 복원 작업을 완료하는 데 더 많은 시간이 걸립니다.
- **서버 시작**: 이 작업은 모든 중지된 Tableau Server 프로세스를 시작하기 위해 만들어집니다. 이 작업은 TSM 웹 인터페이스 또는 TSM CLI를 통해 시작할 수 있습니다. 이 TSM CLI 명령에 대한 자세한 내용은 [tsm start](https://help.tableau.com/current/server-linux/ko-kr/cli_start_tsm.htm)를 참조하십시오.
- **서버 중지**: 이 작업은 모든 실행 중인 Tableau Server 프로세스를 중지하기 위해 만들어집니다. 이 작업은 TSM 웹 인터페이스 또는 TSM CLI를 통해 시작할 수 있습니다. 이 TSM CLI 명령에 대한 자세한 내용은 [tsm stop](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm)을 참조하십시오.

## tsm 작업 취소

TSM 웹 인터페이스를 통해 또는 TSM CLI를 사용하여 작업을 취소할 수 있습니다. 자세한 내용은 [TSM 작업 취소](https://help.tableau.com/current/server-linux/ko-kr/tsm-jobs-cancel.htm)를 참조하십시오.

## 이 섹션의 다른 문서