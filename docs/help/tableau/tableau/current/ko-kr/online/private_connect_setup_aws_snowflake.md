---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38bfee57293008fbbd22061125ca3f3705a2a0408983ba1ee8672205321f986f
title: Snowflake용 아웃바운드 비공개 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/ko-kr/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24d3fc877aaac68765f949a01d44bd767d6d45b0297d82dfa56de4f38fdd5c95
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Snowflake용 아웃바운드 비공개 연결

이 항목에서는 데이터 공급자와 관련된 설정 정보를 다룹니다. 비공개 연결 설정에 대한 일반 정보는 [아웃바운드 비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_setup_overview.htm)에서 참조하고, Tableau Cloud 끝점 설정에 대한 정보는 [아웃바운드 비공개 연결 설정: Tableau Cloud](https://help.tableau.com/current/online/ko-kr/private_connect_setup_tableau_cloud.htm)에서 참조하십시오.

## 필수 요건

- Snowflake 버전은 Business Critical Edition이어야 합니다.
- Snowflake 계정에는 하나 이상의 웨어하우스가 있어야 합니다.
- OAuth를 사용하는 경우 Snowflake Oauth 대신 외부 Oauth 공급자를 사용합니다. Snowflake에서 외부 OAuth 공급자를 사용하는 방법에 대한 자세한 내용은 [Snowflake를 위한 외부 OAuth](https://help.tableau.com/current/pro/desktop/ko-kr/snowflake_oauth_idp.htm)를 참조하십시오.
- 선택 사항이지만, Snowflake 계정 관리자 사용자 권한으로 Snowflake [SYSTEM$GET\_PRIVATELINK\_CONFIG 함수](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config)를 실행하면 편리합니다. 권한이 없는 경우 필요할 때 Snowflake 지원 팀에서 정보를 얻을 수 있습니다.

## 데이터 공급자에 필요한 Tableau Cloud 정보

Snowflake를 지원하려면 IAM ARN으로 PrivateLink의 사용을 설정해야 합니다.

IAM ARN을 가져오려면 다음을 수행하십시오.

1. TCM(Tableau Cloud Manager)에 로그인합니다.
2. 설정으로 이동합니다.
3. 비공개 연결 탭을 선택합니다.
4. IAM 지역 및 ARN을 확장합니다.
5. Tableau Cloud 사이트의 지역을 찾습니다.
6. 동작(...) 메뉴에서 IAM ARN 복사를 선택합니다.

IAM ARN이 있으면 Snowflake 지원 사례를 개설합니다. PrivateLink의 사용을 요청하고 연결을 허용할 IAM ARN을 제공합니다.

## Tableau Cloud에 필요한 데이터 공급자 정보

Snowflake 계정 관리자로 [SYSTEM$GET\_PRIVATELINK\_CONFIG 함수](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config)를 호출하고 출력에서 다음 값을 얻습니다.

- privatelink-vpce-id
- privatelink-account-url

Snowflake 계정 관리자 계정에 액세스할 수 없는 경우 Snowflake 지원 사례를 개설하여 **privatelink-vpce-id** 및 **privatelink-account-url** 값을 요청하십시오.

값이 준비되었으면 Tableau Cloud 비공개 연결 만들기 대화 상자에 값을 입력합니다.

- 끝점 서비스 이름 필드에 **privatelink-vpce-id**의 값을 입력합니다.
- 사용자 지정 주소 필드에 **privatelink-account-url**의 값을 입력합니다.