---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73e8d7b3b4c3ee63ebbb92e136d0f0f484d43f99672bc4d35cfeee987a81551f
title: RMT(Tableau Resource Monitoring Tool)에서 사용자 및 인증 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4aed03ac8313b326092fd93b7f02a05de8b968f6351b2df6f489e36f57967c51
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT(Tableau Resource Monitoring Tool)에서 사용자 및 인증 관리

RMT를 설치할 때 구성 중에 관리자 사용자를 만들 수 있습니다. 이 사용자에게는 RMT 서버에서 모든 작업을 수행할 수 있는 사용 권한이 부여됩니다. 나중에 다른 사용자를 추가하고 RMT와 관련하여 수행할 수 있는 작업을 지정할 수 있습니다.

## 로컬 사용자 추가

RMT에 사용자를 추가하려면 Admin(관리) 메뉴를 클릭하고 Users(사용자)(환경을 구성하지 않은 경우 이 옵션을 사용하지 못할 수 있음)를 선택합니다.

Resource Monitoring Tool에서 새 사용자를 추가하려면:

1. **Admin** 메뉴에서 Users을 선택합니다.
2. New User를 클릭합니다.
3. 사용자 이름, 비밀번호를 제공하고 서버 역할을 적용합니다.
4. Save를 클릭합니다.

## 위임된 사용자 추가

버전 2023.1부터 RMT에 로컬로 저장된 개별 비밀번호를 사용하는 대신 도메인 계정 자격 증명을 사용하여 사용자를 인증할 수 있습니다. 위임된 인증이 구성된 사용자가 RMT에 로그인하면 RMT가 사용자와 사용자가 입력한 비밀번호를 컴퓨터 OS(운영 체제)로 전달하여 확인합니다.

**참고:** 버전 2025.2부터 위임된 인증에 PAM 인증을 사용할 수 있습니다. 자세한 내용은 [RMT(Tableau Resource Monitoring Tool)의 PAM 기반 인증](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-authentication-PAM.htm)을 참조하십시오.

Resource Monitoring Tool에서 위임된 새 사용자를 추가하려면:

1. **Admin** 메뉴에서 Users을 선택합니다.
2. New User를 클릭합니다. 기본값은 로컬 사용자입니다.
3. Operating System (Delegated)(운영 체제(위임됨))을 선택합니다.
4. Username(사용자 이름)을 제공합니다.
    
    사용자 이름_만_ 입력해야 합니다. 도메인을 포함하지 마십시오.
    
    RMT에 로그인할 때 사용자는 표준 네트워크 비밀번호를 입력하게 됩니다. 그러면 OS가 이를 확인합니다.
5. 사용자에게 지정할 서버 역할을 선택합니다. 서버 역할에 대한 자세한 내용은 아래를 참조하십시오.
6. Save를 클릭합니다.

## 사용자 인증 변경

버전 2023.1.0 이상에서는 기존 사용자의 인증 유형을 변경할 수 있습니다. 기존 사용자의 인증을 변경하려면:

1. Edit(편집) 아이콘을 클릭합니다.
2. 원하는 Authentication Mode(인증 모드)를 선택합니다.
    - Operating System (Delegated)(운영 체제(위임됨)) 모드로 변경하는 경우 도메인 없이 사용자 이름만 입력하면 됩니다. 사용자는 로그인 시 자신의 비밀번호를 제공하게 됩니다. RMT에 저장된 기존 비밀번호는 삭제되어 복원할 수 없습니다.
    - RMT (Local)(RMT(로컬)) 모드로 변경하는 경우 사용자 이름과 비밀번호를 입력해야 합니다. 이는 RMT에 로컬로 저장됩니다.
3. 사용자에 대해 선택된 Server Roles(서버 역할)를 확인합니다.
4. **Save(저장)**를 클릭하여 변경 내용을 저장합니다.

## Tableau Resource Monitoring Tool의 서버 역할

Tableau Resource Monitoring Tool에는 사용자에게 할당하여 특정 작업을 수행하는 사용 권한을 부여할 수 있는 다양한 서버 역할이 있습니다.

다음 표에는 사용 가능한 역할과 각 역할이 사용자에게 허용하는 작업이 나와 있습니다.

| 서버 역할 | 역할 설명 |
| --- | --- |
| 로그 번들 다운로드 | 로그 파일을 다운로드합니다. |
| TDS 파일 다운로드 | **.tds** 파일을 다운로드합니다. |
| 차지백 보고서 생성 | 차지백 보고서를 만듭니다. |
| 서버/환경 관리 | 모든 구성을 업데이트하는 사용 권한이 있습니다. |
| 사용자 관리 | 사용자를 만들고 편집합니다. |
| 웹후크 관리 | Slack 알림 설정을 관리합니다. |

### 인증 문제 해결

사용자 로그인 및 인증 문제를 해결하는 방법에 대한 자세한 내용은 [사용자 인증 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/rmt-troubleshoot-user-signin.htm)을 참조하십시오.

## 이 섹션의 다른 문서