---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebd19c9655f9e82151926d42c99849f9daecdcc82ea831f905a7375fe78088bc
title: 초기 SQL 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/connect_basic_initialsql.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/connect_basic_initialsql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3756f2c00e8abf786ed2a11225857dd1c95f58688dc779b40f2e574b81e42088
description: Run an initial SQL command when connecting to a database, including parameters and deferred execution.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 초기 SQL 실행

**참고**: Tableau Prep Builder 버전 2019.2.2 이상은 초기 SQL 사용을 지원하지만 Tableau Desktop에서 지원되는 모든 동일한 옵션을 지원하지는 않습니다. Tableau Prep Builder에서 초기 SQL 사용에 대한 자세한 내용은 Tableau Prep Builder Salesforce 도움말에서 [초기 SQL을 사용하여 연결 쿼리](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#initial_SQL)를 참조하십시오.

일부 데이터베이스에 연결할 때 통합 문서를 열거나, 추출을 새로 고치거나, Tableau Server에 로그인하거나, Tableau Server에 게시하는 등 데이터베이스에 연결할 경우 실행되는 초기 SQL 명령을 지정하거나 캐시된 값을 사용할 수 있습니다.

**참고:** 초기 SQL은 사용자 지정 SQL 연결과 다르다는 것에 주의하십시오.사용자 지정 SQL 연결은 쿼리를 실행할 관계(또는 테이블)를 정의합니다.자세한 내용은 [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm)을 참조하십시오.

이 명령을 사용하여 다음을 수행할 수 있습니다.

- 세션 중 사용할 임시 테이블 설정
- 사용자 지정 데이터 환경 설정

서버 연결 대화 상자나 데이터 원본 페이지에 초기 SQL 명령을 추가하는 옵션이 있습니다.

참고: 데이터 원본에서 초기 SQL 문 실행을 지원할 경우 서버 연결 대화 상자 왼쪽 맨 아래에 초기 SQL 링크가 나타납니다.데이터 원본에 대한 자세한 내용은 [지원되는 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm)를 참조하십시오.

## 초기 SQL을 사용하려면

1. 서버 연결 대화 상자에서 초기 SQL을 클릭합니다.또는 연결하려는 데이터베이스에 따라 데이터 원본 페이지에서 데이터 > 초기 SQL 또는 데이터 > 쿼리 구간 및 초기 SQL을 선택합니다.
2. 초기 SQL 대화 상자에 SQL 명령을 입력합니다.삽입 드롭다운 메뉴를 사용하여 데이터 원본으로 매개 변수를 전달할 수 있습니다.
    
    ![SQL 문을 입력하는 텍스트 필드가 있는 초기 SQL 설정 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/connect_basic_initialsql.png)

**참고:** Tableau에서 입력 시 명령문의 오류가 검사되지 않습니다.이 SQL 문은 연결 시 데이터베이스로 전송됩니다.

소프트웨어 라이선스에 의해 연결에서 초기 SQL 사용이 제한될 수도 있습니다.Tableau Server에 게시하는 경우 초기 SQL 문을 허용하도록 서버를 구성해야 합니다.기본적으로 서버 소프트웨어는 웹 브라우저에서 통합 문서를 로드할 때 이러한 명령문을 실행할 수 있도록 구성되어 있습니다.

관리자는 `tsm configuration set` 명령을 사용하여 초기 SQL 문을 무시하도록 서버를 구성할 수 있습니다.

`tsm configuration set -k vizqlserver.initialsql.disabled -v true`

서버에서 초기 SQL 문을 허용하지 않는 경우 통합 문서는 열리지만 초기 SQL 명령은 전송되지 않습니다.

`tsm configuration set` 명령에 대한 자세한 내용은 [Tableau Server 도움말](https://help.tableau.com/current/server/ko-kr/cli_configuration_tsm.htm#TSMSet)을 참조하십시오.

## 초기 SQL 문의 매개 변수

초기 SQL 문에서 데이터 원본으로 매개 변수를 전달할 수 있습니다.초기 SQL 문에서 매개 변수를 사용할 때의 여러 가지 이점이 다음 목록에 있습니다.

- TableauServerUser 또는 TableauServerUserFull 매개 변수를 사용하여 가장을 구성할 수 있습니다.
- 데이터 원본이 매개 변수를 지원하는 경우 행 수준 보안(예: Oracle VPD 또는 SAP Sybase ASE용 보안)을 설정하여 사용자가 볼 권한이 있는 데이터만 보게 만들 수 있습니다.
- 로그에 Tableau 버전이나 통합 문서 이름 같은 보다 자세한 정보를 제공할 수 있습니다.

초기 SQL 문에서 다음과 같은 매개 변수가 지원됩니다.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">매개 변수</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">설명</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">반환되는 값의 예</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUser</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">현재 서버 사용자의 사용자 이름입니다.서버에서 가장을 설정할 때 사용합니다.사용자가 Tableau Server에 로그인하지 않은 경우 빈 문자열을 반환합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">jsmith</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUserFull</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">현재 서버 사용자의 사용자 이름 및 도메인입니다.서버에서 가장을 설정할 때 사용합니다.사용자가 Tableau Server에 로그인하지 않은 경우 빈 문자열을 반환합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">domain.lan\jsmith</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauApp</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau 응용 프로그램의 이름입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional</p><p>Tableau Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauVersion</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau 응용 프로그램의 버전입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.3</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">WorkbookName</span></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau 통합 문서의 이름입니다.내장된 데이터 원본이 있는 통합 문서에만 사용합니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Financial-Analysis</td></tr></tbody></table>

> [!WARNING]
> 
> **경고:**Tableau Desktop에는 도메인이 포함되어 있지 않습니다.위임을 사용하지 않고 tsm 구성인 set -k DelegationUseFullDomainName=-v true--force-keys를 설정한 경우 포함할 수 있습니다.

다음 예제에서는 초기 SQL 문에서 매개 변수를 사용할 수 있는 다양한 방법을 보여 줍니다.

- 이 예에서는 Microsoft SQL Server에 대한 보안 컨텍스트를 설정합니다.
    
    `EXECUTE AS USER = [TableauServerUser] WITH NO REVERT;`
- 이 예제에서는 DataStax 데이터 원본에서 매개 변수를 사용하여 로그에 세부 정보를 추가하거나 데이터를 추적할 수 있는 세션 변수를 설정하는 방법을 보여 줍니다.
    
    `SET TABLEAUVERSION [TableauVersion];`
- 이 예에서는 Oracle VPD에 대한 행 수준 보안을 설정하는 방법을 보여 줍니다.
    
    `begin`
    
     `DBMS_SESSION.SET_IDENTIFIER([TableauServerUser]);`
    
    `end;`
    
    참고: Oracle PL/SQL 블록을 종료하려면 후행 세미콜론이 필요합니다.적절한 구문은 Oracle 설명서를 참조하십시오.

### 서버로 실행 지연

초기 SQL 문이 서버에서만 실행되도록 실행을 지연시킬 수 있습니다.서버로 실행을 지연하는 한 가지 이유는 가장을 설정하는 명령을 실행할 수 있는 사용 권한이 없는 경우입니다.서버에서만 실행되는 명령을 <ServerOnly></ServerOnly> 태그를 사용하여 묶습니다.

예:

CREATE TEMP TABLE TempTable(x varchar(25));
INSERT INTO TempTable VALUES (1);
<ServerOnly>INSERT INTO TempTable Values(2);</ServerOnly>

### 보안 및 가장

초기 SQL 문에서 TableauServerUser 또는 TableauServerUserFull 매개 변수를 사용할 경우 다른 사용자와 공유할 수 없는 전용 연결을 만듭니다.또한 캐시 공유도 제한하기 때문에 보안이 향상되지만 성능이 저하될 수 있습니다.

**참고:**Tableau Bridge는 초기 SQL을 사용한 SQL 가장을 지원하지 않습니다.

## MySQL 및 Oracle 연결의 '테이블 만들기' 문제 해결

#### MySQL 연결의 경우 초기 SQL을 사용하여 테이블을 만든 후 테이블이 나열되지 않음

MySQL에 연결한 후 초기 SQL 문을 실행하면 Tableau가 쿼리를 구성하는 방식 때문에 테이블이 표시되지 않을 수 있습니다.

CREATE TABLE TestV1.testtable77(testID int);

이 문제를 해결하려면 SQL 문에 `IF NOT EXISTS` 를 추가합니다.

CREATE TABLE IF NOT EXISTS TestV1.TestTable(testID int);

#### Oracle 연결의 경우 초기 SQL을 사용하여 테이블을 만들면 Tableau가 멈춤

Oracle에 연결하고 초기 SQL 문을 실행한 후 Tableau가 쿼리를 구성하는 방식 때문에 Tableau가 멈추고 회전 바퀴 모양이 나타날 수 있습니다.

CREATE TABLE TEST\_TABLE (TESTid int)

이 문제를 해결하려면 다음 SQL 문을 사용합니다.

BEGIN
EXECUTE IMMEDIATE 'create table test\_table(testID int)';
EXCEPTION
WHEN OTHERS THEN NULL;
END;