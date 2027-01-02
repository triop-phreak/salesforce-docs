---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f3d3bf4cfdad44f419edfdc9c66b4528eb4caac01bedc0b6fca7ae84d79da24
title: 서버 업그레이드 - 계정 확인
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e52b093432c045045ec3e9d622fa5f3bfd68b7f1dbcdb6d05a39fbed66bc1839
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - 계정 확인

Tableau Server를 업그레이드하기 전에 Tableau Server 설치 프로그램을 실행하는 데 사용할 계정에 `sudo` 액세스 권한이 있는지 확인합니다.

조직이 외부 ID 저장소(LDAP 또는 Active Directory)를 사용하는 경우 LDAP와 바인딩하는 데 사용되는 계정에 대한 자격 증명 또는 keytab 파일을 준비하는 것이 좋습니다.

계속해서 [서버 업그레이드 - Tableau Server 백업](https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-prepare-backup.htm)을 진행합니다.