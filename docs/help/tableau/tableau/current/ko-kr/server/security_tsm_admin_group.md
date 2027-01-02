---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7d0b945b07fc61cc8009f27600edcb119e626c348186a72cbbae4dd8831de19
title: 사용자 지정 TSM 관리 그룹 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server/ko-kr/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb65541680acc097a3f90a69018b4c26444482269ed75672cfe78209857c5d6d
description: Configure a custom TSM administration group on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 TSM 관리 그룹 구성

이 항목에서는 사용자 지정 TSM 관리 그룹을 구성하는 방법에 대해 설명합니다.

기본적으로 TSM 관리에 사용되는 사용자 계정은 Tableau Server를 실행하는 컴퓨터에서 Administrators 그룹의 멤버여야 합니다. 일부 조직에서는 보안 정책에 따라 관리 역할을 분리해야 합니다. 이러한 시나리오에서는 기본 TSM 관리 구성이 허용되지 않습니다.

임의의 그룹을 사용자 지정 TSM 관리 그룹으로 사용하도록 Tableau Server를 구성할 수 있습니다. 구성을 마치면 사용자 지정 그룹의 멤버인 모든 사용자가 TSM을 관리할 수 있습니다.

기본 Windows Administrators 그룹의 사용자는 여전히 TSM에 대한 모든 권한을 갖습니다.

## 1단계: 새 그룹 만들기

로컬 Windows 그룹 또는 Active Directory의 그룹을 만들 수 있습니다. 기본 설정을 사용하여 그룹을 만드는 것이 좋습니다. Windows에서 생성된 기본 그룹에서 사용 권한을 적용하거나 제거하지 마십시오.

**참고**: 기본 TSM 그룹 이름은 `tsmadmin`입니다. 이름이 `tsmadmin`인 Windows 그룹을 만들면 Tableau Server에서 추가 구성이 필요하지 않습니다.

## 2단계: Tableau Server 구성

사용자 지정 TSM 관리 그룹 이름은 `tsm.authorized.groups` 구성 키에 저장됩니다. 그룹 이름(`tsmadmin` 제외)을 지정하려면 `tsm.authorized.groups` 구성 키를 업데이트한 다음 Tableau Server를 다시 시작해야 합니다.

tsm configuration set 명령을 사용하여 그룹 이름 값을 설정합니다. 예를 들어 TSM 관리 그룹 이름을 `myadmingroup`으로 변경하려면 다음 명령을 실행합니다.

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**참고**

- `tsm.authorized.groups` 구성 키를 설정하면 해당 키에 저장된 기존 값을 덮어씁니다.
- 쉼표로 구분된 그룹 이름 목록을 값으로 입력하여 여러 그룹을 지정할 수 있습니다.

## 3단계: 새 그룹에 사용자 추가

`tsm.authorized.groups` 설정을 마치면 지정한 새 그룹의 모든 사용자가 Tableau Server에 대한 전체 TSM 관리 권한을 갖게 됩니다.