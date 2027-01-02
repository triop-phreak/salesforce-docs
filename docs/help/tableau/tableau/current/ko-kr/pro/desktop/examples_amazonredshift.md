---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eec813128e1b75e212fbe27a08853d072b932d293dc053d3fd8bd270009a267e
title: Amazon Redshift
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b20b1a1209b421e4d308f86f6878999cd0d6492d232a454ea65430ed619e6889
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Amazon Redshift

이 문서에서는 Tableau를 Amazon Redshift 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다. Amazon Redshift에서 OAuth를 설정하는 방법에 대한 지침은 [Tableau Server 설명서](https://help.tableau.com/current/server/ko-kr/config_oauth_redshift_iam.htm) 또는 [Tableau Cloud 설명서](https://help.tableau.com/current/online/ko-kr/config_oauth_redshift_iam.htm)에서 Amazon Redshift IAM OAuth 설정을 참조하십시오. 권한 부여를 위해 아이덴티티 센터를 사용하는 방법에 대한 자세한 내용은 [Amazon Redshift IAM 아이덴티티 센터 OAuth 설정](https://help.tableau.com/current/server/ko-kr/config_oauth_redshift_iam_idc.htm)을 참조하십시오.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버 및 포트 번호의 이름
- 데이터베이스 이름
- 인증:
    
    - 사용자 이름 및 비밀번호
    - [IAM](https://help.tableau.com/current/server/ko-kr/config_oauth_redshift_iam.htm)을 사용한 OAuth 페더레이션 유형
        - 먼저 OAuth 공급자를 설치해야 함
        - IAM 역할
    
    - [IAM IDC](https://help.tableau.com/current/server/ko-kr/config_oauth_redshift_iam_idc.htm)를 사용한 OAuth 페더레이션 유형
        - 먼저 OAuth 공급자를 설치해야 함
        - IDC 네임스페이스(선택 사항)
- SSL 서버에 연결하는지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## Redshift에 연결 설정

1. 연결 페이지의 서버에 연결에서 Amazon Redshift를 선택합니다.
2. 연결하려는 데이터베이스의 이름 및 해당 데이터베이스를 호스팅하는 서버의 이름 및 포트 번호를 입력합니다.
3. 인증의 경우 인증 유형으로 사용자 이름 및 비밀번호 또는 OAuth를 선택한 다음 선택한 사항에 필요한 인증 필드를 작성합니다.
    - 사용자 이름 및 비밀번호: 사용자 이름과 선택 사항인 비밀번호를 입력합니다.
    - OAuth:
        - 페더레이션 유형 필드에서 IAM 역할 또는 아이덴티티 센터 중 하나를 선택합니다.
            - IAM 역할의 경우 선택 사항인 AWS 역할 ARN을 입력하고 그룹 페더레이션을 사용할지 선택합니다.
            
            **참고:** 기본 인증 플러그인을 사용하는 경우 AWS 역할 ARN이 필요합니다.
            
            - 아이덴티티 센터의 경우 아이덴티티 센터 네임스페이스를 입력합니다.
        - 사용할 미리 구성된 OAuth 공급자를 선택합니다.
4. (선택 사항) 기타 데이터베이스 표시 확인란을 선택하여 초기 데이터베이스에 연결된 상태에서 다른 데이터베이스를 찾아볼 수 있습니다. 이는 Datashare를 비롯한 외부 데이터베이스에 연결하는 데 사용할 수 있습니다.
    
    **참고:** 이 기능은 버전 2025.2부터 사용할 수 있으며 Redshift ODBC 2.x 드라이버가 필요합니다. Tableau Cloud에 게시하는 경우 드라이버 문제로 인해 Bridge를 사용해야 합니다.
5. SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
6. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
7. (선택 사항) 고급 탭을 선택하여 연결을 수정하는 데 필요한 사용자 지정 드라이버 매개 변수를 입력합니다.
8. 로그인을 클릭하여 연결을 시작합니다.

연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.

## 데이터 원본 설정

데이터 원본 페이지에서 다음을 수행합니다.

1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
2. 스키마 드롭다운 목록에서 원하는 스키마를 선택하거나 텍스트 상자를 사용하여 스키마 이름을 검색합니다.
3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
    
    사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

### 드라이버 매개 변수를 사용하여 연결 사용자 지정

Amazon Redshift 커넥터를 사용하여 수행된 연결을 수정하려는 경우가 있을 수 있습니다. Tableau 2019.2.1부터 사용자 지정 드라이버 매개 변수 텍스트 상자의 연결 문자열에 드라이버 매개 변수를 추가하여 이 작업을 수행할 수 있습니다.

**참고:** Tableau가 생성하는 드라이버 매개 변수는 변경할 수 없고 매개 변수를 추가할 수만 있습니다.

이 예에서 사용자 agarcia는 IDP를 사용하여 페더레이션 인증을 사용하도록 설정하는 매개 변수를 입력합니다.

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

이 예에서는 가져오는 행 수를 1000개로 제한합니다.

Fetch=1000;

드라이버 매개 변수에 대한 자세한 내용은 Amazon AWS 웹 사이트에서 [ODBC 드라이버 구성 옵션](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [Amazon Redshift 및 Tableau 소프트웨어 배포를 최적화하여 성능 개선(영문)](https://www.tableau.com/ko-kr/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau 백서(등록 또는 로그인 필요)
- [Amazon Redshift를 사용한 빅 데이터 분석 탐색(영문)](https://www.tableau.com/ko-kr/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau 웹 세미나 녹화본(등록 또는 로그인 필요)