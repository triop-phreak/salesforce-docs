---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b41967ae2bfe636318fe26f5f77f450c3b718a1edecf3c7d2ba3f36704181e0d
title: Microsoft Fabric
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f0f6efdf6464a14f07bea1738ce48705749561cb663908a8710b1b01cbd05bd
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Fabric

이 문서에서는 Tableau를 Microsoft Fabric에 연결하는 방법을 설명합니다.

## MSFT Fabric 웨어하우스 또는 레이크하우스 SQL 끝점을 사용하여 연결(권장)

Tableau는 Tableau [Azure SQL Database](https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_database.htm) 커넥터를 사용하여 Microsoft Fabric 웨어하우스 또는 레이크하우스 SQL 끝점에 기본적으로 연결할 수 있습니다. 이 구성이 가장 안정적이고 성능이 뛰어난 사용자 환경을 제공하므로 권장되는 구성입니다.

**참고:** Power BI 시맨틱 모델에 연결하는 방법에 대한 자세한 내용은 아래의 [Power BI에 연결](#make_cx_powerBI)을 참조하십시오.

### 시작하기 전에

Microsoft Fabric에 연결하기 전에 다음 사항을 보유해야 합니다.

- 사용자 인증을 구성할 수 있는 권한이 있는 유효한 Entra ID 계정. 자세한 내용은 Tableau Server 도움말에서 [OAuth 및 최신 인증에 대해 Azure AD 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm)을 참조하십시오.
    
    - **참고:** Microsoft Fabric SQL 끝점에는 SQL 인증이 [지원되지 않습니다](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/connectivity#considerations-and-limitations).
- Fabric 작업 영역에 액세스하고 관련 데이터 집합을 공유하는 데 [필요한 권한](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions)이 있는 Microsoft Fabric 용량.
- 레이크하우스 또는 웨어하우스 SQL 끝점이 있는 Microsoft Fabric 작업 영역.
- SQL 끝점에 [액세스 권한을 부여](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/share-warehouse-manage-permissions)해야 합니다.
- Tableau [Azure SQL Database 드라이버](https://www.tableau.com/ko-kr/support/drivers "드라이버 다운로드 페이지 링크")를 설치하고 [Azure SQL Database](https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_database.htm) 설명서를 모두 읽어야 합니다.

### Microsoft Fabric에 연결

1. Tableau를 시작하고 **연결**에서 **Azure SQL Database**를 선택합니다.
2. 연결 대화 상자의 일반 탭에서 다음을 입력합니다.
    1. Server: Fabric SQL 끝점에서 [SQL 연결 문자열](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)을 복사합니다.
    2. **데이터베이스(선택 사항)**: Fabric 웨어하우스의 이름입니다.
    3. 인증 방법을 선택합니다.  
        자세한 내용은 [인증 방법](https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_database.htm#azure-auth-method)을 참조하십시오.
    4. 로그인을 클릭합니다.

Tableau에 사용 가능한 테이블이 표시됩니다. 다른 SQL 기반 연결과 마찬가지로 분석을 시작할 수 있습니다.

## Power BI에 연결

Tableau의 기존 [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ko-kr/examples_msas.htm) 커넥터를 사용하여 Tableau를 Power BI 시맨틱 모델에 연결할 수도 있습니다. 그러나 이 커넥터는 프로덕션 상황에 권장되지 않으며 Tableau에서 지원되지 않습니다.

**참고:** 이전에 Power BI 데이터 집합으로 알려진 Power BI 시맨틱 모델은 SSAS(SQL Server Analysis Services) 테이블 형식 모델을 기반으로 하며 XMLA 끝점을 통해 연결을 표시합니다. SSAS 테이블 형식의 독점적 특성과 XMLA 프로토콜과 SQL의 비호환성으로 인해 제한 사항이 있으므로 이 접근 방식을 권장하지 않습니다.

### 시작하기 전에

Fabric 시맨틱 모델에 연결하기 전에 다음 사항을 보유해야 합니다.

- 사용자 인증을 구성할 수 있는 권한이 있는 유효한 Entra ID 계정. 자세한 내용은 Tableau Server 도움말에서 [OAuth 및 최신 인증에 대해 Azure AD 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm)을 참조하십시오.
- 사용자 인증을 구성할 수 있는 권한이 있는 유효한 Entra ID 계정. 자세한 내용은 Tableau Server 도움말에서 [OAuth에 대해 Azure AD 구성](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)을 참조하십시오.
- Microsoft Fabric 용량에 게시된 콘텐츠가 포함된 Microsoft Power BI Pro 라이선스.
- Fabric 작업 영역에서 구성된 [XMLA 끝점](https://learn.microsoft.com/ko-kr/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write).
- 다운로드한 필수 드라이버. Microsoft의 클라이언트 라이브러리는 [여기](https://learn.microsoft.com/ko-kr/analysis-services/client-libraries?view=asallproducts-allversions)를 참조하고 커넥터 구성에 대한 자세한 내용은 [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ko-kr/examples_msas.htm)를 참조하십시오.

### Power BI에 연결하려면 다음을 수행합니다.

1. Fabric 작업 영역 XMLA 끝점 연결 문자열에서 URL을 복사합니다.
2. Tableau Desktop을 엽니다.
3. 연결 패널에서 **Microsoft Analysis Services** 커넥터를 선택합니다.
4. 다음을 입력합니다.
    
    1. Server: Fabric SQL 끝점에서 [SQL 연결 문자열](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)을 복사합니다.
    2. 인증: 인증 방법을 선택합니다.  
        **참고:** Tableau는 Windows 인증 및 사용자 이름/비밀번호만 지원합니다.
5. 데이터베이스(데이터 집합)와 큐브를 선택합니다.
    
    **참고:** 스키마 확인 문제 및 다양한 기능 제한이 발생할 수 있습니다. 이는 Tableau와 Power BI 시맨틱 모델 엔진 간의 호환성 차이 때문입니다. 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm)을 참조하십시오.

## 관련 정보

- [Azure SQL Database](https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/ko-kr/examples_msas.htm)
- [MSFT Fabric의 웨어하우스 연결](https://learn.microsoft.com/ko-kr/fabric/data-warehouse/connectivity)(Microsoft)
- [Power BI의 XMLA 끝점](https://learn.microsoft.com/ko-kr/power-bi/connect-data/service-xmla-endpoint-connect-ssms)(Microsoft)

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.