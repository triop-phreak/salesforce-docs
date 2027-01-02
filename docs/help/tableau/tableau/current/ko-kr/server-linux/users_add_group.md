---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10a0b00d6dcabcee9faa1a5713aa5ad69fb7e7936fea785a9f10fdf9ba7f0c8d
title: 그룹에 사용자 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ae910ee6012a96ea788bc45e68f98011c6bb024fbe5cc9a17fb98b73a420a5a
description: Add users to a group on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 그룹에 사용자 추가

Tableau Server 사용자를 그룹으로 구성하여 보다 간단하게 여러 사용자를 관리할 수 있습니다. 서버에 그룹을 만들거나 Active Directory에서 그룹을 가져올 수 있습니다.

Active Directory와 같은 [외부 ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm#external)를 사용하여 사용자를 관리하는 경우 외부 ID 저장소 자체를 통해 그룹에 사용자를 추가합니다. 사용자가 외부 ID 저장소의 그룹에 추가되면 Tableau Server는 외부 ID 저장소의 사용자 그룹을 Tableau Server의 사용자 그룹과 동기화하여 해당 사용자를 업데이트할 수 있습니다.

예를 들어 Active Directory 그룹 멤버 자격을 최신 상태로 유지하려면 다음을 검토하는 것이 좋습니다.

- 사이트 관리자는 필요 시 사이트에서 선택한 그룹을 동기화할 수 있습니다. 자세한 내용은 [사이트에서 Active Directory 그룹 동기화](https://help.tableau.com/current/server-linux/ko-kr/groups_create_adsync.htm)를 참조하십시오.
- 서버 관리자는 일정에 따라 또는 필요 시 서버에서 모든 Active Directory 그룹을 동기화할 수 있습니다. 자세한 내용은 [서버에서 모든 Active Directory 그룹 동기화](https://help.tableau.com/current/server-linux/ko-kr/groups_globalsync.htm)를 참조하십시오.

**참고:**

- 사용자 및 그룹 동기화와 관련하여 LDAP ID 저장소가 구성된 Tableau Server는 Active Directory와 동등합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션에서 원활하게 작동합니다. ID 풀이 구성되어 있으면 ID 풀에 그룹을 추가할 수 없습니다.
- [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)에 그룹을 추가하는 것은 지원되지 않습니다. ID 풀에는 개별 사용자만 추가할 수 있습니다.

[로컬 ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm#local)로 사용자를 관리하는 경우 아래 설명된 절차에 따라 사용자를 그룹에 추가합니다.

그룹에 사용자를 추가하려면 그룹이 이미 존재해야 합니다.

## 그룹에 사용자 추가(사용자 페이지)

1. 사이트에서 **사용자**를 클릭합니다.
2. 그룹에 추가하려는 사용자를 선택한 다음 **동작** > 그룹 멤버 자격을 클릭합니다.
    
    ![표시 이름이 있는 사용자 목록으로, 이 중 두 개는 그룹 동작의 일부로 선택됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users7.png)
3. 그룹 멤버 자격 대화 상자에서 그룹을 선택한 다음 **저장**을 클릭합니다.

## 그룹에 사용자 추가(그룹 페이지)

1. 사이트에서 **그룹**을 클릭한 다음 그룹 이름을 클릭합니다.
    
    ![선택할 수 있는 확인란이 있는 그룹 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/groups_addusers_group.png)
2. 그룹 페이지에서 **사용자 추가**를 클릭합니다.
    
    ![사용자 추가 단추가 표시된 그룹 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/groups_addusers.png)
3. 사용자 추가 대화 상자에서 추가할 사용자를 선택한 다음 **사용자 추가**를 클릭합니다.