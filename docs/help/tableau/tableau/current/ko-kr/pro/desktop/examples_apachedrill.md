---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a892f3e4b96c106dc36b2c37b36416af57df3080429c133dd361996ca877d5d5
title: Apache Drill
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b837edc53b3dc59b385698a22456a9707a2c7e8809117e7fe608fa08fb03b0cd
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Apache Drill

이 문서에서는 Tableau를 Apache Drill 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결 유형:
    
    - 직접: 서버 이름
    - Zookeeper: 쿼럼 및 클러스터 ID
- 인증:
    
    - 인증 없음
    - 사용자 이름 및 비밀번호

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Apache Drill을 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 연결 방법을 선택합니다.
        
        - 직접 \- 서버 이름을 입력합니다.
        - Zookeeper - 쿼럼 및 클러스터 ID를 입력합니다.
    2. 인증 방법을 선택합니다.
        
        - 인증 없음
        - 사용자 이름 및 비밀번호 - 사용자 이름 및 비밀번호를 입력합니다.
    3. 로그인을 선택합니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 스키마를 선택합니다.
    3. 테이블에서 테이블을 선택하고 캔버스에 끌어 놓습니다.
        
        두 개 이상의 테이블에 연결하는 방법에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm)을 참조하십시오.
    4. 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.