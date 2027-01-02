---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1ede9de7483c5c5a1283b3ac87ae978baf2275dec1c31d8e9776b998bb88b7f
title: IBM Informix
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ffdd774f7748d94907b5acfa552358d3f4f800da58d820396f24e09705ee961
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# IBM Informix

이 문서에서는 Tableau를 IBM Informix 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 호스트 이름과 포트 번호
- 데이터베이스 이름
- 사용자 이름(사용자 ID) 및 비밀번호
- SSL 서버에 연결하는지 여부

### 포트 설정

포트 번호는 연결하는 서버 유형 및 암호화된 포트에 연결하는지 여부에 따라 달라집니다. 일반적으로 암호화되지 않은 포트에는 50000을 사용하고 암호화된 포트에는 60000을 사용합니다. 서버가 비표준 포트를 사용하도록 구성되어 있을 수 있습니다. 연결할 포트를 모르는 경우 관리자에게 문의하십시오.

### SSL 요구 사항

이 커넥터를 사용하면 SSL 인증을 사용하여 서버에 연결할 수 있습니다. SSL 환경에서 작업하는 경우 컴퓨터는 이미 SSL을 지원하도록 구성되어 있을 것입니다. Tableau와의 SSL 연결에 문제가 있는 경우 컴퓨터에 다음 IBM 소프트웨어가 설치되어 있는지 확인하십시오.

- IBM Data Server Runtime Client v10.5fp3 이상
- GSK8 SSL 라이브러리

**참고:** IBM Data Server Runtime Client 및 GSK8 라이브러리는 비트 수가 같아야 합니다. 예를 들어 둘 모두 32비트이거나 64비트여야 합니다. 자세한 내용은 IBM 웹 사이트에서 [GSK8 SSL 라이브러리 설치(영문)](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html)을 참조하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되지 않은 경우 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지로 이동하여 지침을 참조하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Informix를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 데이터베이스를 호스팅하는 서버의 이름(호스트 이름), 포트 번호 및 연결하려는 데이터베이스의 이름을 입력합니다.
    2. 사용자 이름(사용자 ID) 및 비밀번호를 입력합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
    3. 로그인을 선택합니다.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 원하는 스키마를 선택하거나 텍스트 상자를 사용하여 스키마 이름을 검색합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.