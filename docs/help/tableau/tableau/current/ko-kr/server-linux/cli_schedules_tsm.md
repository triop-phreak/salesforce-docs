---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b391e06afacbf3050ce5a71d114986732e1547a056a03d90d27c10e3b3ec3b69
title: tsm schedules
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5877c8b62caf049b2c56019af917a2874b965dcc847a8261921f0105ada4d9dc
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm schedules

**참고:** 이러한 명령은 tsm maintenance 명령을 사용하여 예약된 백업 작업에만 적용됩니다. 백그라운더로 실행되는 작업(예: 추출 새로 고침, 흐름, 구독)에는 적용되지 않습니다.

`tsm schedules` 명령을 사용하여 예약된 백업 작업을 관리할 수 있습니다. 예약된 백업 작업을 만들려면 `tsm maintenance backup` 명령을 사용합니다. 자세한 내용은 [tsm maintenance backup](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm)을 참조하십시오. 예약된 백업 관리에 대한 자세한 내용은 [백업 일정 예약 및 관리](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm#ScheduleBackups)를 참조하십시오.

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

지정된 일정을 삭제합니다.

### 개요

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 옵션

\-si,--schedule-id <scheduleID>

\--schedule-name을 사용하지 않는 경우 필수입니다.

삭제할 일정의 ID입니다.

\-sn,--schedule-name <scheduleName>

\--schedule-id를 사용하지 않는 경우 필수입니다.

삭제할 일정의 이름입니다.

## tsm schedules list

서버의 일정을 나열합니다.

### 개요

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### 옵션

\-nr,--next-run

선택 사항입니다.

"다음 실행" 시간을 기준으로 가장 이른 시간부터 늦은 시간순으로 일정을 정렬합니다.

\-si,--schedule-id <scheduleID>

선택 사항입니다.

세부 정보를 나열할 일정의 ID입니다.

\-sn,--schedule-name <scheduleName>

선택 사항입니다.

이름을 기준으로 알파벳순으로 일정을 정렬합니다.

## tsm schedules resume

지정된 일시 중단된 일정을 다시 시작합니다.

### 개요

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 옵션

\-si,--schedule-id <scheduleID>

\--schedule-name을 사용하지 않는 경우 필수입니다.

다시 시작할 일정의 ID입니다.

\-sn,--schedule-name <scheduleName>

\--schedule-id를 사용하지 않는 경우 필수입니다.

다시 시작할 일정의 이름입니다.

## tsm schedules suspend

지정된 일정을 일시 중단합니다.

### 개요

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### 옵션

\-si,--schedule-id <scheduleID>

\--schedule-name을 사용하지 않는 경우 필수입니다.

일시 중단할 일정의 ID입니다.

\-sn,--schedule-name <scheduleName>

\--schedule-id를 사용하지 않는 경우 필수입니다.

일시 중단할 일정의 이름입니다.

## tsm schedules update

지정된 일정을 업데이트합니다.

### 개요

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### 옵션

\-si,--schedule-id <scheduleID>

필수 항목입니다.

업데이트할 일정의 ID입니다.

\-sr,--schedule-recurrence <frequency>

필수 항목입니다.

일정의 되풀이 빈도입니다. 유효한 옵션은 "daily", "weekly" 또는 "monthly"입니다.

\-st,--schedule-time <HH:MM>

필수 항목입니다.

일정이 실행되는 24시간 형식(HH:MM)의 시간입니다.

\-sd,--schedule-days <day\[,day\]>

선택 사항입니다.

일정을 실행할 날짜입니다. 주별 일정에는 1~7을 사용합니다. 여기서 1은 월요일이고 7은 일요일입니다. 월별 일정에는 1~31을 사용합니다. 특정 월에 대한 날짜가 없는 경우(예: 2월의 30일) 해당 월의 마지막 유효한 날짜가 사용됩니다. 여러 값은 쉼표로 구분합니다.

## 전역 옵션

\-h, --help

선택 사항입니다.

명령 도움말을 보여 줍니다.

\-p, --password <password>

활성 상태인 세션이 없는 경우 필수 사항이며 `-u` 또는 `--username`과 함께 사용합니다.

`-u` 또는 `--username`에 지정된 사용자의 암호를 지정합니다.

암호에 공백 또는 특수 문자가 포함된 경우 암호를 따옴표로 묶습니다.

`--password 'my password'`

\-s, --server https://<hostname>:8850

선택 사항입니다.

Tableau 서비스 관리자에 대해 지정된 주소를 사용합니다. URL은 `https`로 시작하고 포트 8850을 포함하며 IP 주소가 아닌 서버 이름을 사용해야 합니다. 예: `https://<tsm_hostname>:8850`. 서버를 지정하지 않으면 `https://<localhost | dnsname>:8850`이 사용됩니다.

\--trust-admin-controller-cert

선택 사항입니다.

TSM 컨트롤러에서 자체 서명된 인증서를 신뢰하려면 이 플래그를 사용합니다. 인증서 신뢰 및 CLI 연결에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.

\-u, --username <user>

활성 상태인 세션이 없는 경우 필수 사항이며 `-p` 또는 `--password`와 함께 사용합니다.

사용자 계정을 지정합니다. 이 옵션이 포함되어 있지 않으면 현재 로그인한 사용자의 자격 증명을 사용하여 명령이 실행됩니다.