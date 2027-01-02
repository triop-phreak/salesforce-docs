---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c31f15c679b316f6719c5dbb2d72f220b7d321e92e2548641769a4331e025c5f
title: 로그인 시 역할 부여(로그인 시 라이선스 부여)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/ko-kr/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 751c71e2ac637caff03f5aa7720e8c76f3182e3ae1acba99cfbbe7d7ee42eeab
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 로그인 시 라이선스 부여

로그인 시 라이선스 부여(로그인 시 역할 부여)를 사용하면 라이선스가 없는 특정 그룹의 사용자가 Tableau 사이트에 로그인할 때 라이선스를 부여할 수 있습니다. 이 기능을 사용하면 관리자의 라이선스 프로비저닝이 간소화되고 Tableau를 사용하기 전에 사용자가 라이선스를 요청할 필요가 없습니다.

사이트 역할 기능 및 최소 사이트 역할에 대한 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm)을 참조하십시오.

예를 들어 회사의 Marketing 그룹에 100명의 직원이 있지만 25명의 멤버만 Tableau Cloud에 액세스하면 된다고 가정합니다. Tableau Cloud 사이트 관리자는 어떤 25명에게 Tableau가 필요한지 잘 모릅니다. 관리자는 최소 사이트 역할이 Explorer인 Marketing 사용자 그룹을 만들고 로그인 시 역할 부여를 선택한 다음 100명의 Marketing 멤버 모두를 그룹에 추가할 수 있습니다. 전체 그룹에 라이선스를 프로비저닝하는 대신 Marketing 그룹에 속한 25명의 Tableau 사용자가 Tableau Cloud 사이트에 로그인할 때 Explorer 라이선스가 프로비저닝됩니다. Tableau Cloud가 필요하지 않은 사용자는 로그인하지 않는 한 라이선스가 없는 상태로 유지됩니다.

