---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95031e413b085c2da7aef7d25f1fe6ae4d21ef51f3a5fa5e7a2956f68fb2dfba
title: TIBCO 데이터 가상화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c0e03cfeccb8bff53ebb9c34cef0156e69c2c0f10630aae8feefa7cfacb529e
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TIBCO 데이터 가상화

이 문서에서는 Tableau를 TIBCO 데이터 가상화(이전의 Cisco Information Server) 가상 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터를 호스팅하는 서버의 이름
- (선택 사항) 도메인 이름
- 데이터 원본 이름
- 인증 방법: Windows 인증, Kerberos 또는 사용자 이름 및 암호
- SSL 서버에 연결하는지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

Windows 컴퓨터에 설치된 Tableau Desktop에서 이 커넥터를 사용하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 TIBCO 데이터 가상화를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 연결하려는 데이터를 호스팅하는 서버의 이름을 입력합니다.
    2. (선택 사항) 도메인의 이름을 입력합니다.
    3. 연결하려는 데이터 원본의 이름을 입력합니다.
    4. 서버에 로그인하는 방법을 선택합니다. Windows 인증을 사용할지, Kerberos를 사용할지, 아니면 사용자 이름과 암호를 사용할지를 지정합니다.
        
        SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
    5. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    6. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 카탈로그 드롭다운 목록에서 텍스트 상자에 카탈로그 이름을 입력하거나 목록에서 카탈로그를 선택합니다.
    3. 스키마 드롭다운 목록에서 텍스트 상자에 스키마 이름을 입력하거나 목록에서 스키마를 선택합니다.
    4. 테이블에서 텍스트 상자에 테이블 이름을 입력하거나 목록에서 테이블을 선택합니다.
    5. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.