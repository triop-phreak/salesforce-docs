---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbc2c0117136a96bb9cc626df28b04fb7f7c634d3f76700bf028ba895192f969
title: MarkLogic
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c44bec52ed43b7b35e0240488869aa5b4938e132ba1902464c3eb9efe4ce141
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# MarkLogic

이 문서에서는 Tableau를 MarkLogic 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름
- ODBC 서버 프로세스의 포트 번호
- 사용자 이름 및 비밀번호
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

Windows 컴퓨터에 설치된 Tableau Desktop에서 이 커넥터를 사용하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 MarkLogic을 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 연결하려는 데이터베이스를 호스팅하는 서버의 이름을 입력합니다.
    2. 연결하려는 데이터베이스의 ODBC 서버 프로세스에 대한 포트 번호를 입력합니다.
    3. 사용자 이름 및 비밀번호를 입력합니다.
    4. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    5. 로그인을 선택합니다.
        
        연결되지 않으면 사용자 이름과 암호가 올바르고 포트 번호에서 데이터베이스 관리자가 구성한 MarkLogic 데이터베이스를 올바르게 식별하는지 확인합니다. 계속 연결되지 않으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 문의하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 원하는 스키마를 선택하거나 텍스트 상자를 사용하여 스키마 이름을 검색합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

[Tableau and MarkLogic Visualize Unstructured Data(Tableau 및 MarkLogic을 사용한 비구조화된 데이터 시각화)](https://www.tableau.com/ko-kr/about/blog/tableau-and-marklogic) - Tableau 블로그 게시물을 읽어 보십시오.