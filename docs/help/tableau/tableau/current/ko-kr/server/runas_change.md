---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3ab4ad84584a2cfefb047ce2407fa2767a194e9db4ae0846228e0e90b346ea9
title: "'서비스 계정' 서비스 계정 사용 권한 취소"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_change.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_change.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b729a141dee979f6520a5d2596bb4178417ad655baaebf29e80cd99bc316453
description: Revoke permissions from a previous Run As service account.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# '서비스 계정' 서비스 계정 사용 권한 취소

Tableau Server 구성 유틸리티에서 '서비스 계정' 서비스 계정을 변경하면 이전 계정에서 사용 권한이 제거되지 않습니다. 따라서 '서비스 계정' 서비스 계정을 변경한 후 보안을 위해 이전 계정에서 수동으로 사용 권한을 취소하는 것이 좋습니다. 아래의 절차를 수행하여 이전 '서비스 계정' 서비스 계정에서 권한을 취소하십시오.

'서비스 계정' 서비스 계정을 변경했고 조직에서 정방향 프록시 솔루션을 사용하는 경우 로컬 LAN 설정을 새 '서비스 계정' 서비스 계정으로 재구성해야 할 수 있습니다. 자세한 내용은 [정방향 프록시 서버 구성](https://help.tableau.com/current/server/ko-kr/proxy.htm#Configur2)을 참조하십시오.

다음 절차를 수행하려면 관리자 계정으로 Tableau Server 컴퓨터에 로그온해야 합니다.

## 폴더 사용 권한 제거

Tableau Server를 설치하는 위치에 따라 Tableau Server가 Windows 폴더의 사용 권한을 구성합니다. 폴더 사용 권한을 제거하기 전에 [폴더 사용 권한 확인](https://help.tableau.com/current/server/ko-kr/runas_confirm_read_ex.htm)을 검토하여 사용 권한을 제거해야 하는 리소스를 식별합니다. 식별한 각 리소스에 대해 다음 절차를 실행합니다.

1. 각 리소스(드라이브, 폴더, 실행 파일)에 대해 리소스를 마우스 오른쪽 단추로 클릭한 다음 **속성**을 클릭합니다.
2. 리소스 속성 페이지에서 **보안** 탭을 클릭한 다음 **편집**을 클릭하여 사용 권한을 변경합니다.
3. 사용 권한 페이지에서 이전 '서비스 계정' 서비스 계정을 선택한 다음 **제거**를 클릭합니다.
4. **확인**을 클릭합니다.

## 레지스트리 사용 권한 제거

다음 레지스트리 위치에서 이전 '서비스 계정' 서비스 계정을 제거합니다.

- HKEY\_CURRENT\_USER\\Software\\Tableau
- HKEY\_LOCAL\_MACHINE\\Software\\Tableau

**경고**: Windows 레지스트리를 잘못 편집하면 컴퓨터가 손상될 수 있습니다.

1. Windows 실행에서 `regedit`를 입력하고 **확인**을 클릭하여 레지스트리 편집기를 엽니다.
2. 각 레지스트리 디렉터리에서 **Tableau** 폴더를 마우스 오른쪽 단추로 클릭한 다음 **사용 권한**을 클릭합니다.
3. **Tableau에 대한 사용 권한** 페이지에서 이전 '서비스 계정' 서비스 계정을 선택한 다음 **제거**를 클릭합니다.
4. **확인**을 클릭합니다.

## 보안 정책 제거

다음 보안 정책에서 이전 '서비스 계정' 서비스 계정을 제거합니다.

- “서비스로 로그온” 정책
- “로컬 로그온 허용” 정책

1. **시작** > **제어판** > **관리 도구** > **로컬 보안 정책**을 선택합니다.
2. **로컬 보안 정책**에서 **로컬 정책**을 열고 **사용자 권한 할당**을 선택합니다.
3. 각 정책에 대해 다음을 수행합니다.
    1. 정책을 마우스 오른쪽 단추로 클릭하고 **속성**을 선택합니다.
    2. 정책 속성 페이지에서 이전 '서비스 계정' 서비스 계정을 선택한 다음 **제거**를 클릭합니다.
    3. **확인**을 클릭합니다.