---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba55884d7199d86de5bccd7a4ca1ddf75ff94fb6870adde24e0f7c038c254fdb
title: Splunk JDBC
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a1222679d13518778ce6abbeb19d0bf1893db8aec7f3d49f4c01968114150b5
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Splunk JDBC

**참고:** 이 커넥터 대신 [Tableau Exchange의 Splunk JDBC 커넥터](https://exchange.tableau.com/ko-kr/products/931 "Tableau Exchange의 Splunk JDBC 커넥터에 대한 정보 링크")를 사용하는 것이 좋습니다.Exchange 페이지의 지침에 따라 Denodo JDBC 커넥터를 사용하여 연결합니다.

이 문서에서는 Splunk JDBC 커넥터를 사용하여 Tableau를 Splunk 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 서버 URL(여러 데이터베이스가 있는 경우 데이터베이스 이름 포함)
- 사용자 이름 및 비밀번호
- 액세스 토큰
- HTTPEventCollectorToken

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Splunk JDBC를 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.그런 후 다음을 수행합니다.
    
    1. 서버 URL을 입력합니다.HTTPS를 사용하여 Splunk 데이터에 연결해야 합니다.
    2. 사용자 이름 및 비밀번호를 입력합니다.
    3. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 저장된 검색 아래에서 텍스트 상자에 저장된 검색 이름을 입력하거나 목록에서 저장된 검색을 선택하고 해당 항목을 데이터 원본 페이지의 위쪽에 있는 상자로 끌어 놓습니다.
    3. 시트 탭을 선택하여 분석을 시작합니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.