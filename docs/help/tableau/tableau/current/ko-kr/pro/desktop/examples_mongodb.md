---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 418455d03a88c483f960c09d6dbed45fec63143a3ca88bf12995f42dc212f750
title: MongoDB BI 커넥터(사용 중단)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd85e5329256b16da78c61649615a2b1334600df687b72426337ed0d89e0baca
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# MongoDB BI 커넥터(사용 중단)

이 문서에서는 Tableau를 MongoDB BI(Business Intelligence) 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

> [!WARNING]
> 
> **경고:** MongoDB BI 커넥터는 2025.3 릴리스를 기준으로 사용 중단되었습니다. 사용 중지되기 전까지는 이 커넥터를 사용할 수 있습니다. 커넥터가 사용 중지된 후에는 Tableau 사용자 인터페이스에서 제거되며 이 커넥터를 사용하는 모든 데이터 원본이 더 이상 예상대로 작동하지 않게 됩니다. 사용 중단된 커넥터는 사용 중단 후 1~2번째 릴리스에서 완전히 사용 중지됩니다.

**참고:** 이 커넥터 대신 [Tableau Exchange의 새로운 MongoDB SQL 커넥터](https://exchange.tableau.com/ko-kr/products/1080 "Tableau Exchange의 MongoDB 커넥터에 대한 정보 링크")를 사용하십시오.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름
- MongoDB 인증이 사용되는 경우 사용자 이름 및 암호
- MongoDB 인증이 사용되는 경우 사용자 자격 증명과 연결된 데이터베이스 이름
- SSL 서버에 연결하는지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

먼저 MongoDB Connector for BI 버전 2.1 이상을 설치하고 실행해야 Tableau를 MongoDB BI 데이터에 연결할 수 있습니다.

MongoDB Connector for BI를 구하려면 MongoDB 웹 사이트에 로그인하고 [커넥터를 다운로드](https://www.mongodb.com/try/download/bi-connector)하십시오. MongoDB 웹 사이트의 [설치(영문)I](https://www.mongodb.com/docs/bi-connector/current/installation) 지침을 따릅니다.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 MongoDB BI 커넥터를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 서버 이름을 입력합니다.
    2. MongoDB 인증이 사용되는 경우 연관된 데이터베이스 이름 및 암호와 함께 사용자 이름을 입력합니다. 사용할 올바른 형식에 대한 자세한 내용은 [로그인 옵션](#Sign-in)을 참조하십시오. MongoDB 인증이 사용되지 않는 경우 c단계를 진행합니다.
        
        SSL 서버 연결 시 SSL 필요 확인란을 선택합니다. SSL을 사용하여 MongoDB에 연결하는 방법에 대한 자세한 내용은 MongoDB 웹 사이트에서 [Connecting Tableau to MongoDB](https://www.mongodb.com/tableau?jmp=tbl)(MongoDB에 Tableau 연결)를 참조하십시오.
    3. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    4. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 시트 탭을 선택하여 분석을 시작합니다.

## 로그인 옵션

MongoDB의 사용자 계정은 MongoDB의 특정 논리 데이터베이스와 연결됩니다. 따라서 사용자가 MongoDB에 로그인할 때 사용자의 자격 증명과 연결된 데이터베이스 이름을 지정해야 합니다. 이 작업은 사용자 이름 문자열에 특수 옵션을 전달하여 수행합니다. 예를 들어 `henrywilson` 사용자가 `example` 데이터베이스에 연결된 경우 Username(사용자 이름) 필드에 다음을 입력합니다.

`henrywilson?source=example`

기본값인 SCRAM-SHA-1 이외의 메커니즘을 사용하려는 경우 `mechanism` 옵션을 사용하여 인증 메커니즘을 정의할 수 있습니다. 예를 들어 `henrywilson` 사용자가 시도/응답을 인증 메커니즘으로 사용하여 `example` 데이터베이스에 연결하려는 경우 Username(사용자 이름) 필드에 다음을 입력합니다.

`henrywilson?source=example,mechanism=MONGODB-CR`

인증 옵션에 대한 자세한 내용은 [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options) 웹 사이트를 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.