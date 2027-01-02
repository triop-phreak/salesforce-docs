---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f499bf0eedd139ad2d5b58920adca4e25cddcf80eaa88cf1a75bd2df4d48bc29
title: 자격 증명 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8339a4e00cbc0dffcf6788f1c09342462f5187d007a18b1d5a2a55ac61858cc8
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 연결을 위한 저장된 자격 증명 관리

저장된 자격 증명을 사용하면 자격 증명을 입력하라는 메시지가 표시되지 않고 바로 데이터 원본에 연결됩니다. 연결용으로 저장된 자격 증명은 OAuth 액세스 토큰이거나 사용자 이름과 암호 같은 기타 자격 증명일 수 있습니다. 계정 설정 페이지에서 저장된 자격 증명을 관리할 수 있습니다.

Tableau Server에서 서버 관리자가 자격 증명을 저장하도록 허용한 경우 내 계정 설정 페이지의 저장된 자격 증명 섹션에서 이를 찾아 관리할 수 있습니다. 저장된 자격 증명 섹션이 표시되지 않는 경우 자격 증명을 저장하도록 허용하는 것에 대해 관리자에게 문의하십시오. 자세한 내용은 [저장된 액세스 토큰 허용](https://help.tableau.com/current/server/ko-kr/allow_saved_tokens.htm)을 참조하십시오.

**참고:** 웹에서 Tableau Prep 흐름을 편집하는 경우에는 재인증 메시지가 계속 표시될 수 있습니다.

## 저장된 자격 증명을 사용한 연결 테스트

커넥터가 테스트 기능을 지원하는 경우 저장된 자격 증명을 사용하여 연결을 테스트할 수 있습니다.

1. Tableau Server 또는 Tableau Cloud에 로그인하여 계정 설정 페이지를 표시합니다.
2. 저장된 자격 증명 섹션에서 테스트할 저장된 연결 옆에 있는 테스트 링크를 선택합니다.

이 테스트는 Tableau Cloud 또는 Tableau Server가 해당하는 저장된 자격 증명을 사용하여 사용자 계정에 액세스할 수 있는지 확인합니다. 테스트가 성공했는데 이 관리되는 연결을 통해 데이터에 액세스할 수 없는 경우 이 연결에 대해 제공한 자격 증명이 데이터에 액세스할 수 있는지 확인하십시오.

예를 들어 실수로 개인 Gmail 계정을 사용하여 연결을 만들었지만 다른 계정을 사용하여 Google Analytics 데이터베이스에 액세스할 경우 저장된 자격 증명을 삭제하고 적절한 Gmail 계정을 사용하여 데이터에 다시 로그인해야 합니다.

## 저장된 자격 증명 업데이트

사용자 지정 OAuth 클라이언트를 사이트에 구성한 후 기존 Tableau 콘텐츠에서 중단 없이 데이터에 액세스할 수 있도록 저장된 자격 증명을 업데이트하는 것이 좋습니다. 저장된 자격 증명을 업데이트하려면 특정 커넥터에 대해 이전에 저장한 자격 증명을 삭제한 다음 다시 추가하면 됩니다.

저장된 자격 증명을 다시 추가하면 새 Tableau 콘텐츠와 기존 Tableau 콘텐츠 모두 서버 관리자가 구성한 사용자 지정 OAuth 클라이언트를 사용하여 데이터에 액세스합니다. 사용자 지정 OAuth 클라이언트에 대한 자세한 내용은 [사이트에 대해 사용자 지정 OAuth 구성](https://help.tableau.com/current/server-linux/ko-kr/protected_auth.htm#custom_oauth_server)을 참조하십시오.

1. Tableau Server에 로그인하고 내 계정 설정 페이지로 이동합니다.
2. 데이터 원본의 저장된 자격 증명에서 다음을 수행합니다.
    
    1. 커넥터에 대해 저장된 자격 증명 옆에 있는 삭제를 클릭합니다.
    2. 같은 커넥터 옆에 있는 추가를 클릭하고 메시지에 따라 1) 사이트 관리자가 알려 주는 사용자 지정 OAuth 클라이언트에 연결하고 2) 최신 자격 증명을 저장합니다.

## 모든 저장된 자격 증명 지우기

모든 저장된 자격 증명 지우기를 선택하면 사용자 계정에서 다음 항목이 제거됩니다.

- 계정에 저장된 연결의 모든 저장된 자격 증명
    
    **주의:** 이 저장된 자격 증명 중 하나라도 게시된 통합 문서나 데이터 원본과 함께 저장된 경우 해당 항목을 삭제하면 해당 위치에서 데이터 원본에 대한 접근 권한이 제거됩니다. 영향을 받는 저장된 자격 증명이 사용된 모든 위치에서 효과적으로 “잠금을 변경”하는 것과 같습니다.
- 게시된 데이터 추출 항목이나 연결된 통합 문서에 액세스하는 데 사용된 비밀번호

## 저장된 자격 증명 제거

데이터에 대한 Tableau 액세스 권한을 제거하려면 계정에서 해당 데이터와 연결된 저장된 자격 증명을 삭제하십시오. 자격 증명을 삭제한 후 데이터에 액세스하면 로그인해야 합니다. 그러면 새로운 저장된 자격 증명이 만들어집니다.

관리자는 모든 사용자가 데이터 원본에 연결하기 위해 동일한 공유 자격 증명을 사용하도록 선택할 수 있습니다. 이 경우 저장된 자격 증명이 모든 사용자에 대한 데이터 연결과 연관되며 사용자 계정 설정 페이지의 저장된 자격 증명 아래에 나타나지 않습니다.

**참고:** Tableau Server 사용자이고 저장된 자격 증명을 삭제할 수 없는 경우 관리자에게 서버 설정에서 사용자가 데이터 원본 액세스 토큰을 저장하도록 허용 옵션을 선택 취소했는지 확인하십시오.