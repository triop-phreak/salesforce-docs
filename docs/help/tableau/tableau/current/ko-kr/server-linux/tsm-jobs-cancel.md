---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 245ddf1a5dcef1e7c3c3788c217ed5dd8472861b6d143d66b1ce11d78119d3be
title: TSM 작업 취소
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 397ad565df21c707d62ad484de1b28e9485a0064397f3ffc1a99619819e1380e
description: Cancel TSM jobs using the web interface or CLI.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TSM 작업 취소

TSM 웹 인터페이스 또는 TSM CLI를 통해 TSM 작업을 취소할 수 있습니다. 많은 TSM 작업이 있지만 특정 작업만 진행 중일 때 취소할 수 있습니다. 아직 시작되지 않은 작업은 TSM CLI를 사용하여 취소할 수 있습니다.

**TSM 웹 인터페이스**: 실행 중일 때 취소할 수 있는 작업인 경우 아래에서 볼 수 있는 것처럼 작업 대화 상자에서 취소 옵션을 사용할 수 있습니다.

![실행 중인 작업 취소 확인 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-job--confirm-cancel.png)

**TSM CLI:** TSM CLI를 사용하여 작업을 취소하려면 [tsm jobs](https://help.tableau.com/current/server-linux/ko-kr/cli_jobs_tsm.htm)를 참조하십시오.

일반적인 TSM 작업에 대해 보다 자세히 알아보려면 [Tableau 서비스 관리자 작업](https://help.tableau.com/current/server-linux/ko-kr/tsm-jobs.htm)을 참조하십시오.

## 진행 중인 작업 취소

이미 실행 중인 상태라도 특정 작업만 취소할 수 있습니다. 정리, 파일 저장소 해제, 백업 생성, 서버 다시 시작, 서버 시작. 취소 동작은 작업 자체와 작업이 취소된 시점의 작업 상태에 따라 달라질 수 있습니다. 이에 대해서는 아래에 자세히 설명되어 있습니다.

- **정리:** 정리 작업을 취소하는 경우 정리를 수행하기 위해 시작된 모든 서비스가 중지됩니다. 작업이 취소된 시점에 따라 어떤 파일은 삭제되고 어떤 파일은 삭제되지 않을 수 있으므로 불완전한 정리가 발생합니다.
- **파일 저장소 해제:** 이 작업을 취소하는 경우 Tableau Server 파일 저장소 토폴로지가 해제 프로세스를 시작하기 전의 상태로 돌아갑니다.
- **백업 생성:** 이 작업을 취소하는 경우 백업에 사용된 모든 서비스가 중지되고 백업 프로세스의 일부로 만들어진 모든 파일을 삭제하려고 합니다.
- **서버 다시 시작**:
    - Tableau Server 프로세스가 중지될 때 작업이 취소된 경우: 작업이 취소되고 서비스는 중지된 상태로 전환됩니다.
    - Tableau Server 프로세스가 다시 시작될 때 작업이 취소된 경우: 작업이 취소되고 서비스는 다시 시작됩니다.
- **서버 시작**: 작업이 취소되고 프로세스는 여전히 시작됩니다.
- **서버 중지**: 작업이 취소되고 서비스가 중지됩니다.

다음은 작업을 취소하려는 이유 중 몇 가지 주요한 이유입니다.

1. tsm 작업은 한 번에 하나만 실행할 수 있으므로 다른 작업을 대신 실행해야 하는 경우 현재 작업을 취소해야 할 수 있습니다.
2. 실행 중인 작업에 의도하지 않은 Tableau Server 변경 내용이 포함된 경우