---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 629f3451ff5a1ab569ffe12e10e9f324da8c668240dc3232dc56d873b16ec945
title: SAP HANA
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a28170673efb1f2f327a4c918c14ecbcc8d6f4a9e8ddb804e225467a0f3b0e23
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAP HANA

이 문서에서는 Tableau를 SAP HANA 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** 이 커넥터는 Mac, Linux 및 Windows용 JDBC 드라이버를 사용합니다.연결 관련 문제를 방지하려면 JDBC 드라이버 버전 2.7.15 이상을 사용하십시오.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 단일 노드 또는 다중 노드 연결을 만들 수 있습니까?
    - 단일 노드: 데이터베이스 서버 이름 및 포트 번호입니다.
    - 다중 노드: 데이터베이스 서버 이름, 호스트 이름 및 포트 번호입니다.

- 인증:
    - Windows 인증(Windows 전용)
    - Kerberos(Mac 전용)
    - 사용자 이름 및 비밀번호
    - OAuth 2.0/OIDC.이를 구성하는 방법에 대한 자세한 내용은 [SAP HANA에 대한 외부 OAuth 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_oauth_hana.htm)를 참조하십시오.
- SSL 서버에 연결하는지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 SAP HANA를 선택합니다.
    
    1. 연결 유형을 선택합니다.
        
        - 단일 노드: 연결하려는 데이터베이스를 호스팅하는 서버의 이름을 입력하고 기본이 아닌 포트를 사용하는 경우 포트 번호를 입력합니다.
        - 다중 노드: 각 서버의 호스트 이름 및 포트 번호를 쉼표로 구분하여 입력합니다.예를 들면 다음과 같습니다.
            
            `host1:30015,host2:30015,host3:30015`
    2. 서버에 로그인하는 방법을 선택합니다.
        
        **Windows**:
        
        - 환경이 SSO(Single Sign-On)를 지원하는 경우 Windows 인증 사용을 선택합니다.
        - 서버가 비밀번호로 보호되어 있고 Kerberos 환경이 아닌 경우 특정 사용자 이름 및 비밀번호 사용을 선택하면 사용자 이름과 비밀번호를 입력해야 합니다.
        - OAuth 2.0/OIDC를 사용하여 외부 IdP에서 HANA로 ID를 페더레이션하려면 OAuth를 사용하여 로그인을 선택하고 구성한 OAuth 공급자를 선택합니다.이를 구성하는 방법에 대한 자세한 내용은 [SAP HANA에 대한 외부 OAuth 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_oauth_hana.htm)를 참조하십시오.
        
        **Mac:**
        
        - Kerberos를 선택합니다.
        - 특정 사용자 이름 및 비밀번호 사용을 선택합니다.
        - OAuth 2.0/OIDC를 사용하여 외부 IdP에서 HANA로 ID를 페더레이션하려면 OAuth를 사용하여 로그인을 선택하고 구성한 OAuth 공급자를 선택합니다.이를 구성하는 방법에 대한 자세한 내용은 [SAP HANA에 대한 외부 OAuth 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_oauth_hana.htm)를 참조하십시오.
    3. SSL 서버 연결 시 SSL 필요 옵션을 선택합니다.
    4. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    5. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 스키마 드롭다운 목록에서 검색 아이콘을 선택하거나, 텍스트 상자에 스키마 이름을 입력하고 검색 아이콘을 선택한 후 해당 스키마를 선택합니다.
    3. 테이블 텍스트 상자에서 검색 아이콘을 선택하거나 테이블 이름을 입력하고 검색 아이콘을 선택한 다음 테이블을 선택합니다.
        
        Tableau Desktop은 SAP HANA 테이블 함수 연결도 지원합니다. 이러한 함수는 데이터 원본 페이지의 왼쪽 패널에 있는 저장 프로시저에 나타납니다.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        기본적으로 열 레이블이 표시됩니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.
        
        참고: 분석 뷰가 있는 셀프 조인을 만들고 테이블 중 하나에 변수가 있는 경우 변수가 포함된 테이블이 좌변에 있는지 확인하십시오.그렇지 않으면 조인에서 예상된 결과를 반환하지 않을 수 있습니다.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## SAP HANA 수준 계층을 사용자 계층으로 변환

SAP HANA 데이터 원본 또는 통합 문서를 만들 때 Tableau에서 사용하기 위한 용도로 고유한 Tableau 계층을 만들 수 있습니다.Tableau는 버전 2019.4부터 SAP HANA에서 만든 수준 계층을 지원합니다.수준 계층이 있는 SAP HANA 계산 뷰에 Tableau를 연결하면 SAP HANA 수준 계층이 데이터 패널에 나타납니다.Tableau에서 SAP HANA 수준 계층을 수정하려는 경우 SAP HANA 수준 계층을 사용자 계층으로 변환해야 합니다.

