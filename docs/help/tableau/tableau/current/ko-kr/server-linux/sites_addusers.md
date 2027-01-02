---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b487bbd88119a7ce0ff693950017fa7605ae12df309deabbdaf4451775923593
title: 사이트에 사용자 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1281d428cb1dc627657776a8dcb3f45e9845a9b169c11066c78753e7701365de
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에 사용자 추가

Tableau Server에 액세스해야 하는 모든 사용자는 콘텐츠 찾아보기, 게시, 편집 또는 사이트 관리 여부에 상관없이 사용자로 추가되어야 합니다. 관리자는 사용자를 추가할 때 다음 옵션을 사용할 수 있습니다.

- 이 문서의 나중에 설명되어 있는 대로 로컬 사용자 계정 또는 Active Directory의 사용자 계정을 추가합니다.
    
    Active Directory 그룹을 가져와 사용자를 추가할 수도 있습니다. [Active Directory를 통해 그룹 만들기](https://help.tableau.com/current/server-linux/ko-kr/groups_create_ad.htm)를 참조하십시오.
    
    Linux 기반 Tableau Server의 경우 모든 외부 디렉터리 통신은 LDAP ID 저장소에서 구성되고 관리됩니다. 사용자 및 그룹 동기화와 관련하여 LDAP ID 저장소가 구성된 Tableau Server는 Active Directory와 동등합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션에서 원활하게 작동합니다.
- [사용자 가져오기](https://help.tableau.com/current/server-linux/ko-kr/users_import.htm) - [CSV 파일 가져오기 지침](https://help.tableau.com/current/server-linux/ko-kr/csvguidelines.htm)을 사용하여 CSV 파일을 만들고 이 파일을 사용하여 사용자를 가져옵니다.

## 사용자 관리에 대한 사이트 관리자 액세스

사이트 관리자는 기본적으로 사이트에 사용자를 추가하고 사이트에서 사용자를 제거할 수 있습니다. 서버 관리자는 서버 관리자만 사이트 사용자를 관리할 수 있도록 사이트의 설정 페이지에서 해당 기능을 취소할 수 있습니다.

> [!TIP]
> 
> **팁**: 관리자 프로필은 콘텐츠 액세스 권한을 늘리지 않고도 비관리자 자격의 사용자에게 사용자 및 그룹 관리와 관련된 특정 기능을 부여합니다.

사이트 관리자는 사용자가 멤버로 속한 모든 사이트에 대한 액세스 권한이 있는 경우에만 기존 로컬 사용자 계정을 편집할 수 있습니다. 예를 들어 사용자1이 사이트 A와 B의 멤버인 경우 사이트 B에서만 관리자인 관리자는 사용자1의 전체 이름을 편집하거나 비밀번호를 재설정할 수 없습니다.

**참고:** 로컬 인증을 사용할 때 사이트 관리자가 사용자 추가 및 제거 작업을 수행할 수 있으면 사용자 이름이 Tableau Server의 모든 사이트에서 사용자로 구성되어 있음을 알 수 있습니다.

## 사이트에 로컬 사용자 추가

1. Tableau Server에 관리자로 로그인하고 해당하는 경우 사이트를 선택합니다.
2. 사용자를 선택합니다. 사용자 페이지에서 사용자 추가를 클릭한 다음 새 사용자 만들기를 클릭합니다.
    
    ![새로운 사용자를 추가하거나 CSV 파일에서 사용자를 가져오기 위한 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users1_local.png)
3. 사용자 이름을 입력합니다. 로컬 인증을 사용하는 경우 사용자 이름의 이메일 주소를 사용하는 것이 사용자 이름 충돌을 방지하기 위한 가장 좋은 방법입니다(예: _lrodriguez_ 대신 _lrodriguez@example.com_).
    
    ![새로운 사용자 계정 만들기 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users2_local.png)
    
    사용자 이름은 대/소문자를 구분하지 않습니다. 사용자 이름에 허용되지 않는 문자에는 세미콜론(;) 및 콜론(:)이 포함됩니다.
    
    또한 다음 필드에 정보를 입력합니다.
    
    - 표시 이름 - 사용자의 표시 이름을 입력합니다(예: _Laura Rodriguez_).
    - 비밀번호 - 사용자의 비밀번호를 입력합니다.
    - 비밀번호 확인 - 비밀번호를 다시 입력합니다.
    - 이메일 - 선택 사항이며 나중에 사용자 프로필 설정에서 추가할 수 있습니다.
4. 사이트 역할을 선택합니다.
    
    사이트 역할 정의는 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
5. 사용자 만들기를 클릭합니다.

## 사이트에 Active Directory 사용자 추가

사용자를 사이트에 추가하기 전에 [외부 ID 저장소가 있는 배포의 사용자 관리](https://help.tableau.com/current/server-linux/ko-kr/users_manage_ad.htm)를 검토하여 여러 도메인, 도메인 이름 지정, NetBIOS 및 Active Directory 사용자 이름 형식이 Tableau 사용자 관리에 미치는 영향을 확인하십시오.

1. 사이트에서 사용자를 클릭하고 사용자 추가를 클릭한 다음 Active Directory 사용자를 클릭합니다.
    
    ![사이트에 사용자를 추가하는 방법을 선택하는 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_site_add_AD.png)
2. 하나 이상의 사용자 이름(세미콜론으로 구분)을 입력합니다.
    
    예: _tdavis; jjohnson; hwilson_
    
    서버가 실행 중인 것과 동일한 Active Directory 도메인의 사용자를 추가하는 경우 도메인 없이 AD 사용자 이름만 입력하면 됩니다. 서버 도메인은 추정됩니다.
    
    **참고**: 이 필드에 사용자의 전체 이름을 입력하면 가져오기 프로세스 중에 오류가 발생할 수 있으므로 그렇게 하지 마십시오.
3. 사이트 역할을 선택합니다.
    
    사이트 역할 정의는 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.
4. 사용자 가져오기를 클릭합니다.

## 로컬 사용자 제거

1. Tableau Server에 관리자로 로그인하고 사이트를 선택한 다음 사용자 페이지를 엽니다.
2. 사용자 이름 옆의 확인란을 선택하고 작업 메뉴에서 제거를 선택합니다.
    
    사용자가 현재 사이트에만 멤버로 속하고 소유한 콘텐츠가 없는 경우 서버에서 사용자가 제거됩니다.
    
    현재 사이트에서 제거하는 사용자가 서버에 있는 다른 사이트의 멤버인 경우 이러한 사이트에서는 해당 사용자의 상태가 변경되지 않습니다.

## 관련 정보

- 사이트 제휴 없이 [Tableau Server에 사용자 추가](https://help.tableau.com/current/server-linux/ko-kr/users_add.htm)할 수도 있습니다.
- 사용자 기반 라이선스를 활성화하지 않고 Tableau Server를 2018.1 이전 버전에서 2018.1 이상 버전으로 업그레이드하면 2018.1 이전 서버 버전에서 Viewer(뷰어) 사이트 역할이 할당된 사용자가 영향을 받습니다.
    
    자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm#User-based)의 “사용자 기반 라이선스” 섹션과 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm)을 참조하십시오.