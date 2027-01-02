---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2083cc22182dd905dd1352174ca05eb23290e8992bc59122a54c2c74a2d4ac14
title: Teradata OLAP 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a88f883443c3e13398d8a5533997942025a1adb58e99e3a08e554c616460206
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Teradata OLAP Connector

이 문서에서는 Teradata OLAP 연결을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결 이름
- 사용자 이름 및 비밀번호

Windows 컴퓨터에 설치된 Tableau Desktop에서 이 커넥터를 사용하십시오.

Teradata OLAP 데이터에 연결하는 경우 각각이 시스템 데이터 원본 이름(DSN)을 나타내는 연결 목록에서 연결을 선택합니다. 연결에 대한 시스템 DSN 항목이 존재하는 경우 드롭다운 목록에 해당 연결이 나타납니다. Windows ODBC 데이터 원본 관리자 유틸리티를 사용하여 시스템 DSN을 만들거나 데이터베이스 관리자에게 요청하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Teradata OLAP Connector를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 드롭다운 목록에서 연결을 선택합니다.
    2. 사용자 이름과 암호를 입력하여 서버에 로그인합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
    3. 로그인을 선택합니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 카탈로그를 검색하거나 선택합니다.
    3. 카탈로그에서 큐브를 검색하거나 선택합니다.
    4. 시트 탭을 선택하여 분석을 시작합니다.

## Teradata OLAP 데이터 작업

Tableau OLAP 데이터 원본의 명명된 집합이 Teradata의 데이터 패널에 있는 집합 영역에 표시됩니다. Tableau에서 다른 사용자 지정 집합과 동일한 방식으로 이러한 명명된 집합과 상호 작용할 수 있습니다. 자세한 내용은 [집합 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/sortgroup_sets_create.htm)를 참조하십시오. 데이터베이스 관리자가 이 기능을 사용으로 설정한 경우 Teradata OLAP 데이터 원본의 기초 데이터를 볼 수 있습니다. 자세한 내용은 [기초 데이터 보기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_viewdata.htm)를 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.