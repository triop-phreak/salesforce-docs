---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ed225c9abf0c1392dcc3af6e8f148142d1a02b49f81f386f6f1cca712e83113
title: Tableau Cloud용 새로 고침 일정 다시 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbbcad34d1883007584dfbeacf0bd3da867f13e317654b1df8583e99d888a18f
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud용 새로 고침 일정 다시 만들기

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

## 추출 데이터 원본에 대한 새 새로 고침 일정 설정

- 추출 데이터 원본의 경우 Tableau Cloud에서 게시된 데이터 원본 또는 내장된 데이터 원본으로 이동합니다. 추출 새로 고침 > 새 추출 새로 고침을 선택하고 추출 일정 선택합니다.
    
    Tableau Bridge가 필요한 데이터 원본의 경우 추출 새로 고침을 설정하기 전에 연결을 위해 Bridge가 구성되어 있는지 확인하십시오. [사설 클라우드 데이터에 Bridge 사용](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.

## Tableau Prep 흐름에 대한 새로운 새로 고침 일정 설정

흐름 일정을 예약하는 기능은 Data management 고객에게만 제공됩니다.

- Tableau Prep 흐름에 대한 새로운 새로 고침 일정을 설정하려면 Tableau Cloud에서 흐름으로 이동합니다. 예약된 작업 > 새 작업을 선택하고, 일정을 선택하고 구성합니다. 연결된 작업에 대해서도 동일하게 수행합니다. 자세한 내용은 [흐름 작업 일정 예약](https://help.tableau.com/current/online/ko-kr/prep_conductor_schedule_flow_task.htm)을 참조하십시오.

Tableau Cloud에서는 흐름에 대한 사용자 지정 일정이 지원되지 않습니다.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. **현재 위치**: Tableau Cloud용 새로 고침 일정 다시 만들기
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)