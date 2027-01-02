---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d7c22edf5006ebd82e8d3751554f219d6b6170af9e75102b817519c8f67a970
title: Presto
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 106fab9653bc0370e9d67bbc69e68d8991636c68de8e647cefd699c2793dbe39
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Presto

이 문서에서는 Tableau를 Presto 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

Tableau는 Teradata의 Presto 141t에 연결하고 Presto 버전 0.148인 경우 Presto 온프레미스 및 Amazon EMR Presto 인스턴스에 연결합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름
- 카탈로그
- 인증 방법:
    
    - 사용자 이름
    - LDAP
        
        참고: LDAP 인증은 Tableau Desktop 버전 10.3.2 이상부터 사용할 수 있습니다.
- 로그인 자격 증명. 선택 항목은 선택한 인증 방법에 따라 달라지며 다음을 포함할 수 있습니다.
    
    - 사용자 이름
    - 비밀번호
- SSL 서버에 연결하는지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

**참고:** PrestoDB에 연결하는 경우 PrestoDB 페이지에서 적절한 드라이버를 다운로드하십시오. Trino(이전의 PrestoSQL)에 연결하는 경우 Trino 페이지에서 적절한 드라이버를 다운로드하십시오. Trino 드라이버는 Tableau 버전 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 이상에서만 작동합니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Presto를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 연결하려는 서버의 이름을 입력합니다.
    2. 카탈로그 이름을 입력합니다.
    3. 인증 방법을 사용자 이름 또는 LDAP 중에서 선택하고 메시지가 표시되면 자격 증명을 입력합니다.
        
        SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
    4. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    5. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 검색 아이콘을 선택하거나, 텍스트 상자에 스키마 이름을 입력하고 검색 아이콘을 선택한 후 해당 스키마를 선택합니다.
    3. 테이블 텍스트 상자에서 검색 아이콘을 선택하거나 테이블 이름을 입력하고 검색 아이콘을 선택한 다음 테이블을 선택합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [JDBC 연결을 위한 단방향 SSL](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_ssl_config.htm) - JDBC 커넥터에서 단방향 SSL을 사용할 경우 자체 서명된 인증서 또는 CA 인증서에 대한 신뢰 관계를 구성합니다.