---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad7b699c286bbcd61b8a5822004cd30a210dfcf0fd6816f238853f45ee3e6c3a
title: Qubole Presto(사용 중단)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4495fb6968b7307ddd6e99438ec3528a8b8b7f702eb3227718cfda2284016d87
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Qubole Presto(사용 중단)

이 문서에서는 Tableau를 Qubole Presto에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**중요:** 2026.2부터 Qubole Presto 커넥터는 사용 중단되었으며 향후 릴리스에서 사용 중지될 예정입니다.사용 중지되기 전까지는 이 커넥터를 사용할 수 있습니다.커넥터가 사용 중지된 후에는 Tableau 사용자 인터페이스에서 제거되며 이 커넥터를 사용하는 모든 데이터 원본이 더 이상 예상대로 작동하지 않게 됩니다.일반적으로 사용 중단된 커넥터는 사용이 중단된 후 1~2번째 릴리스에서 완전히 사용 중지됩니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- Qubole 계정이 있는 지역에 기반한 끝점 간 URL
- 카탈로그 이름('hive'가 기본값)
- 클러스터 레이블
- 암호(API 토큰)
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Qubole Presto를 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.그런 후 다음을 수행합니다.
    
    1. End Point를 입력합니다.
        
        **참고**: 고급 사용자는 **Endpoint**(끝점) 필드에서 추가 속성을 사용할 수 있습니다(예: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`).  
        자세한 내용은 Qubole 웹 사이트에서 [JDBC 연결 문자열 설정(영문)](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) 항목의 "Additional Properties (Optional)(추가 속성(선택 사항))" 섹션을 참조하십시오.
    2. Catalog(카탈로그) 이름을 입력합니다.
    3. Cluster Label(클러스터 레이블)을 입력합니다.
    4. API 토큰인 Password(암호)를 입력합니다.
    5. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    6. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 아래에서 원하는 스키마를 선택하거나 텍스트 상자를 사용하여 스키마 이름을 검색합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.