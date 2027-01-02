---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01ecf501d6f830b7644c920099e6c051b3f6a1a79513f20daf1d5bb441ffb5dd
title: 로그인 기반 라이선스 사용량
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 824eb7e86de71ec423ce903cf43d7249ff649ad0452155890c1e617239624981
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 로그인 기반 라이선스 사용량

**참고:** 이 뷰는 로그인 기반 라이선스 관리가 Tableau Server에서 사용되는 경우 사이트 관리자 및 서버 관리자만 사용할 수 있습니다. 관리 뷰 탐색 방법에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 를 참조하십시오.

서버 관리자는 로그인 기반 라이선스 사용량 뷰를 사용하여 Tableau Cloud 또는 Tableau Server에 대한 로그인 기반 라이선스 활성화 사용량을 확인할 수 있습니다. 로그인 기반 라이선스 사용량 뷰를 통해 라이선스를 효율적으로 관리하고 라이선스 수가 많거나 적은지를 결정할 수 있습니다. 이 뷰에서 다음과 같은 질문에 대한 답을 구할 수 있습니다.

- 회사에서 Tableau Desktop 또는 Tableau Prep Builder 라이선스를 사용하고 있는 사람은 누구입니까?
- Creator 역할이 공유되거나 전송되었습니까?
- 활성화되어서는 안 되는 컴퓨터에서 활성화 작업이 발생했습니까?
- 어떤 호스트에서 활성화가 사용되고 있습니까?
- 어떤 역할이 사용자에게 할당되었습니까?
- 어떤 Tableau 제품이 라이선스를 사용 중입니까?
- 어떤 Tableau 버전이 라이선스를 사용 중입니까?
- Creator 역할이 Tableau Desktop 또는 Tableau Prep Builder를 통해 활성화되었습니까?
- Creator 시트가 활성화되었습니까?
- 사용 중인 Creator 시트 수는 얼마입니까?
- 사용 중이지 않은 Creator 시트 수는 얼마입니까?
- Creator 시트가 마지막으로 사용된 때는 언제입니까?

![로그인 기반 라이선스 관리 사용 보고서의 예입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/lblm_usage_report.png)

로그인 기반 라이선스 사용량 관리 뷰를 사용하는 것뿐만 아니라 Tableau Server 리포지토리의 '작업 그룹' PostgreSQL 데이터베이스에서 로그인 기반 라이선스 사용량 데이터([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) 및 [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor))에 액세스할 수도 있습니다. 이 데이터에 액세스할 수 있으려면 먼저 [Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정](https://help.tableau.com/current/server/ko-kr/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)해야 합니다.

### 필터

보고서 화면에서 시트가 마지막으로 사용된 시간이 표시되도록 기간을 변경하고, 동작을 기준으로 필터링하고, 사용자 이름을 기준으로 필터링하고, 열을 기준으로 정렬할 수 있습니다.

- **기간(일)**. 로그인 기반 라이선스 관리에서 활성화된 클라이언트 사용량 데이터를 볼 기간(일)을 입력합니다. 지난 30일에서 최대 183일 동안의 데이터를 볼 수 있습니다.
- **(전체)**. 뷰에 모든 필터를 적용합니다.
- **활성화됨**. 로그인 기반 라이선스 관리를 사용하여 활성화된 Creator 사용자를 표시합니다.
- **사용 중**. 로그인 기반 라이선스 관리를 사용하여 활성화된 Creator 사용자 중 시트가 사용 중인 사용자를 표시합니다.
- **마지막 사용 날짜**. 로그인 기반 라이선스 관리 클라이언트가 마지막으로 사용된 날짜를 표시합니다.
- **할당되지 않음**. 로그인 기반 라이선스 관리에서 활성화되어 현재 할당되지 않은 Creator 시트를 표시합니다.
- **사용자 이름**. 지정된 사용자가 사용 중인 로그인 기반 라이선스 관리 활성화를 표시합니다.

필터 카드를 마우스오버하면 드롭다운 아이콘이 나타납니다. 이 아이콘을 클릭하여 뷰에 필터와 일치하는 데이터를 포함할지(기본값), 아니면 필터와 일치하는 데이터를 제외할지를 지정합니다.

![값 포함 및 값 제외의 두 가지 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/filter_include_exclude.png)

## **지난 <nn>일 동안 사용된 Creator 시트는 무엇입니까?**

대시보드의 이 영역에는 세 가지 라이선스 유형(활성화됨, 사용 중 및 할당되지 않음)의 목록이 표시됩니다. 활성화됨, 사용 중 또는 할당되지 않음 마크를 마우스오버하면 Tableau 복사본의 등록된 사용자를 비롯한 정보가 제공됩니다. 목록을 정렬하려면 열 머리글을 클릭합니다.

## **지난 <nn>일 동안 사용되지 않은 Creator 시트는 무엇입니까?**

이 대시보드 영역에는 지정된 기간 동안 사용되지 않은 라이선스 목록이 표시됩니다. 시간 표시줄에는 마지막 사용 날짜가 표시됩니다. 마지막 사용 날짜 마크를 마우스오버하면 Tableau 복사본의 등록된 사용자를 비롯한 정보가 제공됩니다.