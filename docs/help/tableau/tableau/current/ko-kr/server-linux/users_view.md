---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ec11b791eba37c30e65134ffb57900f85a90e2d51984483a9b169af8df6c454
title: 사용자 보기, 관리 또는 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d3e554bb1b6848232c62865b9210b357afc4d53bc6fb525290922afb16877e8
description: View, manage, or remove users on a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 보기, 관리 또는 제거

서버 관리자는 사용자 추가 및 제거, 사용자가 멤버인 그룹 설정, 사용자의 사이트 역할 설정 등과 같은 사이트 사용자를 관리할 수 있습니다. 서버 관리자는 모든 사이트 페이지에서 한 번에 여러 사이트의 사용자를 관리할 수 있습니다.

> [!TIP]
> 
> **팁**: [관리자 프로필](https://help.tableau.com/current/server-linux/ko-kr/admin_profiles.htm)은 콘텐츠 액세스 권한을 늘리지 않고도 비관리자 자격의 사용자에게 사용자 및 그룹 관리와 관련된 특정 기능을 부여합니다.

사이트의 사용자 보기 및 관리

사이트에 서버 관리자 또는 충분한 기능의 관리자 프로필을 보유한 사용자로 로그인하고 사용자를 선택합니다. 이 페이지에서 다음 중 하나를 수행하여 사용자를 관리할 수 있습니다.

- 그룹 멤버십을 설정하거나, 사이트 역할을 설정하거나, 사이트에서 사용자를 제거할 수 있습니다. 사이트에 SAML SSO(Single Sign-On)를 구성한 경우 선택한 사용자의 인증 유형을 설정할 수 있습니다. 서버에 비밀번호 정책 및 계정 액세스 잠금이 구성된 경우 사용자의 잠긴 계정에 대한 액세스를 잠금 해제할 수 있습니다. 서버에 1개 이상의 [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)이 구성되어 있는 경우 사용자를 추가하거나 제거할 수 있습니다.
    
    ![동작 메뉴가 있는 사이트 사용자 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/user_site_remove_server.png)
- 사용자가 소유한 콘텐츠, 구독한 뷰 및 계정 설정과 같은 사용자 관련 세부 정보를 보려면 사용자 이름을 선택합니다.
    
    사용자 설정 페이지는 다음 조건이 충족되는 경우 사용할 수 있습니다.
    
    - 사용자가 사이트 관리자가 제어하는 사이트의 멤버입니다.
    - 사이트 관리자는 기본적으로 사용자를 관리할 수 있습니다. Tableau Server 관리자는 사이트 관리자의 이 액세스 권한을 변경할 수 있습니다.
    
    ![동작이 하이라이트된 사용자 프로필입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/user_site_view_settings2.png)
    
    서버에서 내부 사용자 관리 시스템(로컬 인증)을 사용하도록 구성된 경우 사용자를 추가한 후 사용자의 **표시 이름**, 이메일 및 **암호**를 편집할 수 있습니다. 변경할 내용이 많은 경우에는 CSV 파일에서 가져오는 것이 더 간단합니다. 자세한 내용은 [사용자 가져오기](https://help.tableau.com/current/server-linux/ko-kr/users_import.htm) 및 [CSV 파일 가져오기 지침](https://help.tableau.com/current/server-linux/ko-kr/csvguidelines.htm)을 참조하십시오.

서버 사용자 보기 및 편집

Tableau Server에 서버 관리자로 로그인합니다. 사이트 메뉴에서 모든 사이트 관리를 선택한 다음 사용자를 선택합니다.

사용자의 사이트 멤버십 관리

기본적으로 서버 및 사이트 관리자 또는 충분한 기능의 관리자 프로필을 보유한 사용자는 개별 사이트 수준에서 사용자를 관리할 수 있습니다. 또한 서버 관리자는 다중 사이트에서 사용자 및 해당 사이트 역할을 관리할 수 있습니다. 이 작업은 모든 사이트 수준(서버 수준)에서 수행합니다.

1. 사이트 메뉴에서 **모든 사이트 관리**를 선택한 다음 사용자를 선택합니다.
2. 서버 사용자 페이지에서 사용자 옆의 확인란을 선택한 다음 동작 > 사이트 멤버십을 선택합니다.
3. 하나 이상의 사이트와 각 사이트에 대한 사이트 역할을 선택한 다음 저장을 클릭합니다.

사용자(또는 그룹 또는 사이트) 검색

특정 사용자(또는 그룹 또는 사이트)를 검색하려면 오른쪽 위의 필터 토글을 사용하여 검색 상자 및 사이트 역할 필터를 표시합니다. 검색 상자 또는 필터를 사용하여 원하는 사용자(또는 그룹 또는 사이트)를 찾습니다. 검색 작업에서는 표시 이름 및 사용자 이름 특성이 확인됩니다.

검색 상자에 와일드카드(\*) 문자를 사용할 수 있습니다. 예를 들어 `John*`을 검색하면 _John_으로 시작하는 모든 이름이 반환됩니다.

또한 다음을 고려해야 합니다.

- Tableau Server 2021.4.1부터 와일드카드 문자(\*)와 특수 문자를 사용하여 특수 문자가 포함된 이름을 검색할 수 있습니다. 예를 들어 `sync-*` 또는 `*sync-*`을 입력할 수 있습니다.
- Tableau Server 2022.1.13부터 발음 구별 부호가 포함된 이름을 검색할 때 정확한 발음 구별 부호를 입력해야 관련된 결과가 반환됩니다. 예를 들어 _José_를 검색하려면 `José`를 입력합니다. `Jose`를 검색하면 결과가 반환되지 않습니다.
- Tableau Server 2022.3.5부터 사용자 이름을 필터링할 때 와일드카드 문자(\*)와 AND 또는 OR 조건을 사용할 수 있습니다. 예를 들어 `*aw* AND John*`을 검색하면 사용자 이름에 _aw_가 포함되고 이름이 _John_으로 시작되는 모든 사용자가 반환됩니다.
    - AND 또는 OR이 포함된 와일드카드는 표시 이름이 아닌 사용자 이름을 필터링할 때만 사용할 수 있습니다.

![사이트 역할별로 필터링할 수 있는 검색 표시줄과 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/user_view_search.png)

사이트에서 사용자 제거

콘텐츠(예: 프로젝트, 통합 문서, 뷰, 데이터 원본, 모음 또는 데이터 알림)를 소유하지 않는 사용자만 제거할 수 있습니다. 콘텐츠를 소유한 사용자를 제거하려고 하면 사용자의 사이트 역할이 **라이선스 없음**으로 설정되고 사용자는 제거되지 않습니다.

기본값인 모든 사용자 그룹이 로그인 시 사이트 역할 부여를 사용하도록 설정된 경우 사용자 라이선스를 취소하거나 사용자를 제거하기 전에 해당 사용자의 콘텐츠를 다른 사용자에게 다시 할당하거나 제거해야 합니다. 로그인 시 역할 부여에 대한 자세한 내용은 [로그인 시 역할 부여의 영향을 받는 사용자 제거](https://help.tableau.com/current/server-linux/ko-kr/grant_role.htm#remove)를 참조하십시오. 콘텐츠 소유권 변경에 대한 자세한 내용은 [콘텐츠 소유권 관리](https://help.tableau.com/current/server-linux/ko-kr/owner.htm)를 참조하십시오.[콘텐츠 소유권 관리](https://help.tableau.com/current/server-linux/ko-kr/owner.htm)

**참고:** Tableau Server에서 관리자가 사이트에서 사용자를 제거하고 사용자가 해당 사이트에만 속하는 경우 사용자가 서버에서도 삭제됩니다.

1. 사이트에 관리자 또는 충분한 기능의 관리자 프로필을 보유한 사용자로 로그인하고 사용자 페이지로 이동합니다. 제거할 하나 이상의 사용자를 선택하고 동작 > 사이트에서 제거를 선택합니다.
    
    ![동작 메뉴가 있는 사이트 사용자 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/user_site_remove_server.png)
2. 확인 대화 상자에서 **사용자 제거** 단추를 클릭합니다.

서버에서 사용자 제거

콘텐츠(프로젝트, 통합 문서, 뷰 또는 데이터 원본)를 소유하지 않는 사용자만 제거할 수 있습니다. 콘텐츠를 소유한 사용자를 제거하려고 하면 사용자의 사이트 역할이 라이선스 없음으로 설정되고 사용자는 제거되지 않습니다.

사용자가 여러 사이트의 멤버이고 해당 사이트 중 하나 이상에서 콘텐츠를 소유하는 경우 콘텐츠를 소유하지 않는 사이트에서 사용자가 제거됩니다. 콘텐츠를 소유하는 사이트에서는 사용자가 멤버로 유지되지만 라이선스 없음 사이트 역할로 수준이 내려갑니다.

1. 사이트 메뉴에서 모든 사이트 관리를 클릭한 다음 사용자를 클릭합니다. 단일 사이트 환경에서는 사용자를 클릭합니다.
    
    삭제할 하나 이상의 사용자를 선택하고 동작 > 삭제를 클릭합니다.
    
    ![Tableau Server에서 사용자를 삭제하는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/user_srvr_delete.png)
2. 확인 대화 상자에서 **삭제**를 클릭합니다.

단일 사이트 사용자의 암호 변경

단일 사이트에 대한 멤버십이 있는 사용자의 암호를 변경하려면 Tableau Server에 사이트 관리자나 서버 관리자 또는 충분한 기능의 관리자 프로필을 보유한 사용자로 로그인합니다.

1. 메뉴에서 올바른 사이트가 선택되었는지 확인합니다.
2. 사용자를 클릭합니다.
3. 사용자의 표시 이름을 클릭합니다.
4. 설정을 클릭합니다.
5. 암호 변경 링크를 클릭하고 암호를 편집한 다음 암호 저장을 클릭합니다.
    
    ![사용자 설정에서 비밀번호 변경 링크를 클릭합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_change_password.png)

여러 사이트 사용자의 암호 변경

여러 사이트에 대한 멤버십이 있는 사용자의 암호를 변경하려면 Tableau Server에 서버 관리자로 로그인합니다.

1. 사이트 메뉴에서 모든 사이트 관리를 클릭합니다.
2. 사용자를 클릭합니다.
3. 사용자의 표시 이름을 클릭합니다.
4. 암호 변경 링크를 클릭하고 암호를 편집한 다음 암호 저장을 클릭합니다.
    
    ![비밀번호를 변경하는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_change_password2.png)