---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d3dde9e06db88acceb09036b66a88a38eef97bc7ffac7056c62169894c892b3
title: 사용자 가져오기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/users_import.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74193b657890fdda4ff8befb68074e9e4b677a0b18d1c8b56bb517629980ba30
description: Import users to a Tableau Cloud site from a CSV file.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 가져오기

사이트에 사용자를 추가하는 프로세스를 자동화하려면 사용자의 정보를 포함하는 CSV 파일을 만든 다음 파일을 가져올 수 있습니다.

사이트 관리자 또는 충분한 기능의 관리자 프로필을 보유한 사용자는 사용자를 특정 사이트로 가져올 수 있습니다. 서버 관리자(Tableau Server 만 해당)는 해당 서버 수준에서 사용자를 가져와 나중에 여러 사이트에 추가할 수 있습니다.

**참고:** 이 항목에서는 이미 CSV 파일을 만들었다고 가정하고 파일을 가져오는 단계만 설명합니다. 아직 파일을 만들지 않았다면 [CSV 파일 가져오기 지침](https://help.tableau.com/current/server-linux/ko-kr/csvguidelines.htm)에서 파일 형식 요구 사항과 가져오기 옵션을 참조하십시오.

## CSV 파일에서 사용자 추가

다음 단계에서는 사이트 또는 서버에 사용자를 추가하는 방법을 설명합니다. 이미지는 사이트 수준의 사용자 추가를 나타냅니다.

1. 다음 작업 중 하나를 수행합니다.
    
    - 사이트 수준에서 사용자를 추가하려면 사용자를 선택한 다음 사용자 추가를 선택합니다.
        
        ![사이트에 사용자를 추가하는 옵션이 표시되도록 사용자 추가 단추가 선택되어 있고, 파일에서 가져오기 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/import_users_csv.png)
    - **단일 사이트** 서버의 서버 수준에서 사용자를 추가하려면 사용자를 선택한 다음 사용자 추가를 선택합니다.
    - **다중 사이트** 서버의 서버 수준에서 사용자를 추가하려면 사이트 목록을 열고 모든 사이트 관리를 선택합니다. 사용자를 선택한 다음 사용자 추가를 선택합니다.
2. 파일에서 사용자 가져오기를 클릭한 다음 찾아보기를 클릭하여 파일로 이동한 후 사용자 가져오기를 클릭합니다.
    
    ![파일에서 사용자를 가져오기 위한 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_import_local.png)
    
    Tableau에 가져오기 프로세스의 결과가 표시되어 있습니다.
    
    ![사용자 가져오기 성공 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_import_local2.png)
3. 완료를 클릭합니다.

## 사용자의 사이트 역할을 할당하거나 유지 관리하는 방법

사이트 수준이나 단일 사이트 서버에서 `tabcmd`를 사용하여 가져올 때 CSV 파일의 모든 사용자에 대한 사이트 역할을 지정할 수 있습니다. 사용자가 Tableau Server 사이트에 이미 있는 경우 가져오기 프로세스 중에 할당된 사이트 역할이 적용되며 이러한 사이트 역할은 경우에 따라 기존 사이트 역할보다 더 제한적일 수 있습니다. 예외적으로, 서버 관리자의 사이트 역할에는 영향을 미칠 수 없습니다.

다중 사이트 서버인 경우 서버 사용자 페이지에서 사용자를 가져올 때 사이트 할당 없이 서버 사용자를 만듭니다. 이러한 사용자는 사이트에 속하지 않으므로 사이트 역할을 보유할 수 없습니다. 서버 수준에서 사용자가 보유할 수 있는 유일한 사이트 역할은 라이선스 없음 또는 서버 관리자입니다.

사이트 멤버십을 사용자에게 할당할 때 사용자의 사이트 역할을 지정할 수도 있습니다. 자세한 내용은 [사용자의 사이트 멤버십 관리](https://help.tableau.com/current/server-linux/ko-kr/users_view.htm#manage-site-membership)를 참조하십시오.

## 다중 사이트 환경에서 서버 수준으로 가져오기

다중 사이트를 실행하고 있는 서버의 서버 관리자인 경우 서로 다른 두 위치에서 CSV 파일을 가져올 수 있습니다. 각 위치는 기존 사용자 계정과 관련하여 서로 다른 기능을 제공합니다.

- 서버 사용자 페이지는 다중 사이트 환경에서 나타납니다. 서버 관리자만 이 페이지에 액세스할 수 있습니다.
    
    ![표시 이름, 사용자 이름, 사이트 역할, 그룹 수, 마지막 로그인 날짜가 포함된 서버 사용자 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/usersimport_srvrusers.png)
    
    새 사용자를 추가하면서 기존 사용자 계정을 업데이트하려면 여기에서 CSV 파일을 가져올 수 있습니다. 예를 들어 각 기존 사용자에 대해 새로운 비밀번호를 포함하는 파일을 가져오는 경우 해당 비밀번호가 재설정됩니다.
- 사이트 사용자 페이지
    
    ![표시 이름, 사용자 이름, 사이트 역할, 그룹 수, 마지막 로그인 날짜를 포함한 사이트 사용자의 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/usersimport_siteusers.png)
    
    서버 관리자는 CSV 가져오기로 새 사용자 계정을 추가할 수 있습니다. CSV 파일에 기존 사용자가 포함된 경우 Password 및 Display Name 필드는 기존 항목과 일치하거나 비어 있어야 합니다. 새 비밀번호 또는 전체 이름이 사용된 경우 가져오기가 실패합니다.

## 단일 사이트 환경으로 가져오기

단일 사이트 서버의 서버 및 사이트 관리자는 사이트의 사용자 페이지에서 CSV 사용자 가져오기를 수행합니다.

![사이트 사용자, 사용자 이름, 역할, 그룹 수, 마지막 로그인 날짜를 나열하는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/userimport_ss_users.png)

## 다중 사이트 및 단일 사이트 가져오기

사용자는 동일한 서버에 있는 둘 이상의 사이트에 속할 수 있지만 각 사이트에 대해 동일한 자격 증명을 사용해야 합니다. 이러한 조건은 사이트에 사용자를 추가할 때 해당 사용자가 이미 다른 사이트의 멤버인 경우에 중요합니다. 이미 존재하는 사용자를 가져오려고 하지만 CSV 파일에 있는 해당 사용자의 자격 증명이 기존 자격 증명과 일치하지 않는 경우 해당 사용자의 가져오기가 실패합니다.

사이트에 사용자를 가져올 때 해당 사용자가 서버에 이미 존재한다고 여겨지면 CSV 파일에서 **Password** 필드를 비워 둘 수 있습니다(필드의 구분 기호는 포함해야 함). CSV에 정의되어 있는 사용자가 이미 다른 사이트에 존재하는 경우 해당 사용자가 가져오는 사이트에 추가됩니다. 하지만 사용자가 서버에 존재하지 _않는_ 경우에는 사용자가 만들어지고 CSV 가져오기 창에 새 사용자에게 비밀번호가 없다는 경고가 나타납니다. 이 경우 서버 관리자 페이지를 사용하여 비밀번호가 없는 사용자에게 비밀번호를 할당할 수 있습니다.

**참고**: 서버가 인증에 Active Directory를 사용하도록 구성되어 있는 경우 사용자 암호가 Active Directory에서 관리되며 CSV 파일에서 암호 필드를 비워 둘 수 있습니다.