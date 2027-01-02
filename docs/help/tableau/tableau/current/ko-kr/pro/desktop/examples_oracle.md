---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b739e02fcd46eb04084bd7937426560860487a22a43e646e64766b1bdbe702f
title: Oracle
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_oracle.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_oracle.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ca0a72939706155586d57641f6c493ab82806da78280fb64b5682275304421b
description: Connect Tableau to an Oracle database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Oracle

이 문서에서는 Tableau를 Oracle 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고**: Tableau 2020.2부터 net\_service\_name을 사용하여 Tableau Server에 데이터 원본 또는 통합 문서를 게시하려는 경우 기술 자료 문서 [TNSNames.ora 또는 LDAP.ora를 사용하도록 Oracle 연결 설정](https://kb.tableau.com/articles/howto/setting-an-oracle-connection-to-use-tnsnames-ora-or-ldap-ora?lang=ko-kr)에 설명된 변경 사항을 검토해야 합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 이름과 Oracle 서비스 이름 및 포트 또는 TNS 이름
- 인증 방법: 통합 인증 또는 사용자 이름 및 비밀번호
- SSL 서버에 연결하는지 여부Tableau에서 SSL을 사용하려면 먼저 Oracle 클라이언트를 구성해야 합니다.
    
    버전 2020.2 이상을 사용하는 경우 [Oracle JDBC 연결에 SSL 필요](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_oracle_ssl_config.htm)를 참조하십시오.
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

### JDBC 드라이버 대 OCI 드라이버

2020.2 버전부터 이 커넥터와 함께 JDBC 드라이버([드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에서 사용 가능)를 사용하는 것이 좋습니다.공간 지원 없음, Linux 기반 Kerberos 위임 등과 같은 OCI 드라이버에서 발견되는 몇 가지 제한 사항을 최신 JDBC 드라이버가 해결합니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Oracle을 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.그런 후 다음을 수행합니다.

1. 서버 이름 또는 TNS 이름을 입력합니다.
    
    - 서버 이름을 입력하는 경우 Oracle 서비스 이름 및 포트 번호를 입력해야 합니다.
        
        **참고:** 올바른 서비스 이름을 찾으려면 tnsnames.ora 파일(기본적으로 ORACLE\_HOME/network/admin 디렉터리에 있음)을 열고 **net\_service\_name** 섹션을 검색합니다.**service\_name**에 나와 있는 값을 사용합니다.
    - TNS 이름을 입력하는 경우 Oracle 서비스 이름 및 포트 번호를 입력하지 **마십시오**.
2. 서버에 로그인하는 방법을 선택합니다.통합 인증을 사용할지, 아니면 특정 사용자 이름과 암호를 사용할지를 지정합니다.
    
    SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
3. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
4. 로그인을 선택합니다.
    
    연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.

3. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 검색 아이콘을 선택하거나, 텍스트 상자에 스키마 이름을 입력하고 검색 아이콘을 선택한 후 해당 스키마를 선택합니다.참고: 검색 시 대/소문자가 구분됩니다.
    3. 테이블에서 검색 아이콘을 선택하거나 테이블 이름을 입력하고 검색 아이콘을 선택한 다음 테이블을 선택합니다.
        
        참고: 검색 시 대/소문자가 구분됩니다.
        
        Tableau Desktop은 Oracle 테이블 함수 연결도 지원합니다. 이러한 함수는 데이터 원본 페이지의 왼쪽 패널에 있는 저장 프로시저에 나타납니다.
        
        Tableau 버전 2020.2부터 공간 열에 연결할 수 있습니다.자세한 내용은 [데이터베이스의 공간 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/maps_spatial_sql.htm)을 참조하십시오.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## Tableau에서 네트워크 서비스 정의 사용

Tableau에서 사용자 네트워크 서비스 정의를 사용하려면 `TNS_ADMIN` 또는 `ORACLE_HOME`을 환경 변수로 설정해야 합니다.`TNS_ADMIN`을 환경 변수로 설정하려면 `tnsnames.ora` 파일이 포함된 디렉터리의 전체 경로를 사용합니다.`ORACLE_HOME`을 환경 변수로 설정하려면 주 Oracle 디렉터리의 경로를 사용합니다.

## Oracle OCI 커넥터에서 Oracle JDBC 커넥터로 통합 문서 마이그레이션

SSL 기반 Oracle OCI 커넥터를 사용하는 통합 문서를 만들고 나중에 JDBC 기반 Oracle 커넥터를 사용하여 해당 통합 문서를 열려고 하면 Tableau가 해당하는 SSL 인증서를 찾을 수 없습니다.

#### 통합 문서를 마이그레이션하려면

1. 인증서를 PKCS12 형식(Oracle Wallet에 사용됨)에서 JKS 형식을 변환합니다.다음 명령을 사용하십시오.
    
    keytool -importkeystore -srckeystore PFX\_P12\_FILE\_NAME -srcstoretype pkcs12 -srcstorepass PFX\_P12\_FILE -srcalias SOURCE\_ALIAS -destkeystore KEYSTORE\_FILE -deststoretype jks -deststorepass PASSWORD -destalias ALIAS\_NAME
2. oracle.properties를 수정하여 이 연결을 다음과 같이 사용자 지정합니다.
    
    javax.net.ssl.trustStore = <새 jks 파일 경로>  
    javax.net.ssl.trustStoreType = JKS  
    javax.net.ssl.trustStorePassword = <새 jks 파일 비밀번호>

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [Tableau 및 JDBC](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_tableau.htm) - Tableau에서 JDBC 드라이버를 사용하고 문제를 해결하기 위한 팁을 찾아보십시오.
- [Oracle JDBC 연결에 SSL 필요](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_oracle_ssl_config.htm) - 신뢰할 수 있는 SSL 인증서를 Oracle JDBC 연결에 추가합니다.
- [Oracle 연결 오류 문제 해결](https://kb.tableau.com/articles/Issue/troubleshooting-oracle-connection-errors?lang=ko-kr) - Tableau 기술 자료 문서에서 오류 문제 해결 방법을 참조하십시오.