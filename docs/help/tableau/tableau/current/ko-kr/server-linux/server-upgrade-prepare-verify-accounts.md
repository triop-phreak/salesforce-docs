---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4faf25b21b6b82a28009feae1ccfd97a24bd2f3b374363758d6d9e0dc43c8e25
title: 서버 업그레이드 - 계정 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a0ebc73d47f731592594082ca4dfc93f4bd8ff69bcbf3a583624473e8336404
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - 계정 확인

Tableau Server를 업그레이드하기 전에 Tableau Server 설치 프로그램을 실행하는 데 사용할 계정에 `sudo` 액세스 권한이 있는지 확인합니다.

조직이 외부 ID 저장소(LDAP 또는 Active Directory)를 사용하는 경우 LDAP와 바인딩하는 데 사용되는 계정에 대한 자격 증명 또는 keytab 파일을 준비하는 것이 좋습니다.

계속해서 [서버 업그레이드 - Tableau Server 백업](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-backup.htm)을 진행합니다.