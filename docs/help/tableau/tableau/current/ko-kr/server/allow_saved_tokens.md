---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecaabc60c6c51f9e454507a479cb8cb274b9e1f80c5d0f6ec49b31e1286e5798
title: 저장된 액세스 토큰 허용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/ko-kr/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3862f1d5c2a8e96e8fd194a88aed60ec97fda0206cba4b4d2930242dcd3289c5
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 저장된 액세스 토큰 허용

OAuth를 사용하도록 Tableau Server을 구성한 후 사용자가 자신의 OAuth 자격 증명을 관리하도록 허용할지, 아니면 중앙 위치에서 사용자의 자격 증명을 관리할지를 결정할 수 있습니다. 사용자가 직접 관리하게 하려면 서버의 사용자 프로필 설정을 사용하도록 설정해야 합니다.

**참고:** 아직 OAuth 데이터 연결을 사용하도록 서버를 구성하지 않은 경우 아래에 나와 있는 관련 항목을 참조하십시오.

**참고**: 현재 Tableau에 대한 OAuth 연결에는 일회용 새로 고침 토큰이 지원되지 않습니다. 대부분의 경우, 대신 순환식 새로 고침 토큰을 사용하도록 ID 공급자(예: Okta 또는 Redshift IDC)를 설정할 수 있습니다. 자세한 내용은 공급자의 OAuth 설명서를 참조하십시오.

1. Tableau Server에 서버 관리자로 로그인합니다.
2. **단일 사이트**: 설정 \> 일반을 클릭합니다.
    
    **다중 사이트**: 사이트 메뉴에서 **관리**를 클릭합니다. **모든 사이트**를 클릭한 다음 설정 > 일반을 클릭합니다.
3. 데이터 원본의 저장된 자격 증명 섹션에서 다음을 선택합니다.
    
    - 사용자가 데이터 원본의 비밀번호를 저장하도록 허용(사용자가 개별 자격 증명을 데이터 원본과 함께 저장하도록 허용)
    - 사용자가 데이터 원본의 OAuth 액세스 토큰을 저장하도록 허용
    
    ![](/tableau/current/ko-kr/server/ko-kr/Img/allow_saved_tokens.png)
4. 저장을 클릭합니다.

이러한 확인란을 선택한 후에는 사용자의 프로필 설정에 자격 증명 관리 섹션이 표시되며, 이를 통해 사용자가 OAuth 데이터 연결에 사용할 액세스 토큰을 추가할 수 있습니다.

![](/tableau/current/ko-kr/server/ko-kr/Img/allow_saved_tokens3.png)

## 중앙에서 자격 증명 관리

서버 관리자가 중앙에서 OAuth 자격 증명을 관리할 수도 있습니다. 예를 들어 여러 사용자가 동일한 데이터를 사용하여 작업하며 데이터 공급자를 위한 전용 사용자 계정이 있는 경우 이 옵션이 적절할 수 있습니다.

자격 증명을 중앙에서 관리하려면 다음을 수행합니다.

- 이전 절차에 설명되어 있는 확인란을 선택 취소합니다.
- 데이터 원본을 게시할 때 연결 정보를 편집합니다.
    
    연결을 편집할 때 개별 사용자의 사용자 이름과 암호 대신 OAuth 액세스 토큰을 사용하는 자격 증명을 포함시킵니다.

비밀번호 및 액세스 토큰 저장 설정을 사용하도록 설정하지 않을 경우 사용자의 프로필 설정에서 자격 증명 관리 섹션이 제외됩니다.

## OAuth 인증에 대한 정방향 프록시

Tableau Server의 OAuth 인증으로 정방향 프록시를 설정하는 방법(Windows만 해당)에 대한 자세한 내용은 Tableau 도움말에서 [OAuth 인증에 대한 정방향 프록시 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_proxy_oauth.htm#server)을 참조하십시오.

## 참고 항목

[Google에 대한 OAuth 설정](https://help.tableau.com/current/server/ko-kr/config_oauth_google.htm)

[Salesforce.com OAuth를 저장된 자격 증명으로 변경](https://help.tableau.com/current/server/ko-kr/config_oauth_sfdc.htm)

[Tableau Server에서 Snowflake 연결을 위한 OAuth 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_snowflake.htm)

[Intuit QuickBooks Online에 대한 OAuth 설정](https://help.tableau.com/current/server/ko-kr/config_oauth_qbo.htm)