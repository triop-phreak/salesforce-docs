---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d32ab99dcf5ddbcb5578180fcc128fff7210bb1c703a3ede2902a7f177dfa49
title: Tableau Server 컴퓨터 중지 또는 다시 시작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51bb65ccf5b5342aa45f3ad79f097c3b0556248aeb5552b0c3196f7b66042131
description: Stop or restart the computer running Tableau Server safely.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 컴퓨터 중지 또는 다시 시작

Tableau Server를 실행 중인 컴퓨터를 중지하거나 다시 시작할 때 최상의 방법은 _항상_ Tableau Server를 먼저 중지하는 것입니다. Tableau를 VM(가상 컴퓨터)에서 실행하는지, 아니면 전용 하드웨어에서 실행하는지는 상관없습니다. 먼저 Tableau Server를 중지하지 않고 컴퓨터를 끄지 마십시오. Tableau가 실행되고 있는 동안 컴퓨터를 종료하면 Tableau Server를 다시 시작할 때 문제가 발생할 수 있으며 예기치 않은 결과가 발생할 수 있습니다.

시스템을 종료하는 스크립팅된 프로세스가 있거나, 컴퓨터를 수동으로 종료하는지와 관계없이 안전을 위해 다음 단계를 따르십시오.

1. Tableau Server를 중지합니다.
    
    이 작업은 명령줄에서 `[tsm stop](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm)` 명령을 사용하거나 TSM 웹 UI에서 Tableau Server 실행 중을 클릭하고 Tableau Server 중지를 선택하여 수행할 수 있습니다.
    
    **참고:** Tableau Server를 중지한 후에도 일부 TSM 프로세스는 계속 실행됩니다. 이것은 정상이며, 계속해서 컴퓨터를 중지할 수 있습니다. 실행 중인 서비스는 컴퓨터가 중지될 때 자동으로 종료되도록 설계되었습니다.
2. Tableau가 중지되면 컴퓨터를 중지하십시오.
3. 준비가 되면 컴퓨터를 다시 시작합니다. 이 시기는 계획된 유지 관리를 완료한 후이거나 컴퓨터를 오랜 시간 동안 끈 상태로 둔 이후일 수 있습니다.
4. Tableau Server를 시작합니다.
    
    이 작업은 명령줄에서 `[tsm start](https://help.tableau.com/current/server-linux/ko-kr/cli_start_tsm.htm)` 명령을 사용하거나 TSM 웹 UI에서 Tableau Server 중지됨을 클릭하고 Tableau Server 시작을 선택하여 수행할 수 있습니다.
    
    TSM은 컴퓨터가 시작될 때 자동으로 시작되므로 Tableau Server가 중지된 경우에도 tsm 명령을 실행할 수 있습니다.