> [!WARNING]
> 
> **경고:** SAP HANA 수준 계층을 사용자 계층으로 변환한 후에는 되돌릴 수 없습니다.사용자 계층 대신 SAP HANA 수준 계층을 사용해야 한다면 처음부터 다시 시작해야 합니다.

사용자 계층으로 변환하려면 다음 단계를 완료합니다.

1. 데이터 패널에서 계층을 선택합니다.
2. 드롭다운 메뉴에서 사용자 계층으로 변환을 선택합니다.

![사용자 계층으로 변환하는 옵션이 있는 차원 필드 그룹입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sap_hana_hierarchy.png)

## JDBC 연결 사용자 지정

Mac 및 Linux에서 SAP HANA는 JDBC 연결을 사용합니다..properties 파일을 사용하여 JDBC 연결을 사용자 지정할 수 있습니다.자세한 내용은 Tableau 커뮤니티에서 [.properties 파일을 사용하여 JDBC 연결 사용자 지정(영문)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)을 참조하십시오.

## Mac에 신뢰할 수 있는 SSL 인증서 설치

Tableau Desktop과 데이터베이스 간의 통신을 암호화하기 위해 SSL/TLS를 사용하려는 경우 Java 인증서 신뢰 저장소에 인증서를 추가해야 합니다.데이터베이스가 자체 서명 인증서를 사용하는 경우 이 작업이 필수입니다.SSL/TLS를 사용하여 Tableau Desktop을 데이터베이스에 연결하려면 다음 단계를 완료합니다.

1. 터미널 응용 프로그램을 시작하고 Java Home 디렉터리로 이동합니다.JDK를 설치하거나 JAVA\_HOME 환경 변수를 설정하지 않은 경우 이 위치는 /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home입니다.
2. 다음 명령을 실행합니다.
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**참고**: Tableau 버전 2020.2부터 사용자 지정 인증서를 "시스템" 키 체인으로 가져올 수 있습니다.자세한 내용은 [JDBC 연결을 위한 단방향 SSL](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_ssl_config.htm)을 참조하십시오.

## 변수 및 입력 매개 변수 선택

사용한 테이블에 필수 또는 선택 사항 변수 또는 매개 변수가 포함되어 있는 경우 변수 및 입력 매개 변수 대화 상자가 열립니다.Tableau Prep에서 이러한 값을 설정하려면 입력 단계의 설정 탭에 있는 변수 및 매개 변수 섹션에 해당 데이터를 입력해야 합니다.자세한 내용은 [데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types)에서 'SAP HANA 데이터에 연결'을 참조하십시오.

![변수 및 매개 변수에 값을 입력하거나 새로운 변수를 추가하기 위한 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example_variables_input_parameters.png)

- 필수 변수 및 매개 변수는 현재 값 또는 **\*필수**로 표시됩니다.
- 선택적 변수 및 매개 변수는 현재 값 또는 공백으로 표시됩니다.
- 통합 문서가 열려 있을 때 프롬프트 아래에서 확인란을 선택하여 변수에 대한 프롬프트를 표시합니다.

변수 또는 매개 변수를 선택하고 해당 값을 입력하거나 선택합니다.포함할 모든 필수 값과 옵션 값에 대해 반복한 다음 **확인**을 선택합니다.

참고: SQL 쿼리 기반 SAP HANA 프롬프트를 사용할 수 있습니다.

## SAP HANA SSO(Single Sign-On) 지원

