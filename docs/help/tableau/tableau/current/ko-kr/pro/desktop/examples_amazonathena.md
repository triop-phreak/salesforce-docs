---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf04a3e2037d8eb6b8d7fa2ccb0a492ff8d2fa04bac971f63b559770a398e5ad
title: Amazon Athena
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 494d21803018eca9a7c90622d7b01b185e92102d0de069208f456f6f86492102
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Amazon Athena

이 문서에서는 Tableau를 Amazon Athena 데이터에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.Amazon Athena에서 OAuth/OIDC를 사용하는 방법에 대한 자세한 내용은 [Amazon Athena IAM OAuth 설정](https://help.tableau.com/current/pro/desktop/ko-kr/amazon_athena_idp.htm)을 참조하십시오.

**참고:** Amazon Athena에 연결하려면 포트 443(ssl) 및 444를 열어야 합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름.athena.\[region\].amazonaws.com 형식을 사용해야 합니다.예: `athena.us-east-1.amazonaws.com`
- S3 준비 디렉터리의 이름.예를 들어 `s3://aws-athena-query-results-123456785678-us-eastexample-2/`입니다.
- AWS(Amazon Web Services) 액세스 키(액세스 키 ID 및 암호 액세스 키).자세한 내용은 AWS 웹 사이트에서 [Access keys](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys)(액세스 키)를 참조하십시오.
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

> [!TIP]
> 
> **팁:** 여러 사용자 및 작업 그룹을 지원하려면 서버 필드에 작업 그룹을 추가하면 됩니다.예: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Amazon Athena를 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.그런 후 다음을 수행합니다.
    
    1. 서버 이름을 입력합니다.
    2. S3 준비 디렉터리의 이름을 입력합니다.
    3. 사용자 이름 필드에 AWS 액세스 키 ID를 입력합니다.
    4. 암호 필드에 AWS 암호 액세스 키를 입력합니다.
    5. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    6. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) **연결**에서 기본 데이터 원본을 선택합니다.
    2. 작업하려는 카탈로그 및 데이터베이스를 선택합니다.
    3. 하나 이상의 테이블을 작업 영역에 끌어 놓습니다.
    4. 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

> [!TIP]
> 
> **팁**: Catalog 드롭다운 메뉴에 기본**AwsDataCatalog**만 표시되는 경우, athena.properties 파일에`MetadataRetrievalMethod=ProxyAPI` 줄을 추가하여 문제를 해결할 수 있습니다.자세한 내용은 [속성 파일을 사용하여 JDBC 연결 사용자 지정(영문)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)을 참조하십시오.

## JDBC 연결 사용자 지정

Amazon Athena는 속성 파일을 사용하여 사용자 지정할 수 있는 JDBC 연결을 사용합니다.자세한 내용은 Tableau Community에서 [속성 파일을 사용하여 JDBC 연결 사용자 지정(영문)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [Connect to your S3 data with the Amazon Athena connector in Tableau 10.3 (and later)(Tableau 10.3 이상에서 Amazon Athena 커넥터를 사용하여 S3 데이터에 연결)](https://www.tableau.com/ko-kr/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) - Amazon Athena 리소스에 대한 링크가 포함된 Tableau 블로그 게시물입니다.
- [Tableau Desktop이 프록시를 통해 Amazon Athena에 연결하지 못하고 오류 코드 37CE01A3이 발생함(영문)](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=ko-kr) - 문제 해결 단계가 나와 있는 Tableau 기술 자료 문서입니다.

## 이 섹션의 다른 문서