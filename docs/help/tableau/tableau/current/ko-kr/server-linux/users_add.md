---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21b26974d5380423409923c8905b5738809b03ecab7f76e584e18bcd2ba27b02
title: Tableau Server에 사용자 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd44cb7a19506f2fc8ac22a7bf39e52e8143f4e3cdea3ead2be17e47ec14cb60
description: Add users to Tableau Server one at a time or in batches.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에 사용자 추가

사용자를 Tableau Server에 한 번에 한 명씩 또는 일괄 처리로 추가 할 수 있습니다. 사용자를 라이선스가 없는 사용자로 서버에 추가한 다음 사이트에 추가하고 사용자를 Tableau Server에 추가할 때 사이트 역할을 할당할 수 있습니다. 또는 사이트에 사용자를 추가하는 동시에 역할을 지정하여 로그인할 수 있게 만들 수 있습니다.

## 시작하기 전에

- Tableau Server에 Active Directory 외부 ID 저장소가 구성된 경우 [외부 ID 저장소가 있는 배포의 사용자 관리](https://help.tableau.com/current/server-linux/ko-kr/users_manage_ad.htm)를 검토하여 다중 도메인, 도메인 이름 지정, NetBIOS 및 Active Directory 사용자 이름 형식이 Tableau 사용자 관리에 영향을 미치는 방식을 이해해야 합니다.
    
    **참고**: 사용자 및 그룹 동기화와 관련하여 LDAP ID 저장소가 구성된 Tableau Server는 Active Directory와 동등합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션에서 원활하게 작동합니다.
- 사용자 기반에 사용할 충분한 수의 사용자 라이선스 및 역할 라이선스가 있는지 확인하십시오. 사용할 라이선스가 없는 사이트 역할에 사용자를 추가하려고 하면 오류가 발생합니다.
- Tableau Server 배포 환경에 사용자 라이선스를 추가하려면 [Tableau 고객 포털](http://customer.tableausoftware.com/)을 방문하여 라이선스 및 해당하는 제품 키를 구매하십시오. 라이선스를 구매한 후 [Tableau Server에 용량 추가](https://help.tableau.com/current/server-linux/ko-kr/capacity_add.htm)를 참조하여 서버를 새 키로 업데이트합니다.
- 이 항목의 단계에서는 개별 사용자를 추가하고 해당 사이트 역할을 할당하는 방법에 대해 설명합니다. 일괄 처리로 사용자를 추가하려면 [사용자 가져오기](https://help.tableau.com/current/server-linux/ko-kr/users_import.htm)를 참조하십시오.

## 서버 수준에서 사용자를 추가하는 경우와 사이트 수준에서 추가하는 경우 비교

단일 사이트 환경에서 서버 관리자가 사용자 페이지에서 사용자를 추가할 수 있습니다.

![Tableau Cloud에 사용자를 추가하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_add_user_ss_list.png)

Tableau Server에 사이트를 추가하면 서버 사용자 페이지(모든 사이트의 모든 서버 사용자가 여기에 나타남)와 사이트 사용자 페이지를 포함한 다중 사이트 서버가 됩니다. 서버 사용자 페이지에는 서버 관리자만 액세스할 수 있으며 사이트 사용자 페이지에는 사이트 관리자와 서버 관리자가 액세스할 수 있습니다.

![Tableau Cloud의 사이트 사용자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_add_user_siteusers.png)

서버 사용자 페이지는 다중 사이트에 사용자를 할당하고, 서버에서 사용자를 삭제하고, 서버가 로컬 인증을 사용 중인 경우 사용자 비밀번호를 재설정할 수 있는 유일한 페이지입니다.

![사용자 추가 옵션이 있는 Tableau Server 사용자 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_addusers1.png)

## 서버에 사용자 추가

사용자 추가 워크플로우는 Tableau Server에 1개 이상의 [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)이 구성되었는지 여부에 따라 달라집니다.

### ID 풀이 구성되지 않음

ID 풀이 구성되지 않은 경우, 즉 Tableau Server에서 Tableau Server 설치 중에 구성된 사용자 프로비저닝 및 인증(일명, 초기 풀(TSM 구성됨))만 사용하는 경우 아래에 설명된 단계에 따라 사용자를 추가합니다.

1. 사이트 메뉴에서 모든 사이트 관리 > 사용자를 선택하고 사용자 추가를 클릭합니다.
    
    사이트에 사용자를 추가하려면 사이트를 선택하고 사용자 페이지로 이동합니다.
    
    ![Tableau Server의 사용자를 추가하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_srv.png)
2. 다음 작업 중 하나를 수행합니다.
    
    - 서버에 **로컬 인증**이 구성된 경우 새 사용자를 클릭하고 사용자 이름을 입력합니다. 로컬 인증에서 사용자 이름 충돌을 방지하는 가장 좋은 방법은 사용자 이름으로 이메일 주소를 제공하는 것입니다. 예를 들어 _jsmith_ 대신 _jsmith@example.com_을 사용합니다.
        
        사용자 이름은 대/소문자를 구분하지 않습니다. 사용자 이름에 허용되지 않는 문자에는 세미콜론(;) 및 콜론(,)이 포함됩니다.
    - 서버에 **Active Directory 인증**이 구성된 경우 Active Directory 사용자를 클릭합니다. Tableau Server가 실행되는 것과 동일한 Active Directory 도메인에서 사용자를 추가하는 경우 서버 도메인이 가정되므로 도메인 없이 AD 사용자 이름을 입력할 수 있습니다.
        
        **참고:** 사용자의 전체 이름을 입력하면 가져오기 프로세스 중에 오류가 발생할 수 있으므로 그렇게 하지 마십시오.
3. 서버가 로컬 인증을 사용하는 경우 다음을 제공합니다.
    
    - 표시 이름 - 사용자의 표시 이름을 입력합니다(예: _John Smith_).
    - 비밀번호 - 사용자의 비밀번호를 입력합니다.
    - 비밀번호 확인 - 비밀번호를 다시 입력합니다.
    - 이메일 - 선택 사항이며 나중에 사용자 프로필 설정에서 추가할 수 있습니다.
    - 선택한 사용자가 서버 관리자임: 사용자가 서버 관리자여야 하는지 여부를 지정합니다.
    - 이름(사이트 멤버십)/사이트 역할: 사용자가 서버 관리자가 아닌 경우 사용자를 0개 이상의 사이트에 할당할 수 있으며, 각 사이트에 대한 사이트 역할도 함께 할당할 수 있습니다. 이 시점에는 사이트 멤버십과 사이트 역할을 선택할 필요가 없습니다. 새 서버 사용자에 대한 사이트 멤버십과 사이트 역할을 지정하지 않으면 해당 사용자가 라이선스 없음 사이트 역할로 서버 사용자로만 추가됩니다. 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
4. 만들기를 클릭합니다.
    
    ![Tableau Server의 새 사용자 추가 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_srv2.png)

### 하나 이상의 ID 풀이 구성됨

사용자를 추가할 때 하나 이상의 ID 풀이 구성되어 있으면 먼저 ID 풀을 선택하거나 Tableau Server 설치 중에 TSM에서 구성된 사용자 프로비저닝 및 인증을 나타내는 초기 풀(TSM 구성됨)을 선택해야 합니다.

1. 사이트 메뉴에서 모든 사이트 관리 > 사용자를 선택하고 사용자 추가 > 새 사용자 만들기를 클릭합니다.
    
    사이트에 사용자를 추가하려면 사이트를 선택하고 사용자 페이지로 이동합니다.
    
    ![Tableau Server의 사용자를 추가하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_srv_create_new_user.png)
2. 새 사용자 추가 대화 상자에서 사용자를 추가할 ID 풀을 선택합니다.
    
    ![초기 풀에서 새로운 사용자를 추가합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_idpool_select.png)
3. 다음 작업 중 하나를 수행합니다.
    
    - 2단계에서 선택한 ID 풀에 LOCAL ID 저장소와 LOCAL 인증이 구성된 경우:
        
        1. 새 사용자 대화 상자의 사용자 이름 텍스트 상자에 사용자 이름을 입력합니다. 로컬 인증에서 사용자 이름 충돌을 방지하는 가장 좋은 방법은 사용자 이름으로 이메일 주소를 제공하는 것입니다. 예를 들어 _jsmith_ 대신 _jsmith@example.com_을 사용합니다.
            
            사용자 이름은 대/소문자를 구분하지 않습니다. 사용자 이름에 허용되지 않는 문자에는 세미콜론(;) 및 콜론(,)이 포함됩니다.
            
            ![새 사용자 추가 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_idpool_local_newuser.png)
        2. 다음 정보를 입력합니다.
            
            - 표시 이름 - 사용자의 표시 이름을 입력합니다(예: _John Smith_).
            - 비밀번호 - 사용자의 비밀번호를 입력합니다.
            - 비밀번호 확인 - 비밀번호를 다시 입력합니다.
            - 이메일(선택 사항) - 선택 사항이며 나중에 사용자 프로필 설정에서 추가할 수 있습니다.
            - 선택한 사용자가 서버 관리자임: 사용자가 서버 관리자여야 하는지 여부를 지정합니다.
            - 사이트 역할: 사용자가 서버 관리자가 아닌 경우 사이트 역할을 할당할 수 있습니다. 이 시점에는 사이트 역할을 선택할 필요가 없습니다. 새 사용자에 대한 사이트 역할을 지정하지 않으면 해당 사용자가 라이선스 없음 사이트 역할로 서버 사용자로만 추가됩니다. 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
        3. 작업을 마치면 사용자 만들기를 클릭합니다.
    - 2단계에서 선택한 ID 풀에 LOCAL ID 저장소와 OIDC 인증이 구성된 경우:
        
        1. 새 사용자 대화 상자의 사용자 이름 텍스트 상자에 사용자 이름을 입력합니다. 로컬 인증에서 사용자 이름 충돌을 방지하는 가장 좋은 방법은 사용자 이름으로 이메일 주소를 제공하는 것입니다. 예를 들어 _jsmith_ 대신 _jsmith@example.com_을 사용합니다.
            
            사용자 이름은 대/소문자를 구분하지 않습니다. 사용자 이름에 허용되지 않는 문자에는 세미콜론(;) 및 콜론(,)이 포함됩니다.
            
            ![새 사용자 추가 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. 다음 정보를 입력합니다.
            
            - 표시 이름 - 사용자의 표시 이름을 입력합니다(예: _John Smith_).
            - 비밀번호 - 사용자의 비밀번호를 입력합니다.
            - 식별자(선택 사항) - 사용자에게 연결할 식별자를 입력합니다. 식별자는 ID 일치 목적으로 사용됩니다. 자세한 내용은 [Tableau의 사용자 이름 및 식별자](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm#usernames_identifiers)을 참조하십시오.
            - 이메일(선택 사항) - 선택 사항이며 나중에 사용자 프로필 설정에서 추가할 수 있습니다.
            - 사이트 및 사이트 역할 - 사용자가 서버 관리자가 아닌 경우 사용자를 0개 이상의 사이트에 할당할 수 있으며, 각 사이트에 대한 사이트 역할도 함께 할당할 수 있습니다. 이 시점에는 사이트 멤버십과 사이트 역할을 선택할 필요가 없습니다. 새 서버 사용자에 대한 사이트 멤버십과 사이트 역할을 지정하지 않으면 해당 사용자가 라이선스 없음 사이트 역할로 서버 사용자로만 추가됩니다. 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
            - 선택한 사용자를 서버 관리자로 만들기 - 사용자가 서버 관리자여야 하는지 여부를 지정합니다.
        3. 작업을 마치면 사용자 만들기를 클릭합니다.
    - 2단계에서 선택한 ID 풀에 ACTIVE\_DIRECTORY 또는 LDAP ID 저장소가 구성된 경우:
        
        1. AD 또는 LDAP 사용자 이름을 도메인 없이 입력합니다. 이 워크플로우는 Tableau Server 설치 중에 TSM에서 Tableau Server를 구성할 때 사용한 동일한 Active Directory 도메인의 사용자를 추가하는 워크플로우입니다. 따라서 서버 도메인이 가정되므로 도메인 없이 AD 또는 LDAP 사용자 이름을 입력하면 됩니다.
            
            **참고:** 사용자의 전체 이름을 입력하면 가져오기 프로세스 중에 오류가 발생할 수 있으므로 그렇게 하지 마십시오.
            
            ![Active Directory에서 사용자를 가져옵니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_adduser_idpool_ad.png)
        2. 작업을 마치면 사용자 가져오기를 클릭합니다.