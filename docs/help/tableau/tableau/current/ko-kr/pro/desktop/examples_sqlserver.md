---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4b1415d441fd01b9f681199859a48c449e7c506f3bbe45114e2c8c67a16e313
title: Microsoft SQL Server
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dad497ac71b33336a013302e96921c7d440d307a82a5bd9010d39915a9131243
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft SQL Server

이 문서에서는 Tableau를 Microsoft SQL Server 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

참고: Microsoft SQL Server 커넥터를 사용하여 Microsoft SQL Server 병렬 데이터 웨어하우스(PDW), Microsoft Azure Synapse Analytics(이전 명칭: Azure SQL Data Warehouse) 또는 Microsoft Azure SQL 데이터베이스에 연결합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 서버의 이름
- (선택 사항) 기본 포트가 아닌 포트에 연결하려는 경우 포트 번호
- (선택 사항) 포함된 데이터베이스에 연결하려는 경우 데이터베이스 이름
- 인증 방법: Windows 인증 또는 사용자 이름 및 비밀번호
- SSL 서버에 연결하는지 여부
- 데이터베이스 격리 수준을 커밋되지 않은 읽기로 설정할지 여부
- (선택 사항) Tableau가 연결할 때마다 실행할 초기 SQL 문

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Microsoft SQL Server를 선택합니다.데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다.그런 후 다음을 수행합니다.
    
    1. 연결하려는 서버의 이름을 입력합니다.
        
        기본 포트가 아닌 포트에 연결하려면 서버 이름을 입력할 때 `<server name>, <port number>` 형식을 사용합니다.예를 들어 `ExampleServer, 8055`를 입력합니다.
    2. (선택 사항) 포함된 데이터베이스에 연결하려는 경우 데이터베이스 이름을 입력합니다.
    3. 서버에 로그인하는 방법을 선택합니다.Windows 인증을 사용할지, 아니면 특정 사용자 이름과 비밀번호를 사용할지를 지정합니다.Kerberos 환경을 사용 중이지 않은 경우 서버가 비밀번호로 보호되어 있으면 사용자 이름과 비밀번호를 입력해야 합니다.
        
        SSL 서버 연결 시 SSL 필요 확인란을 선택합니다.
    4. 커밋되지 않은 데이터 읽기 여부를 지정합니다.이 옵션을 사용하면 Tableau를 커밋되지 않은 읽기 격리 수준에서 실행할 수 있습니다.추출 새로 고침을 비롯하여 다른 거래의 쿼리가 길어지면 데이터베이스가 잠기고 Tableau 거래가 지연될 수 있습니다.다른 거래에서 수정된 행이 커밋되지 않은 경우에도 쿼리에서 행을 읽도록 하려면 이 옵션을 선택합니다. 이 옵션을 선택 취소한 경우 Tableau에서는 데이터베이스에 지정된 기본 격리 수준을 사용합니다.
    5. (선택 사항) 초기 SQL을 선택하여 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시할 때와 같이 모든 연결을 시작할 때 실행할 SQL 명령을 지정합니다. 자세한 내용은 [초기 SQL 실행](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_initialsql.htm)을 참조하십시오.
    6. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
        
        **Ubuntu 사용자를 위한 참고 사항**: Ubuntu 배포판에서 SSL 연결을 설정하는 데 문제가 있는 경우 CA 인증 경로를 구성해야 할 수 있습니다.자세한 내용은 [JDBC 연결을 위한 SSL 구성](https://help.tableau.com/current/pro/desktop/ko-kr/jdbc_ssl_config.htm)을 참조하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 데이터베이스 드롭다운 목록에서 데이터베이스를 선택하거나 텍스트 상자를 사용하여 데이터베이스 이름을 검색합니다.
    3. 테이블 아래에서 원하는 테이블을 선택하거나 텍스트 상자를 사용하여 테이블 이름을 검색합니다.
        
        데이터베이스에서 저장 프로시저를 지정할 수도 있습니다.SQL Server 데이터베이스 관련 제약 조건 목록을 비롯한 저장 프로시저에 대한 자세한 내용은 [저장 프로시저 사용](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_stored_procedures.htm)를 참조하십시오.
    4. 테이블 또는 저장 프로시저를 캔버스로 끌어온 다음 시트 탭을 선택하여 분석을 시작합니다.
        
        사용자 지정 SQL을 사용하여 전체 데이터 원본이 아니라 특정 쿼리에 연결할 수 있습니다. 자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.사용자 지정 SQL을 사용하여 Microsoft SQL Server의 공간 열에 대한 고급 공간 분석을 수행할 수도 있습니다.자세한 내용은 [사용자 지정 SQL 및 RAWSQL을 사용하여 고급 공간 분석 수행](https://help.tableau.com/current/pro/desktop/ko-kr/maps_spatial_sql.htm#Use)을 참조하십시오.

**참고:** Tableau Desktop은 Microsoft SQL Server TIME 데이터 유형을 지원하지 않습니다.이 데이터 유형의 필드는 가져온 것이 아니며 Tableau Desktop에 표시되지 않습니다.저장된 프로시저에 포함된 경우 TIME 데이터 유형 필드가 Tableau Desktop에 표시되지 않습니다.자세한 내용은 [저장 프로시저 사용](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_stored_procedures.htm)를 참조하십시오.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

## 고가용성 클러스터에 연결

고가용성 클러스터의 일부인 SQL Server에 연결할 때 `MultiSubnetFailover` 매개 변수를 사용하도록 연결을 사용자 지정하는 것이 유용할 수 있습니다.연결이 끊긴 경우 이 매개 변수를 사용하면 연결될 때까지 서버에 대해 지정된 모든 IP 주소에 병렬로 연결을 시도하여 연결을 더 빠르게 다시 설정할 수 있습니다.

이렇게 하려면 TDC 파일을 만들거나 기존 TDC 파일을 업데이트하여 사용된 연결 문자열 및 ODBC extras 사용자 지정을 사용자 지정합니다.다음 사용자 지정을 포함해야 합니다.

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

SQL Server 연결에 대한 이 옵션을 구성하는 방법에 대한 자세한 내용은 [지정 커넥터에 대한 연결 문자열 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_string_custom.htm) 및 [연결 사용자 지정 및 조정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_customize.htm)을 참조하십시오.

고가용성 클러스터에 대한 연결을 최적화하는 방법에 대해 자세히 알아보려면 [고가용성 재해 복구를 위한 SQL Server Native Client 지원](https://learn.microsoft.com/ko-kr/sql/relational-databases/native-client/features/sql-server-native-client-support-for-high-availability-disaster-recovery?view=sql-server-ver15)을 참조하십시오.

**참고**: Tableau Server에서 ODBC extras 사용자 지정을 사용하는 경우 매개 변수(이 경우 `MultiSubnetFailover`)를 ODBC extras 허용 목록에 추가해야 합니다.자세한 지침은 [지정 커넥터에 대한 연결 문자열 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/connect_string_custom.htm)을 참조하십시오.Tableau Desktop에서 TDC가 포함된 통합 문서를 게시할 때 이 드라이버 속성은 이미 Tableau Cloud에서 지원됩니다.

## "워크시트 사용 불가능" 오류 메시지 해결

통합 문서를 열 때 “워크시트 사용 불가능” 오류 메시지가 나타나고 연결 편집을 선택하면 로그인 자격 증명을 제공하라는 메시지가 표시됩니다.이 오류는 일반적으로 다음 두 상황 중 하나에서 표시됩니다.

- 통합 문서에 사용된 데이터 연결에 액세스할 수 없습니다.
- 자격 증명이 잘못되었습니다(예: 비밀번호가 만료됨).

문제를 해결하려면 로그인 자격 증명이 올바른지 확인하십시오.자격 증명이 올바른 경우 Tableau 관리자에게 데이터 연결 액세스 방법에 대해 문의하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.

[데이터베이스의 공간 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/maps_spatial_sql.htm)