SSO(Single Sign-On)를 지원하도록 SAP HANA를 구성하면 사용자 이름과 비밀번호를 다시 입력할 필요 없이 데이터에 액세스하고 데이터 원본을 게시하고 통합 문서를 Tableau Server에 게시할 수 있습니다.SSO를 사용하려면 Viewer(뷰어) 자격 증명 인증을 사용하여 Tableau Server에 데이터 원본 및 통합 문서를 게시해야 합니다.Viewer(뷰어) 자격 증명 인증을 사용하려면 Windows 컴퓨터에서 Windows 인증을 사용하거나 Mac에서 Kerberos를 사용하여 SAP HANA에 연결해야 합니다.자세한 내용은 [Server에 게시](#hana_publish_sso)를 참조하십시오.

- Tableau Desktop에 SAP HANA 드라이버 버전 1.00.85 이상이 필요합니다.
- SAP HANA에 대해 SSO를 지원하도록 Tableau Server를 설정해야 합니다.자세한 내용은 Tableau Server 도움말에서 [SSO(Single Sign-on)를 위해 SAP HANA 구성](https://help.tableau.com/current/server/ko-kr/help.htm#config_sap_hana_sso.htm "SAP HANA SSO")을 참조하십시오.

### 서버에 로그인

서버 이름을 입력하여 SAP HANA 서버에 로그인할 수 있습니다.또는 Windows 컴퓨터에서 Windows 인증 사용을 선택하거나 Mac에서 Kerberos를 선택할 수 있습니다.완료하려면 로그인을 선택합니다.

### Server에 게시

SSO를 사용하는 Tableau Server에 게시한 데이터 원본 또는 통합 문서에 액세스할 경우 사용자가 자격 증명을 입력할 필요가 없습니다.데이터 원본 또는 통합 문서를 Tableau Server에 게시할 때 SSO를 사용하도록 설정하려면 다음 단계를 완료합니다.

1. 서버, 데이터 원본 게시를 선택하거나 서버, 통합 문서 게시를 선택합니다.
2. **데이터 원본**에서 편집을 선택합니다.
3. 데이터 원본 관리 대화 상자에서 다음을 수행합니다.
    
    - 게시 유형: 통합 문서에 내장됨 또는 별도로 게시됨을 선택합니다.
    - 인증에 대해 Viewer(뷰어) 자격 증명을 선택합니다.
4. 게시를 선택합니다.

## SSO 사용 시 HANA 추출을 새로 고치는 방법

Tableau 데이터 추출 유틸리티를 사용하여 추출 새로 고침 작업을 자동화할 수 있습니다.예를 들어, 다음 명령은 "mydatasource"라는 게시된 SAP HANA 추출을 새로 고칩니다.이 명령은 다음을 지정합니다.

- Tableau Server의 이름
- 새로 고칠 데이터 원본의 이름

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

이 유틸리티에 대한 자세한 내용은 [Tableau 데이터 추출 명령줄 유틸리티](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_TDE.htm)를 참조하십시오.

## 성능 팁

### 열 메타데이터 모음 사용

Tableau는 열 메타데이터 모음을 지원하므로 일부 뷰에서 로드 시간이 크게 향상됩니다.

Tableau는 테이블이나 뷰에 대한 열 메타데이터를 읽을 때 기본적으로 테이블에 준비된 쿼리를 사용합니다.

**참고:** 열 메타데이터 모음은 일반적으로 가장 정확한 옵션이지만 처리하는 데 시간이 오래 걸릴 수 있습니다.

TDC 파일을 사용하여 준비된 쿼리 메타데이터를 사용하지 않도록 설정할 수 있습니다.열 메타데이터 모음을 사용할 경우 Tableau는 ODBC API의 SQLColumns를 사용합니다.이 방법은 더 빠르지만 정확하지 않을 수 있습니다.데이터에 대해 적합한 접근 방식으로 보이는 경우에만 주의하여 이 옵션을 사용해야 합니다.다음 기능을 사용하여 SQLColumns를 통해 열 메타데이터를 사용하도록 설정합니다.

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**참고:** 이러한 기능을 임시 테이블에 적용하려면 Tableau Server 2019.3.6 이상을 설치해야 합니다.

### SAP HANA에 대한 TDC 예

TDC 파일은 다음 예제와 같아야 합니다.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

TDC 파일을 사용하는 것에 대한 자세한 내용은 [ODBC 연결 사용자 지정 및 조정](https://help.tableau.com/current/pro/desktop/ko-kr/odbc_customize.htm) 항목의 "TDC 파일 만들기"를 참조하십시오.

> [!IMPORTANT]
> 
> **중요:** enabled=’true’가 connection-customization 라인에 있는지 확인하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

- [SAP HANA에 대한 외부 OAuth 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_oauth_hana.htm) - 외부 IdP를 사용하도록 연결을 구성합니다.
- [JDBC 연결을 위한 SSL 구성](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_ssl_config.htm) - JDBC 연결을 위한 신뢰할 수 있는 SSL 인증서 설치에 대한 일반적인 정보를 제공합니다.
- [SAML 암호화를 사용하도록 SAP HANA 연결 사용자 지정(영문)](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption) - TDC 파일을 만들어 암호화를 사용하도록 설정하는 것에 대한 문서입니다.
- [Tableau 및 JDBC](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_tableau.htm) - Tableau에서 JDBC 드라이버를 사용하고 문제를 해결하기 위한 팁입니다.
- [연결 사용자 지정 및 조정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_customize.htm) - TDC 및 .properties 파일을 사용하여 연결을 사용자 지정하는 방법에 대해 설명합니다.
- [Tableau Server에서 TDC 파일 사용](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=ko-kr) - Tableau Server에서 TDC 파일을 사용하는 방법에 대한 Tableau 기술 자료 문서입니다.

## 이 섹션의 다른 문서