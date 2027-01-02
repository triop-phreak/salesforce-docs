---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 282ebcb2f9a56441941315793f3eb178f30dccaab6e7f3e2aac73fd0d407d8e0
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd47a7bae0d8bf2aee74ee756f508b2be594870ec50a15d9bf79c8f04f1500fc
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Azure SQL Synapse Analytics

이 문서에서는 Tableau를 Azure Synapse Analytics(이전 명칭: Azure SQL Data Warehouse)에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** 계속하기 전에 서버를 이미 설정했는지 확인하십시오.서버 구성에 대한 자세한 내용은 [OAuth 및 최신 인증에 대해 Azure AD 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm)을 참조하십시오.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 데이터베이스를 호스팅하는 서버의 정규화된 이름(예: myserver-20171113.database.windows.net)
- (선택 사항) 데이터베이스 이름
- 인증 방법:
    
    - 사용자 이름 및 비밀번호
    - Active Directory 비밀번호
    - OAuth를 통한 Azure Active Directory(통합)
        
        **참고:** 이 옵션을 사용하려면 시스템 관리자가 조직의 Azure Active Directory 테넌트에서 "사용자 동의"를 사용하도록 설정해야 합니다.자세한 내용은 [사용자 동의 구성](https://docs.microsoft.com/ko-kr/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal)에 대한 Microsoft 설명서를 참조하십시오.
    - Active Directory 서비스 주체.이 인증 방법에 대한 자세한 내용은 [Azure 서비스 주체](#Azure)를 참조하십시오.
- 로그인 자격 증명은 선택한 인증 방법에 따라 달라지며 다음을 포함할 수 있습니다.
    
    - 사용자 이름 및 비밀번호
    - Active Directory 사용자 이름 및 비밀번호
    - Azure Active Directory 인스턴스 URL
    - 서비스 주체의 클라이언트 ID 및 클라이언트 암호
- SSL 서버에 연결하는지 여부
- 데이터베이스 격리 수준을 커밋되지 않은 읽기로 설정할지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 **연결**에서 **Azure Synapse Analytics**를 선택합니다.데이터 연결의 전체 목록을 보려면 **서버에 연결** 아래에서 **자세히**를 선택합니다.그런 후 다음을 수행합니다.
    1. 연결하려는 서버의 URL을 입력합니다.
    2. (선택 사항) 포함된 데이터베이스에 연결하려는 경우 데이터베이스 이름을 입력합니다.
    3. 서버에 로그인하는 방법을 지정합니다. 사용자 이름 및 비밀번호, Active Directory 사용자 이름 및 비밀번호, Active Directory 주체 또는 OAuth를 통한 통합 Azure Active Directory 로그인을 사용할 수 있습니다.
    4. 사용자 이름 및 비밀번호를 입력합니다.서비스 주체를 사용하는 경우 사용자 이름으로 클라이언트 ID를 사용하고 비밀번호로 클라이언트 암호를 사용합니다.  
        또는 OAuth를 통한 Azure Active Directory를 사용하는 경우 Azure Active Directory 인스턴스 URL을 입력합니다.자세한 내용은 [끝점](https://docs.microsoft.com/ko-kr/azure/active-directory/develop/active-directory-v2-protocols#endpoints)에 대한 Microsoft 설명서를 참조하십시오.
        
        **참고:** 조직에서 둘 이상의 Azure Active Directory 테넌트를 사용하는 경우 Azure Active Directory 인스턴스 URL은 데이터베이스가 구성된 테넌트와 일치해야 합니다.Azure 포털 또는 Azure 관리자를 통해 테넌트 ID를 찾을 수 있습니다.
    5. SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
    6. 커밋되지 않은 데이터 읽기 여부를 지정합니다.이 옵션을 사용하면 Tableau를 커밋되지 않은 읽기 격리 수준에서 실행할 수 있습니다.추출 새로 고침을 비롯하여 Tableau의 쿼리가 길어지면 데이터베이스가 잠기고 거래가 지연될 수 있습니다.다른 거래에서 수정된 행이 커밋되지 않은 경우에도 쿼리에서 행을 읽도록 하려면 이 옵션을 선택합니다. 이 옵션을 선택 취소한 경우 Tableau에서는 데이터베이스에 지정된 기본 격리 수준을 사용합니다.
    7. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    8. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 데이터베이스 드롭다운 목록에서 데이터베이스를 선택합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 검색 필드를 사용하여 테이블 이름을 검색합니다.
        
        데이터베이스에서 저장 프로시저를 지정할 수도 있습니다.SQL Server 데이터베이스 관련 제약 조건 목록을 비롯한 저장 프로시저에 대한 자세한 내용은 [저장 프로시저 사용](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_stored_procedures.htm)를 참조하십시오.
    4. 테이블을 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

**참고:** Tableau Desktop은 Microsoft SQL Server TIME 데이터 유형을 지원하지 않습니다.이 데이터 유형의 필드는 가져온 것이 아니며 Tableau Desktop에 표시되지 않습니다.저장된 프로시저에 포함된 경우 TIME 데이터 유형 필드가 Tableau Desktop에 표시되지 않습니다.자세한 내용은 [저장 프로시저 사용](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_stored_procedures.htm)를 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

> [!WARNING]
> 
> **참고:****OAuth를 통한 Azure Active Directory** 옵션은 Azure SQL Synapse Analytics 커넥터 창에 표시되지만 MAC에 대해서는 지원되지 않습니다.

## Azure 서비스 주체

Tableau는 Azure Synapse 및 Azure SQL Database 커넥터에서 서비스 주체를 사용하는 것을 지원합니다.Azure 서비스 주체는 호스팅 서비스, Tableau와 같은 응용 프로그램, 자동화 도구를 통해 사용자가 Azure 리소스에 액세스할 수 있도록 하는 보안 ID입니다.이는 역할 기반 제한을 사용하여 리소스에 대한 액세스를 관리하므로 사용자가 액세스 수준과 도달할 수 있는 리소스를 조절할 수 있습니다.Azure Active Directory에서 시작된 서비스 주체는 역할 기반 액세스 제어를 활용합니다.Azure Synapse 또는 Azure SQL Database에 연결할 때 Tableau 응용 프로그램을 인증하는 데 사용할 수 있습니다.

Microsoft Entra(이전 명칭 Azure Active Directory)에서 인증에 사용할 서비스 주체를 만들려면 Microsoft의 [해당 지침을 따르십시오](https://learn.microsoft.com/ko-kr/entra/identity-platform/howto-create-service-principal-portal).

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.