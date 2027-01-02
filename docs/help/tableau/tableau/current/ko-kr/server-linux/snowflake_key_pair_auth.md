---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e472b757d697473dc79eca6dc76f3af8f60f3385f66a129aa5dba2dbcb6836a5
title: 키 쌍 인증에 Snowflake 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd0a004255d69457ed9991e9906f5306159c5157fb8e5ca01a4efd2b5acb0df4
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Snowflake 키 쌍 인증에 Tableau 구성

키 쌍 인증으로 보호되는 Snowflake 데이터 원본을 사용하는 통합 문서 또는 흐름을 Tableau Desktop 또는 Tableau Prep에서 Tableau Cloud 또는 Tableau Server 사이트로 게시하려면 해당 사이트도 해당 자격 증명을 지원하도록 구성해야 합니다. 여기에는 계정 설정의 저장된 자격 증명 섹션에 Snowflake 키 쌍 인증에 대한 새 인증 세부 정보 또는 업데이트된 인증 세부 정보를 추가하는 것이 포함됩니다.

**참고**

- Snowflake에 연결하는 데 키 쌍 인증을 사용하도록 지원하려면 버전 3.4.0 이상의 Snowflake ODBC 드라이버를 설치해야 합니다.
- 이 인증을 위한 키를 만들려면 OpenSSL 버전 3.x 이상을 사용해야 합니다.
- 키 쌍 인증으로 보호되는 Snowflake 데이터를 사용하는 Tableau Desktop의 각 인스턴스에서는 사용자가 데이터에 연결할 때 키 파일을 제공해야 합니다. 자세한 내용은 [Snowflake](https://help.tableau.com/current/pro/desktop/ko-kr/examples_snowflake.htm)를 참조하십시오.
- 키 쌍 인증이 포함된 통합 문서, 데이터 원본 및 Prep 흐름은 Tableau Desktop 또는 Tableau Prep Builder에서 Tableau Cloud 또는 Tableau Server로 게시해야 합니다.
- 다음 항목에는 현재 키 쌍 인증이 지원되지 않습니다.
    
    - 통합 문서 또는 데이터 원본 웹 작성(웹에서 기존에 게시된 통합 문서 또는 데이터 원본을 편집하는 작업 포함)
    - Prep 웹 작성(웹에서 기존 Prep 흐름을 편집하는 작업 포함)
    - 가상 연결(VConn)

## 키 쌍 인증 세부 정보 추가

1. Tableau Cloud 또는 Tableau Server에 로그인하고 내 계정 설정 페이지로 이동합니다.
2. 보안 섹션의 데이터 원본의 저장된 자격 증명으로 이동합니다.
3. Snowflake 옆에 있는 추가를 클릭합니다.
4. 저장된 새 자격 증명 추가 창에서 키 쌍 인증을 선택한 후 추가를 클릭합니다.
5. 키 쌍 인증 자격 증명 추가 창에서 Snowflake 서버, 역할(선택 사항) 및 이 자격 증명과 연관된 사용자 이름을 입력합니다.
    
    참고: 역할과 사용자 이름은 대/소문자를 구분하며 Tableau Cloud 또는 Tableau Server의 내 계정 설정 > Snowflake 키 쌍 정보에 저장된 것과 일치해야 합니다.
6. 개인 키 파일의 경우 파일 선택을 클릭하고 개인 키가 포함된 .p8 파일을 선택합니다.
7. (선택 사항) 키에 비밀번호 또는 암호가 연결되어 있는 경우 비밀번호 필드에 입력한 후 추가를 클릭합니다.

이제 Tableau Desktop 또는 Tableau Prep Builder에서 키 쌍 인증으로 보호된 통합 문서 또는 흐름을 사이트에 공유할 준비가 되었습니다.

## 참고 항목

- [Snowflake](https://help.tableau.com/current/pro/desktop/ko-kr/examples_snowflake.htm) - Snowflake에 대한 연결을 설정하여 데이터를 검색하고 분석하는 방법을 알아보십시오.