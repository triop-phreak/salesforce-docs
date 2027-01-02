---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68be878a1db8155395536dd4284266c0b1a9085e8104f3256510f8756bdd5656
title: 연결에 테이블 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a902d1ea44b5ba4e0c5e3527c94939dd6e10dd7213335a3c79dccf6b1f6c020
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 연결에 테이블 추가

테이블 탭에서:

연결에 테이블 추가

**테이블 추가**

옵션을 선택합니다.

- 왼쪽의 **테이블** 아래에서 테이블 이름을 두 번 클릭하거나, 선택해서 오른쪽의 **테이블** 패널로 끌어옵니다. 자격 테이블을 포함합니다(사용 중인 경우).
- ![새 사용자 지정 SQL 단추](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_New_Custom_SQL_btn.png)를 선택하여 사용자 지정 테이블 스키마를 생성하거나, 기존 테이블에서 사용자 지정 SQL로 변환을 선택하여 이를 사용자 지정 SQL의 시작점으로 사용합니다.

![가상 연결 에디터 툴바의 데이터 새로 고침 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconns_refresh_icon.png)을 선택하여 모든 연결에 대한 데이터베이스에서 최신 데이터를 가져옵니다.

**테이블 세부 정보 보기 및 편집**

1. 테이블 탭에서 테이블을 선택합니다.
2. 테이블 세부 정보 섹션에서 열 값을 선택하여 열을 숨기거나 이름을 바꾸거나 데이터 유형을 변경하는 등의 편집을 수행합니다.

테이블에 대한 라이브 또는 추출 모드 선택

개별 테이블을 라이브 또는 추출 모드로 설정합니다.

- 라이브 전용 - 데이터베이스에서 직접 쿼리합니다. (라이브가 기본값입니다.)
- 추출 전용 - 추출한 후 Tableau에 저장합니다.

테이블 아래에서 모드를 변경하려는 테이블을 하나 이상 선택하고 동작을 선택한 다음 라이브로 변경 또는 추출로 변경을 선택합니다.

- 보류 중인 추출 만들기를 선택하여 추출을 만들거나, 생성 후 모든 추출 새로 고침을 선택하여 새로 고칩니다.
- 테이블의 동작 메뉴(...) > 추출 설정을 선택하여 증분 새로 고침용 추출을 구성합니다.
- 연결을 게시한 후 가상 연결 페이지에서 추출 새로 고침 일정을 예약합니다.  
    [추출 예약 항목 읽기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_extract.htm)

테이블 표시 상태 설정

표시 유형 설정/해제를 사용하여 테이블을 사용자에게 표시하거나 숨깁니다.

![확인 표시는 표시함을 의미함](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_check_mark_show.png) 사용자는 테이블 데이터를 볼 수 있습니다. 사용자가 볼 수 있는 데이터를 관리하는 정책을 만듭니다. (사용자가 볼 수 있도록 설정하는 것이 기본값입니다.)

![X는 숨김을 의미함](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_x_hide.png) 사용자는 테이블 데이터를 볼 수 없습니다. 데이터 정책 및 자격 테이블에서 숨겨진 테이블을 사용할 수 있습니다.

테이블 세부 정보 보기

테이블 탭 맨 위에 있는 테이블을 선택하면 아래에 세부 정보가 표시됩니다.

다음 아이콘을 사용하여 표시되는 테이블 정보를 전환합니다.

![태그 아이콘은 열 데이터 유형을 나타냅니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Tag_16px_medium.png) 각 열의 데이터 유형입니다.

![테이블 아이콘은 열 샘플 데이터를 나타냅니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Table_16px_medium.png) 각 열에 대한 샘플 데이터입니다.

![프로필 아이콘은 열 값 범위를 나타냅니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Panes_show_16px_medium.png) 선택한 각 열의 히스토그램에 포함된 값 범위입니다.

**빠른 클립**: 테이블 세부 정보를 봅니다.

Your browser does not support the video tag.

다른 테이블의 열 링크를 보려면 ![테이블 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Table_16px_medium.png)을 선택하여 연결된 키를 확인하면 됩니다. 연결된 키는 데이터베이스에 기본 및 외래 키 정보가 있는 경우에만 표시됩니다.

연결 게시 및 사용 권한 설정

### 초안 저장 또는 연결 게시

작업하는 동안 현재 연결이 초안으로 자동 저장됩니다. 초안을 수동으로 저장하려면 ![저장 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Save_16px_medium.png)을 클릭합니다.

다른 사용자와 새 가상 연결을 공유하려면 이를 게시해야 합니다.

1. 에디터의 오른쪽 위에 있는 ![게시 단추](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_publish_btn.png)을 클릭합니다.
2. 이름 필드에 연결 이름을 입력합니다.
3. 연결을 저장할 프로젝트를 선택합니다.
4. 다음을 클릭합니다. ![게시 단추](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_publish_btn.png)

기존 연결을 편집할 때 현재 게시된 상태의 사용자는 해당 연결을 계속 사용할 수 있습니다.

- 업데이트된 연결을 초안으로 저장하려면 ![저장 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_Save_16px_medium.png)을 클릭합니다.
- 사용자가 업데이트된 연결을 사용할 수 있도록 하려면 다음을 클릭합니다. ![게시 단추](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_publish_btn.png)

### 다른 사람이 연결을 사용할 수 있도록 사용 권한 설정

연결을 게시하면 다른 사용자가 사용할 수 있습니다. 다른 사용자가 사용할 수 있게 하려면 연결 기능을 허용됨으로 설정합니다.

1. 가상 연결로 이동합니다.
2. 동작 메뉴(...)를 열고 사용 권한을 클릭합니다.
3. 모든 사용자에게 연결을 허용하도록 연결 아이콘 아래의 확인란을 선택합니다.
    
    ![사용 권한 규칙 아래의 연결 기능 확인란](/tableau/current/ko-kr/server-linux/ko-kr/Img/ipa_vconn_connect_capability.png)
4. 저장을 클릭합니다.

[게시 및 사용 권한 항목 읽기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_publish_save.htm)

[가상 연결 항목 읽기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_create_conn.htm)

## 관련 작업

[가상 연결 에디터 정보](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_about_editor.htm)

[데이터 정책 정보](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_about_data_policy.htm)

[데이터 정책 만들기 및 테스트](https://help.tableau.com/current/server-linux/ko-kr/ipa_vconn_create_data_policy.htm)

필요한 것을 찾을 수 없으십니까?

[모든 Tableau 도움말](https://www.tableau.com/ko-kr/support/help)을 보려면 온라인으로 이동하십시오.