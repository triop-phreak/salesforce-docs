---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c91bc995a37ebd210ca7a7f4ee226f8734248119fdd2858d62b7e29d67a7075c
title: 서버 업그레이드 - 계정 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5b1a1fca5eddcb3c40c4da43dcf592e99685bd6eb876c7907b6d4ec2292a2c7
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - 계정 확인

Tableau Server를 업그레이드하기 전에 다음 두 계정에 대한 비밀번호가 있는지 확인합니다.

- 로컬 관리자 그룹의 멤버인 계정: Tableau Server를 설치하는 데 사용하는 계정은 로컬 관리자 그룹의 멤버여야 합니다.
- '서비스 계정' 서비스 계정: 조직이 Active Directory를 ID 저장소로 사용하는 경우 및/또는 Tableau Server를 Active Directory의 데이터 원본에 연결하도록 구성한 경우 업그레이드를 실행할 때 간편하게 사용할 수 있도록 '서비스 계정' 서비스 계정 자격 증명을 보관하는 것이 좋습니다.

Tableau Server 설치 프로그램은 업그레이드 프로세스 중에 기존 디렉터리 사용 권한을 수정하지 않습니다. 그러나 설치 프로그램을 실행하기 전에 기본값과 다른 모든 사용 권한 구성을 확인하는 것이 좋습니다.

- Tableau Server를 기본이 아닌 드라이브(기본 드라이브는 대개 `C:\Program Files`임)에 설치한 경우 '서비스 계정' 서비스 계정에 대한 사용 권한이 [기본 위치가 아닌 위치에 설치](https://help.tableau.com/current/server/ko-kr/runas_confirm_read_ex.htm#Installi)에 지정된 필수 사용 권한을 준수하는지 확인합니다.
- 또한 Tableau Server를 실행하는 컴퓨터에 범위가 지정된 사용 권한이 있는 경우 해당 사용 권한이 [Windows 계정 및 사용 권한](https://help.tableau.com/current/server/ko-kr/security_windows_accounts_perms.htm)에 지정된 필수 디렉터리 사용 권한을 준수하는지 확인합니다.

계속해서 [서버 업그레이드 - Tableau Server 백업](https://help.tableau.com/current/server/ko-kr/server-upgrade-prepare-backup.htm)을 진행합니다.