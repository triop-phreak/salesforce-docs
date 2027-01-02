---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffaeffda670ba4de84fb18184e76470f5274fa532609594be20724f10749ab54
title: 마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5e402a392627c59f8a43d861140398bcaf8891a0a9aadd14d8ae7ec5cf0e89f
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

이제 데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud에 추가했으므로 사용자를 추가할 차례입니다. 추가하기 전에 Tableau에서 사용자 역할과 액세스하는 데이터 종류가 어떤 방식으로 결정되는지 이해하는 것이 중요합니다. Tableau Cloud를 사용하면 콘텐츠에 액세스할 수 있는 사용자를 지정하고 데이터 원본 내에서 데이터 액세스를 제한할 수 있습니다.

콘텐츠 액세스 도구를 사용하여 콘텐츠 항목에 액세스할 수 있는 사용자를 제한하고, 행 수준 보안 도구를 사용하여 사용자가 데이터 원본 내에서 볼 수 있는 데이터를 제한합니다.

## 콘텐츠 액세스

프로젝트, 중첩된 프로젝트 및 개별 콘텐츠 항목에는 모두 사용 권한 규칙이 적용됩니다. 이러한 규칙이 Tableau Server 환경에서 어떻게 사용되는지 확인한 다음 Tableau Cloud에서 규칙을 다시 만들 수 있습니다. [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

## 행 수준 보안

데이터 원본 또는 통합 문서에 행 수준 보안이 있는 경우 변환 중에 사용자 이름 및 그룹 이름이 변경될 수 있으므로 Tableau Cloud에 대한 행 수준 보안 사용 권한 및 계산을 업데이트해야 합니다. [데이터 행 수준에서 액세스 제한](https://help.tableau.com/current/pro/desktop/ko-kr/publish_userfilters.htm) 및 [행 수준 보안에 대한 데이터 정책 만들기](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_rlspolicy.htm)를 참조하십시오.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. **현재 위치**: 마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)