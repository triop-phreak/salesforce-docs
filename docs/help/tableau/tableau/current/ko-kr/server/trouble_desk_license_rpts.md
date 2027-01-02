---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f02a163b59e29e3876a8d109be1aac018656faca90b8e8e2179986418e09791
title: Desktop 라이선스 보고 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/ko-kr/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b15e368373d3770ac8f674406801a42ada8203ce954be08b4394132c99d0079a
description: Troubleshoot Desktop license reporting administrative views.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Desktop 라이선스 보고 문제 해결

Tableau Server 및 Tableau Desktop 인스턴스가 올바르게 구성된 경우 2개의 관리 뷰, 즉 [Tableau Desktop 라이선스 사용량](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_usage.htm) 및 [Tableau Desktop 라이선스 만료](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_expiration.htm)에서 Tableau Desktop 라이선스 사용량 정보를 볼 수 있습니다. 이러한 뷰가 표시되지 않으면 아래의 요구 사항을 확인하십시오. 뷰가 표시되지만 뷰 안에 데이터가 없는 경우 Desktop 배포 가이드: [라이선스 보고 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot.htm#trouble)의 문제 해결 항목을 참조하여 문제를 해결할 수 있습니다. Tableau Desktop을 구성하는 방법에 대한 자세한 내용은 Tableau Desktop 배포 가이드의 [Desktop 라이선스 보고 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)을 참조하십시오.

## 관리 뷰를 사용할 수 없음

Desktop 라이선스 보고 관리 뷰는 Tableau Server 관리자만 사용할 수 있습니다. 서버 상태 페이지(사이트 메뉴에서 모든 사이트 관리 선택)에 Desktop 라이선스 사용량 및 Desktop 라이선스 만료 뷰에 대한 링크가 표시되지 않는 경우 다음을 확인합니다.

- Tableau Server 관리자로 로그인되어 있습니다.
- 관리자가 실행하는 Tableau Server 버전이 10.0 이상이고 사용자가 실행하는 Tableau Desktop 버전이 10.0 이상입니다. Desktop 라이선스 보고는 Tableau Server 및 Tableau Desktop 10.0 버전부터 제공됩니다.
- Tableau Server에 Desktop 라이선스 보고 기능이 설정되어 있습니다. (이 기능은 기본적으로 해제되어 있습니다.) 자세한 내용은 [Desktop 라이선스 보고 사용 및 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm#enable)을 참조하십시오.