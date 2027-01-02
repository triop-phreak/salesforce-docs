---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c4d7e90e0e608f5451e223ae0a20afc9812990152f21d7912821a7d1c66e84e
title: Apache Impala
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7ae65fab1401b1c44e70930686540bd1bee44de1618c5eceb8b22725ca31916
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Apache Impala

이 문서에서는 Tableau를 오픈 소스 Apache Impala에 연결하고 데이터 원본을 설정하는 방법을 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름과 포트 번호
- 인증:
    
    - 없음
    - LDAP
    - 통합(Kerberos)
- 선택한 인증 방법에 따른 사용자 이름 및 비밀번호
- 전송 모드
- 데이터베이스
- Thrift 프로토콜 버전
- SSL 서버에 연결하는지 여부

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Apache Impala를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. **서버** 이름 및 **포트**를 입력합니다.
    2. **인증** 방법을 선택하고 메시지가 표시되면 사용자 이름과 비밀번호를 입력합니다.
    3. **전송 모드**를 선택합니다.
    4. (선택 사항) 연결할 **데이터베이스**를 입력합니다.
    5. SSL이 필요한 경우 **SSL 사용**을 **True**로 설정합니다.
    6. (선택 사항) 전체 PEM 형식으로 SSL 서버 인증서를 지정하거나 인증서의 로컬 파일 경로를 제공합니다. 지정하지 않으면 컴퓨터에서 신뢰하는 모든 인증서가 허용됩니다.
    7. Thrift **프로토콜 버전**을 선택합니다.
    8. **로그인**을 선택합니다.
        
        **참고:** 연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 여전히 연결할 수 없는 경우 데이터베이스 또는 네트워크 관리자에게 문의하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 데이터 원본 이름을 선택한 다음 고유한 데이터 원본 이름을 입력합니다.
    2. 데이터베이스 드롭다운 목록에서 데이터베이스를 선택합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 검색 필드를 사용하여 테이블 이름을 검색합니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.