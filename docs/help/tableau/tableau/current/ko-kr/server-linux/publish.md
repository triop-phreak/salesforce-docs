---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 219b1ac5cde1bdf91602fa4ea42fc429e4c4bea885390221c5dbc3578c4761cf
title: 추출 새로 고침 일정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f1290e7245a16e4e5b00f4f7a842bbadd8bdedb2efb86399b9c0318b7a1cb47
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출 새로 고침 일정

Tableau Desktop 작성자와 데이터 스튜어드는 _추출_을 만들고 게시할 수 있습니다.추출은 원래 데이터의 복사본 또는 하위 집합입니다.추출은 데이터 엔진으로 가져오기 때문에 추출에 연결하는 통합 문서는 일반적으로 라이브 데이터에 연결하는 통합 문서보다 빠르게 실행됩니다.또한 추출은 기능을 향상시킬 수 있습니다.

## 추출을 새로 고치기 전에

Tableau 10.4 이하에서 만든 추출(즉, .tde 추출)에 대해 추출 새로 고침이 수행되면 추출이 자동으로 .hyper 추출로 업그레이드됩니다..hyper 추출로 업그레이드하면 많은 이점이 있지만 이전 버전의 Tableau Desktop에서 추출을 열 수 없게 됩니다.Tableau 2024.2는 .tde 기반 콘텐츠를 열 수 있는 마지막 버전입니다.자세한 내용은 [.hyper 형식으로 추출 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/extracting_upgrade.htm)를 참조하십시오.

## 새로 고침 일정 설정

서버 관리자는 추출 새로 고침 작업에 대한 일정을 설정한 후 일정을 만들고, 변경하고, 다시 할당할 수 있습니다.서버에서 변경하는 일반적인 일정 옵션은 Tableau Desktop 사용자가 추출을 게시하는 게시 프로세스 중에 제공됩니다.

일정을 만들면 다음 옵션을 사용할 수 있습니다.

우선 순위

우선 순위는 새로 고침 작업이 실행되는 순서를 결정하며, 0은 가장 높은 우선 순위이고 100은 가장 낮은 우선 순위입니다.우선 순위는 기본적으로 50으로 설정됩니다.

실행 모드

실행 모드는 Tableau Server 백그라운더 프로세스에 새로 고침을 병렬 또는 연속으로 실행하도록 지정합니다.동시에 실행되는 일정은 사용 가능한 모든 백그라운더 프로세스를 사용하며 순차적으로 실행되는 일정은 단일 백그라운더 프로세스에서만 실행됩니다.그러나 일정에는 하나 이상의 새로 고침 작업이 포함될 수 있으며 동시 모드 또는 순차 모드인지 관계없이 각 작업에는 하나의 백그라운더 프로세스만 사용됩니다.즉, 동시 실행 모드의 일정은 **사용 가능한** 모든 백그라운더 프로세스를 사용하여 일정의 모든 작업을 동시에 실행하지만 각 작업에는 하나의 백그라운더 프로세스만 사용됩니다.순차 일정은 단일 백그라운더 프로세스만 사용하여 한 번에 하나의 작업을 실행합니다.

기본적으로 실행 모드는 새로 고침 작업이 가능한 한 빠르게 완료될 수 있도록 병렬로 설정됩니다.그러나 다른 일정이 실행되지 못할 정도로 매우 큰 일정이 있는 경우에는 실행 모드를 순차(및 낮은 우선 순위)로 설정할 수 있습니다.

빈도

빈도는 매시간, 매일, 매주 또는 매월로 설정할 수 있습니다.

자세한 내용은 [일정 만들기 또는 수정](https://help.tableau.com/current/server-linux/ko-kr/schedule_manage_create.htm)을 참조하십시오.

## 수동으로 추출 새로 고침

Tableau Server 웹 환경에서 서버 관리자와 사이트 관리자는 일정 페이지에서 필요에 따라 추출 새로 고침을 실행할 수 있습니다.

- 일정을 선택하고 동작 > 지금 실행을 클릭합니다.

명령줄에서 tabcmd `refreshextracts` 명령을 사용하여 추출을 새로 고칠 수도 있습니다.자세한 내용은 [tabcmd 명령](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm)을 참조하십시오.

## Tableau Desktop에서 추출 새로 고침

Tableau Desktop 사용자는 직접 게시하고 소유한 추출을 새로 고칠 수 있습니다.방법은 다음과 같습니다.

- 게시할 때: 작성자가 추출을 사용하는 통합 문서 또는 데이터 원본을 게시할 때 해당 항목을 서버 새로 고침 일정에 할당할 수 있습니다.새로 고침에는 전체 새로 고침 또는 증분 새로 고침이 있습니다.
    
    증분 새로 고침은 추출 항목에서 데이터 유형이 날짜, 날짜/시간 또는 정수인 열(예: 타임스탬프)만 참조합니다.Tableau는 이 열을 사용하여 추출 항목에 추가되어야 하는 새 행을 식별합니다.자세한 내용은 Tableau 도움말에서 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_refresh.htm) 및 [통합 문서를 게시할 때 추출 새로 고침 예약](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#publish_workbooks_schedules.htm)을 참조하십시오.
- **사용자 인터페이스:**Tableau Desktop의 원본에서 새로 고침, 파일에서 데이터 추가 및 데이터 원본에서 데이터 추가 명령을 사용하여 Tableau Server에 추가 항목을 업로드하거나 추출 항목을 새로 고칠 수 있습니다.사용자는 기초 데이터 액세스에 필요한 자격 증명이 Tableau Server에 없는 경우 이 작업을 수행해야 할 수 있습니다.자세한 내용은 Tableau 도움말에서 [Tableau Server에서 추출 항목 업데이트](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_push.htm)를 참조하십시오.
- **데이터 추출 명령줄 유틸리티:** 데이터 추출 명령줄 유틸리티는 Tableau Desktop과 함께 설치됩니다.이 작업을 수행하여 게시된 추출에 항목을 추가하거나 새로 고칠 수 있습니다.자세한 내용은 Tableau 도움말에서 [Tableau Data Extract 명령줄 유틸리티](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_TDE.htm)를 참조하십시오.

## 이 섹션의 다른 문서