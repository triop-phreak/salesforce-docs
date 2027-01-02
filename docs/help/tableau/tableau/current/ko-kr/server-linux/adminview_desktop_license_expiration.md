---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34fa09356aa244a5c22644b3d73e22b5503e6f2551d7b27ec3e66d985d458fbe
title: Tableau Desktop 라이선스 만료
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33210216a639065e39b42ae254d5c8ac758fbfe1d3af026e54aef44be599eca1
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 라이선스 만료

**참고:** 이 뷰는 서버 관리자만 사용할 수 있습니다.다중 사이트 배포의 서버 뷰에 액세스하려면 사이트 메뉴를 클릭한 다음 **모든 사이트 관리**를 선택합니다.관리 뷰 탐색 방법에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 를 참조하십시오.

Tableau Desktop 라이선스 만료 뷰는 서버 관리자에게 조직에서 만료되거나 유지 관리 갱신이 필요한 Tableau Desktop 라이선스에 대한 정보를 제공합니다.이를 통해 라이선스를 효율적으로 관리할 수 있습니다.이 뷰에서 다음과 같은 질문에 대한 답을 구할 수 있습니다.

- 만료된 한시적 라이선스는 무엇입니까?
- 유지 관리가 만료된 영구 라이선스는 무엇입니까?
- 유지 관리 갱신이 임박한 영구 라이선스는 무엇입니까?

라이선스를 갱신하거나 추가 갱신 정보를 가져오려면 [Tableau 라이선스 갱신 방법](https://www.tableau.com/ko-kr/support/renew)을 참조하십시오.

**참고:** 라이선스 관련 데이터를 가져오려면 Tableau Server로 데이터를 전송하도록 각 Tableau Desktop의 복사본을 구성해야 합니다.이 구성은 설치 시점에 Tableau를 설치하고 구성하는 스크립트 처리나 타사 소프트웨어를 사용하여 수행할 수 있습니다.자세한 내용은 [Tableau Desktop 라이선스 보고 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)을 참조하십시오.  
  
라이선스 데이터를 보려면 Tableau Server에서 Tableau Desktop 라이선스 보고를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Desktop 라이선스 보고 사용 및 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm#enable)을 참조하십시오.

필터:

- **제품 키** - 문자열을 입력하여 라이선스에서 해당 문자열을 포함하는 라이선스만 표시하도록 대시보드를 필터링합니다.예를 들어 TDTD로 시작하는 라이선스만 표시하려면 TDTD를 입력하고 Return 키를 눌러 뷰를 필터링합니다.문자열 다음에 있는 "x" 표시를 클릭하면 필터가 재설정됩니다.
- **부서** - 이 필터를 사용하여 대시보드에 라이선스를 표시할 부서를 제어할 수 있습니다.이 필터는 Tableau Desktop 복사본을 등록할 때 사용한 부서 값을 기반으로 채워집니다.
- **기간** - 이 필터를 사용하여 대시보드에 정보를 표시할 기간을 제어할 수 있습니다.

이 뷰에는 다음과 같은 테이블이 포함되어 있으며, 이러한 테이블은 뷰의 맨 위에서 설정한 필터의 영향을 받습니다.

- What keys have expired maintenance(유지 관리가 만료된 키) - 이 테이블에서는 유지 관리가 만료된 제품 키와 유지 관리를 갱신할 수 있는 6개월의 기간이 마감되는 시점을 나타내는 수직선을 보여 줍니다.키 유지 관리가 만료된 기간이 6개월이 넘은 경우 지원 또는 업그레이드 자격을 얻으려면 새 키를 구매해야 합니다.
- **What term licenses have expired**(만료된 한시적 라이선스) - 만료된 한시적 제품 키를 보여 줍니다.
- What is the maintenance schedule for my keys(내 키에 대한 유지 관리 일정) - 키와 해당 유지 관리 상태를 보여 줍니다.