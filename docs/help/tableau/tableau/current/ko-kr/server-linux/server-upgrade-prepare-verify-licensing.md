---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dd6262a1f8798c02a4703cd970af4419ccb3bad982e321c868b81f58600fd6c
title: 서버 업그레이드 - 라이선스 상태 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9364b7c8458c06abc2ed286827248e72fb8a9ad027e6a5dd3def1b24995cce1
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - 라이선스 상태 확인

Tableau Server를 업그레이드하기 전에 현재 설치되어 있는 제품 키를 확인하여 Tableau 고객 포털에 나와 있는 제품 키, 유지 관리 만료 및 라이선스 만료 종료 날짜와 비교합니다.

업그레이드하기 전에 제품 키와 연결된 모든 만료 및 종료 날짜가 최신 상태여야 합니다.

**1단계: 라이선스 만료 정보 보기**.

다음 명령을 실행하여 Tableau Server 설치에 설치되어 있는 모든 라이선스를 확인합니다.

tsm licenses list

[tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList) 명령은 모든 라이선스를 반환하며 각 라이선스는 여러 필드를 포함합니다. 업그레이드의 경우 두 필드를 기록해야 합니다.

- 각 구독 라이선스에서 LIC EXP 필드의 날짜를 기록합니다. LIC EXP에는 라이선스가 만료되고 Tableau Server가 작동을 멈추는 날짜가 표시됩니다.
- 각 레거시 영구 키에서 MAINT EXP 필드를 기록합니다. MAINT EXP에는 Tableau Server 배포의 유지 관리 계약이 만료되는 날짜가 표시됩니다.

2단계: TSM의 라이선스 만료 날짜를 [Tableau 고객 포털](http://customer.tableausoftware.com/)의 라이선스와 비교합니다.

**3단계: 필요한 경우 라이선스 업데이트**.

TSM 유지 관리 날짜가 현재가 아니거나 만료 날짜가 곧 다가오거나 Tableau 고객 포털에 나와 있는 날짜와 다른 경우 라이선스를 새로 고칩니다.

라이선스를 새로 고치려면:

1. 브라우저에서 TSM을 엽니다.
    
    http://<tsm-computer-name>:8850
2. **구성** 및 라이선스를 클릭하고 모두 새로 고침을 클릭합니다.
    
    ![Tableau Server 라이선스와 만료 날짜 목록을 표시하는 라이선스 구성 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/licensing.png)

이렇게 해도 유지 관리 또는 만료 종료 날짜가 업데이트되지 않고 Tableau 고객 포털에만 최신 종료 날짜가 표시되는 경우 [Tableau 기술 지원](http://www.tableau.com/ko-kr/support/request)에 문의하십시오.

제품 키는 업그레이드 프로세스 중에 다시 활성화됩니다.

계속해서 [서버 업그레이드 - 계정 확인](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-verify-accounts.htm)을 진행합니다.