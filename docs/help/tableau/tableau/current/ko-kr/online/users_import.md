---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bd9e3a1a54db92d568cf83649a6abe4a0839aee5e062e6ad96524e5dfd8aa86
title: 사용자 가져오기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/users_import.md
canonical_url: https://help.tableau.com/current/online/ko-kr/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 331599d9ba75412472bc6b563939d1248701ea650a63fec987b9896425ffcdd0
description: Import users to a Tableau Cloud site from a CSV file.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 가져오기

사이트에 사용자를 추가하는 프로세스를 자동화하려면 사용자의 정보를 포함하는 CSV 파일을 만든 다음 파일을 가져올 수 있습니다. CSV 파일을 가져올 때 사용자의 인증 유형도 지정해야 합니다.

이 항목의 내용은 사이트 관리자를 대상으로 하며 특정 사이트에서 사용자를 가져오는 방법에 대해 설명합니다. Tableau Cloud Manager의 테넌트 수준에서 사용자를 Cloud 관리자로 가져오는 방법에 대한 자세한 내용은 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.

**참고:** 이 항목에서는 이미 CSV 파일을 만들었다고 가정하고 파일을 가져오는 단계만 설명합니다. 아직 파일을 만들지 않았다면 [CSV 파일 가져오기 지침](https://help.tableau.com/current/online/ko-kr/csvguidelines.htm)에서 파일 형식 요구 사항과 가져오기 옵션을 참조하십시오.

## CSV 파일에서 사용자 추가

1. Tableau Cloud 사이트에 로그인하고 **사용자**를 선택합니다.
2. 사용자 추가를 클릭한 다음 파일에서 사용자 가져오기를 클릭합니다.
    
    ![사이트 관리자는 사용자를 이메일로 추가하거나 파일에서 가져올 수 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/users_add_online.png)
    
    사용자 가져오기 대화 상자에서 사용할 수 있는 옵션은 사용자가 사이트에 로그인할 때 사용하는 방법에 따라 다릅니다.
3. 사이트에서 인증 구성을 아직 만들지 않았거나 사용하도록 설정하지 않은 경우 다음 단계로 건너뜁니다.
    
    사이트에서 인증 구성을 만들거나 사용하도록 설정한 경우 새 사용자에 대해 하나의 인증 방법을 선택할 수 있습니다.
    
    - Google, OIDC, SAML 또는 Salesforce 인증을 만들고 사용하도록 설정한 경우, 가져온 사용자가 해당 외부 IdP(ID 공급자)를 통해 Tableau Cloud에 로그인하도록 하려면 인증 방법을 선택합니다.
    - 이러한 사용자에게 기본 사용자 이름(이메일 주소) 및 비밀번호 인증을 사용하도록 하려면 Tableau 및 MFA를 선택합니다.
4. 파일 이름에서 찾아보기를 클릭하고 CSV 파일을 찾아 선택한 다음 **열기**를 클릭합니다.
5. 특정 계정 정보를 보려면 세부 정보 보기를 선택합니다.
    
    계속하려면 사용자 가져오기를 클릭한 후 마지막 대화 상자에서 끝내기를 클릭합니다.
    
    사용자가 이미 Tableau Cloud 사이트에 있고, 가져오기 파일에 사용자에 대한 서로 다른 사이트 역할이 정의되어 있는 경우 CSV 파일에 정의된 대로 새로운 사이트 역할이 사용자에게 할당됩니다. 경우에 따라 이러한 사이트 역할은 현재 사이트 역할보다 제한적일 수 있습니다. 여기에는 기존 사이트 관리자가 포함됩니다.