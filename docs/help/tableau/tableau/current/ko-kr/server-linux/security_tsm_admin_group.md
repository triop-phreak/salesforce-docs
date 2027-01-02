---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe7d50f571eae75846364b5de887a7491834e06063bea692dd878636cf352fd8
title: 사용자 지정 TSM 관리 그룹 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0769c6205b29a7622b3aa897d45a4f956489ba8959c4f96bbe3666de5f0b620
description: Configure a custom TSM administration group on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 TSM 관리 그룹 구성

이 항목에서는 사용자 지정 TSM 관리 그룹을 구성하는 방법에 대해 설명합니다.

기본적으로 Tableau Server 설치 프로세스는 `tsmadmin`이라는 그룹을 만듭니다. 이 그룹의 사용자는 TSM의 관리자 권한이 있습니다. 설치 중에 이 기본 그룹을 변경할 수 있습니다. 자세한 내용은 [initialize-tsm 스크립트의 도움말 출력](https://help.tableau.com/current/server-linux/ko-kr/initialize_tsm-h.htm)을 참조하십시오.

Tableau Server를 이미 설치했으며 TSM 관리에 사용되는 그룹을 변경하려면 이 항목의 절차를 따르십시오.

임의의 그룹을 사용자 지정 TSM 관리 그룹으로 사용하도록 Tableau Server를 구성할 수 있습니다. 구성을 마치면 사용자 지정 그룹의 멤버인 모든 사용자가 TSM을 관리할 수 있습니다.

## 1단계: 새 그룹 만들기

컴퓨터에서 새 그룹을 만듭니다. Linux에서 생성된 기본 그룹에 대한 사용 권한을 변경하지 마십시오.

## 2단계: Tableau Server 구성

사용자 지정 TSM 관리 그룹 이름은 `tsm.authorized.groups` 구성 키에 저장됩니다. 그룹 이름(`tsmadmin` 제외)을 지정하려면 `tsm.authorized.groups` 구성 키를 업데이트한 다음 Tableau Server를 다시 시작해야 합니다.

tsm configuration set 명령을 사용하여 그룹 이름 값을 설정합니다. 예를 들어 TSM 관리 그룹 이름을 `myadmingroup`으로 변경하려면 다음 명령을 실행합니다.

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**참고**

- `tsm.authorized.groups` 구성 키를 설정하면 해당 키에 저장된 기존 값을 덮어씁니다.
- 기존 `tsmadmin` 그룹에 사용자가 있고 `tsm.authorized.groups` 구성 키를 새 값으로 덮어쓰면 기존 `tsmadmin` 그룹의 사용자에게 더 이상 TSM에 대한 권한이 부여되지 않습니다.
- 쉼표로 구분된 그룹 이름 목록을 값으로 입력하여 여러 그룹을 지정할 수 있습니다.

## 3단계: 새 그룹에 사용자 추가

`tsm.authorized.groups` 설정을 마치면 지정한 새 그룹의 모든 사용자가 Tableau Server에 대한 전체 TSM 관리 권한을 갖게 됩니다.