**참고**: 관련 이점과 최상의 방법에 대한 자세한 내용은 데이터 기반 조직을 위한 Tableau의 계획 수립 도구인 Tableau Blueprint에서 [로그인 시 역할 부여(영문)](https://help.tableau.com/current/blueprint/ko-kr/bp_license_management.htm#grant-role-on-sign-in)를 참조하십시오.

## 로그인 시 역할 부여 활성화

새 그룹이나 기존 그룹에서 로그인 시 역할 부여를 사용하도록 설정할 수 있습니다. 다음 단계에서는 로그인 시 역할 부여를 사용하여 라이선스를 받을 자격이 있지만 아직 라이선스가 없는 새 사용자를 추가하는 방법을 안내합니다. 예를 들어 회사에 자격이 있는 사용자가 많지만 Tableau 라이선스가 제한되어 있는 경우 이 단계를 사용할 수 있습니다.

1. 사이트에서 새 그룹을 추가합니다.
    
    1. 왼쪽 탐색 패널에서 **그룹**을 클릭한 다음 새 그룹을 클릭합니다.
    2. 그룹 이름을 입력합니다.
        
        ![그룹 이름, 주문형 액세스 및 라이선스가 있는 사용자에 대한 옵션이 있는 새 그룹 양식입니다.](/tableau/current/ko-kr/online/ko-kr/Img/online_new_group.png)
    3. 사이트에 [usage-based model](https://help.tableau.com/current/online/ko-kr/license_product_keys.htm#embedded-analytics-usagebased-license-model) 라이선스가 있는 경우 필요에 따라 주문형 액세스 허용 확인란을 선택합니다.
        
        자세한 내용은 [직접 신뢰를 통해 연결된 앱을 사용하는 주문형 액세스](https://help.tableau.com/current/online/ko-kr/connected_apps_direct.htm) 또는 [OAuth 2.0 신뢰를 통해 연결된 앱을 사용하는 주문형 액세스](https://help.tableau.com/current/online/ko-kr/connected_apps_eas.htm) 중 하나를 참조하십시오.
    4. 로그인 시 역할 부여를 선택하고 그룹에 대한 최소 사이트 역할을 선택합니다. 이 설정은 라이선스 및 사이트 역할이 이 Tableau Cloud 사이트에 로그인하는 그룹 사용자에게만 프로비저닝된다는 의미입니다.
    5. 만들기를 클릭합니다.
2. 사용자의 사용자 이름(이메일 주소 형식)을 개별적으로 입력하여 사이트에 사용자를 추가하거나 CSV 파일을 사용하여 사용자를 일괄 가져옵니다.
    
    사용자를 일괄적으로 추가하는 경우에는 [CSV 파일 가져오기 지침](https://help.tableau.com/current/online/ko-kr/csvguidelines.htm)을 사용하여 만든 CSV 파일을 통해 [사용자 가져오기](https://help.tableau.com/current/online/ko-kr/users_import.htm)에 설명된 단계를 따르십시오.
    
    ![사이트 관리자는 사용자를 이메일로 추가하거나 파일에서 가져올 수 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/users_add_online.png)
    
    사용자 이름으로 사용자를 추가하는 경우 다음을 수행하십시오.
    
    1. 사용자 페이지에서 사용자 추가 단추를 클릭합니다.
    2. 사용자 이름을 이메일 주소 형식으로 입력하십시오. 사용자를 할당할 때 Google, OIDC, SAML 또는 Salesforce 인증을 사용하는 것에 대한 자세한 내용은 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm)를 참조하십시오.
        
        둘 이상의 사용자를 추가하는 경우 사용자 이름을 세미콜론(;)으로 구분하십시오.
        
        예: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. 해당 사용자의 사이트 역할을 라이선스 없음으로 설정합니다.
    4. 사용자 추가를 클릭합니다.
3. 이러한 라이선스가 없는 새 사용자를 새 그룹에 추가합니다.
    
    - 왼쪽 탐색 패널에서 **그룹**을 클릭한 다음 그룹의 이름을 클릭합니다.
    - 그룹 페이지에서 **사용자 추가**를 클릭합니다.
        
        ![사용자 추가 단추가 표시된 그룹 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/groups_addusers.png)
    - 추가할 사용자를 선택한 다음 **사용자 추가**를 클릭합니다.

자세한 내용은 [그룹 만들기와 그룹에 사용자 추가](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm)를 참조하십시오.

## 로그인 시 역할 부여로 사용자 역할 수정

사용자가 로그인 시 역할 부여를 사용하는 그룹의 일부인 경우 해당 사용자 역할은 로그인 여부에 관계없이 해당 그룹에 대해 설정된 최소 사이트 역할보다 낮은 역할로 다운그레이드하거나 라이선스 없음으로 설정할 수 없습니다. 그러나 관리자는 사용자의 사이트 역할을 수동으로 업그레이드할 수 있습니다.

사용자의 사이트 역할을 다운그레이드하거나 사이트에서 사용자의 라이선스를 취소하려면 로그인 시 역할 부여를 사용하는 그룹에서 사용자를 제거합니다.

[최종 사용자 사용권 계약](https://mkt.tableau.com/legal/tableau_eula.pdf)의 조건에 따라 인증된 사용자 기준으로 부여된 라이선스는 새 사용자에게 영구적으로 재할당될 수 있습니다. 사용자는 더 높은 수준의 역할에서 서버 소프트웨어에 대한 액세스를 영구적으로 중단하는 경우에만 더 낮은 수준의 사이트 역할(라이선스 없음 포함)로 다운그레이드될 수 있습니다.

## 로그인 시 역할 부여의 영향을 받는 사용자 제거

사용자가 콘텐츠를 소유하지 않은 경우에만 사이트에서 사용자를 제거할 수 있습니다. 콘텐츠를 소유한 사용자를 제거하려고 하면 사용자의 사이트 역할이 라이선스 없음으로 설정되고 모든 그룹에서 제거되지만 사용자가 사이트에서 제거되지는 않습니다. 콘텐츠 소유자를 제거하려면 사이트 역할 부여를 사용하도록 설정된 그룹에서 소유자를 제거하거나 콘텐츠 소유권을 다른 사용자에게 다시 할당합니다. 자세한 내용은 [사용자 보기, 관리 또는 제거](https://help.tableau.com/current/online/ko-kr/users_view.htm) 도움말 항목의 '사이트에서 사용자 제거'를 참조하십시오.

기본값인 모든 사용자 그룹이 사이트 역할 부여를 사용하도록 설정된 경우 콘텐츠를 소유 한 사용자를 사이트에서 제거하거나 라이선스를 취소할 수 없습니다. 이러한 사용자를 제거하거나 라이선스를 취소하려면 콘텐츠 소유권을 다른 사용자에게 다시 할당한 다음 사용자를 제거하거나 라이선스를 취소합니다.

Tableau REST API를 사용하여 통합 문서의 콘텐츠 소유권을 다시 할당할 수 있습니다. 자세한 내용은 REST API 도움말에서 [통합 문서 업데이트(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) 메서드를 참조하십시오. REST API를 사용하여 사이트에서 사용자를 제거하고 콘텐츠 소유권을 다른 사용자에게 이전할 수도 있습니다. 자세한 내용은 REST API 도움말에서 [사이트에서 사용자 제거(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) 메서드를 참조하십시오.

Tableau Cloud에서 콘텐츠 소유권을 다시 할당하는 방법에 대한 자세한 내용은 [콘텐츠 소유권 관리](https://help.tableau.com/current/online/ko-kr/owner.htm#change-the-owner-of-a-content-resource)를 참조하십시오.