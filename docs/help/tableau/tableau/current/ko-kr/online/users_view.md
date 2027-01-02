---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb6ad543f68c4205cca08ac80635f23b345cc3c7c95eef8b0bc5de3637c5330f
title: 사용자 보기, 관리 또는 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/users_view.md
canonical_url: https://help.tableau.com/current/online/ko-kr/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3bd5198dad6f8ac958770d40c4e5937335a9dd8639a2a04bcbbc45aea5390eb
description: View, manage, or remove users on a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 보기, 관리 또는 제거

사이트 관리자는 사용자 추가 및 제거, 사용자가 멤버인 그룹 설정, 사용자의 사이트 역할 설정 등과 같은 사이트 사용자를 관리할 수 있습니다.

사이트의 사용자 보기 및 관리

사이트에 사이트 관리자로 로그인하고 사용자를 선택합니다. 이 페이지에서 다음 중 하나를 수행하여 사용자를 관리할 수 있습니다.

- 그룹 멤버십을 설정하거나, 사이트 역할을 설정하거나, 사이트에서 사용자를 제거할 수 있습니다. 사이트에 SSO(Single Sign-On)를 구성한 경우 선택한 사용자의 인증 유형을 설정할 수 있습니다.
    
    ![동작 메뉴에서 사이트 역할이 하이라이트된 사이트 사용자 목록입니다.](/tableau/current/ko-kr/online/ko-kr/Img/user_site_view_settings_cloud.png)
- 사용자가 소유한 콘텐츠, 구독한 뷰 및 계정 설정과 같은 사용자 관련 세부 정보를 보려면 사용자 이름을 선택합니다.
    
    사용자의 설정 페이지는 사용자 본인이 사이트 관리자로 등록된 사이트의 멤버인 경우에만 사용할 수 있습니다. 계정에서 사용자가 알림을 받는 이메일 주소를 업데이트할 수 있습니다. 이메일 주소는 알림 목적으로만 사용되며 로그인에는 사용되지 않습니다. 보안상의 이유로 단일 사이트의 멤버인 사용자의 이메일 주소만 업데이트할 수 있습니다.

사용자(또는 그룹) 검색

특정 사용자(또는 그룹)를 검색하려면 오른쪽 위의 필터 토글을 사용하여 검색 상자 및 사이트 역할 필터를 표시합니다. 검색 상자 또는 필터를 사용하여 원하는 사용자(또는 그룹)를 찾습니다. 검색 작업에서는 표시 이름 및 사용자 이름 특성이 확인됩니다.

검색 상자에 와일드카드(\*) 문자를 사용할 수 있습니다. 예를 들어 `John*`을 검색하면 _John_으로 시작하는 모든 이름이 반환됩니다.

또한 다음을 수행할 수 있습니다.

- 와일드카드 문자(\*)와 특수 문자를 사용하여 특수 문자가 포함된 이름을 검색할 수 있습니다. 예를 들어 `sync-*` 또는 `*sync-*`을 입력할 수 있습니다.
- 사용자 이름을 필터링할 때 와일드카드 문자(\*)와 AND 또는 OR 조건을 사용할 수 있습니다. 예를 들어 `*aw* AND John*`을 검색하면 사용자 이름에 _aw_가 포함되고 이름이 _John_으로 시작되는 모든 사용자가 반환됩니다.
    - AND 또는 OR이 포함된 와일드카드는 표시 이름이 아닌 사용자 이름을 필터링할 때만 사용할 수 있습니다.
- 발음 구별 부호가 포함된 이름을 검색할 때 정확한 발음 구별 부호를 입력해야 관련된 결과가 반환됩니다. 예를 들어 _José_를 검색하려면 `José`를 입력합니다. `Jose`를 검색하면 결과가 반환되지 않습니다.

![사이트 역할별로 필터링할 수 있는 검색 표시줄과 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/user_view_search.png)

사이트에서 사용자 제거

콘텐츠(예: 프로젝트, 통합 문서, 뷰, 데이터 원본, 모음 또는 데이터 알림)를 소유하지 않는 사용자만 제거할 수 있습니다. 콘텐츠를 소유한 사용자를 제거하려고 하면 사용자의 사이트 역할이 **라이선스 없음**으로 설정되고 사용자는 제거되지 않습니다.

기본값인 모든 사용자 그룹이 로그인 시 사이트 역할 부여를 사용하도록 설정된 경우 사용자 라이선스를 취소하거나 사용자를 제거하기 전에 해당 사용자의 콘텐츠를 다른 사용자에게 다시 할당하거나 제거해야 합니다. 로그인 시 역할 부여에 대한 자세한 내용은 [로그인 시 역할 부여의 영향을 받는 사용자 제거](https://help.tableau.com/current/online/ko-kr/grant_role.htm#remove)를 참조하십시오. 콘텐츠 소유권 변경에 대한 자세한 내용은 [콘텐츠 소유권 관리](https://help.tableau.com/current/online/ko-kr/owner.htm)를 참조하십시오.[콘텐츠 소유권 관리](https://help.tableau.com/current/online/ko-kr/owner.htm)

**참고:** Tableau Server에서 관리자가 사이트에서 사용자를 제거하고 사용자가 해당 사이트에만 속하는 경우 사용자가 서버에서도 삭제됩니다.

1. 사이트에 관리자로 로그인하고 사용자 페이지로 이동합니다. 제거할 하나 이상의 사용자를 선택하고 동작 > 사이트에서 제거를 선택합니다.
    
    ![동작 메뉴가 있는 사이트 사용자 목록입니다.](/tableau/current/ko-kr/online/ko-kr/Img/user_site_remove_server.png)
2. 확인 대화 상자에서 **사용자 제거** 단추를 클릭합니다.