---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33e8a82662a495039852996d17dce304576d6d8d077b077723801bfc7c61ca8d
title: 사이트에 사용자 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/ko-kr/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3fb89e506c9f7fb89f340e6795ffa16cb0e55726465106485ed988416bf7422
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에 사용자 추가

Tableau Cloud에 액세스해야 하는 모든 사용자는 콘텐츠 찾아보기, 게시, 편집 또는 사이트 관리 여부에 상관없이 사용자로 추가되어야 합니다. 관리자는 사용자를 추가할 때 다음 옵션을 사용할 수 있습니다.

- 사용자의 사용자 이름(이메일 주소)을 개별적으로 입력합니다.
- [사용자 가져오기](https://help.tableau.com/current/online/ko-kr/users_import.htm) - [CSV 파일 가져오기 지침](https://help.tableau.com/current/online/ko-kr/csvguidelines.htm)을 사용하여 CSV 파일을 만들고 이 파일을 사용하여 사용자를 가져옵니다.

이 항목의 내용은 사이트 관리자를 대상으로 하며 사이트 수준에서 사용자를 추가하는 방법에 대해 설명합니다. Tableau Cloud Manager에 사용자를 추가하는 Cloud 관리자는 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.

### 사용자 추가

1. Tableau Cloud 사이트에 로그인하고 **사용자**를 선택합니다.
2. 사용자 페이지에서 사용자 추가를 클릭한 다음 사용자 이름으로 사용자 추가를 클릭합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/users_add_online.png)
3. 가져온 사용자가 Tableau Cloud에 로그인할 때 사용할 인증 방법을 선택합니다. 사이트에 인증이 구성되어 있지 않으면 가져온 사용자에게 Tableau 및 MFA 인증 방법이 할당됩니다.
    
    **참고:** 사용자를 추가한 후 언제라도 사용자 페이지로 이동하여 사용자 인증 유형을 변경할 수 있습니다.
4. **사용자 이름 입력** 텍스트 상자에 사용자의 사용자 이름(이메일 주소 형식)을 입력합니다. 둘 이상의 사용자를 추가하는 경우 각 사용자 이름을 세미콜론으로 구분하십시오.
    
    예: _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. 드롭다운 목록에서 사이트 역할을 선택하여 추가할 모든 사용자에게 해당 사이트 역할을 할당합니다.
    
    사이트 역할 정의는 [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm)을 참조하십시오.
6. 사용자 추가를 클릭합니다.

새 사용자의 사용자 이름에 tableau.com의 계정이 이미 연결된 경우에는 사용자에게 해당 계정의 기존 이메일 주소 및 비밀번호를 사용하여 로그인하라는 메시지가 나타납니다.

새 사용자의 사용자 이름에 tableau.com의 계정이 아직 연결되지 않은 경우에는 성, 이름 및 비밀번호를 입력하라는 메시지가 나타납니다.

사용자가 이러한 값을 제공할 때까지 Tableau Cloud 사용자 목록의 해당 사용자 항목에 앞에 마침표가 있는 이메일 주소가 표시됩니다. 예를 들면 다음과 같습니다.

`.snguyen@example.com`

사용자가 로그인하면 항목이 전체 이름을 표시하도록 업데이트됩니다. 예를 들면 다음과 같습니다.

`Susan Nguyen`