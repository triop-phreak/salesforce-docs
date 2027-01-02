---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2be0fbf55729df7e10343ea74ea352e449541c53a0b16d692ed39723fc906110
title: Tableau 데이터 원본 파일을 사용한 모니터링 데이터 탐색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29f0cbe910425f3dfd42b4ba1b8e96619fe97aef8f6422fafca68c774f4db848
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 원본 파일을 사용한 모니터링 데이터 탐색

Tableau Resource Monitoring Tool에는 Tableau Server 상태 및 성능을 모니터링하고 분석하는 데 사용할 수 있는 기본 제공 차트가 포함되어 있습니다.데이터 Tableau Resource Monitoring Tool는 Tableau Desktop 내에서 탐색할 수 있도록 Tableau 데이터 원본(.tds) 파일로 다운로드할 수 있습니다.Resource Monitoring Tool 웹 인터페이스를 사용하여 **Admin** 메뉴에서 .tds 파일을 다운로드할 수 있습니다.이 방법은 로컬 및 외부 리포지토리 구성에 모두 적용됩니다.

![Tableau Server의 관리자 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server/ko-kr/Img/rmt-tds-menu.png)

다음은 다운로드할 수 있는 Tableau 데이터 원본(.tds) 파일 목록입니다.

- **Background Tasks(백그라운드 작업)**: 추출 새로 고침, 구독 및 흐름과 같은 예약된 백그라운더 작업과 관련된 정보를 포함합니다.
- **Data Queries(데이터 쿼리)**: Tableau Server에서 실행된 모든 쿼리와 관련된 정보입니다.
- **Gateway Requests(게이트웨이 요청)**: VizQL 서버 세션 세부 정보를 포함한 Tableau Server에 의해 처리된 HTTP 요청입니다.
- **Incidents(인시던트)**: Resource Monitoring Tool에 의해 기록된 인시던트입니다.
- **Server Performance(서버 성능)**: Resource Monitoring Tool에 의해 수집된 Tableau Server 하드웨어 및 프로세스 정보입니다.
- **Tableau Entities(Tableau 엔터티)**: Resource Monitoring Tool에 의해 수집된 Tableau Server 사이트, 프로젝트, 통합 문서 및 뷰 관련 정보입니다.

## 요구 사항

- 사용된 암호화는 Tableau Desktop 2020.4 이상에서도 지원되는 SCRAM-SHA-256입니다.

## Resource Monitoring Tool PostgreSQL 데이터베이스에 대한 액세스 사용

Tableau 데이터 원본(.tds) 파일에는 Resource Monitoring Tool PostgreSQL 데이터베이스에 대한 연결이 포함되어 있습니다.다운로드한 .tds 파일에 연결하기 전에 Resource Monitoring Tool PostgreSQL 데이터베이스에 대한 `readonly` 사용자의 액세스를 사용하도록 설정해야 합니다.`readonly` 사용자에게 액세스 권한이 있으면 `readonly` 사용자 이름 및 비밀번호를 사용하여 Tableau Desktop에 있는 .tds 파일의 Resource Monitoring Tool PostgresSQL 데이터베이스에 연결할 수 있습니다.

### Resource Monitoring Tool 버전 2022.3 이상:

#### 로컬 리포지토리와 함께 Resource Monitoring Tool 사용:

1. RMT 서버 컴퓨터에서 `readonly` 사용자의 Resource Monitoring Tool PosgreSQL 데이터베이스에 대한 액세스를 사용하도록 설정합니다.
    
    `rmtadmin data-access ReadOnly`
2. Resource Monitoring Tool PostgreSQL 데이터베이스를 다시 시작하여 구성 변경 사항을 적용합니다.
    
    `rmtadmin restart --db`
3. `readonly` 사용자의 비밀번호를 검색합니다.
    
    `rmtadmin get db.readOnlyPassword`

#### 외부 리포지토리가 있는 Resource Monitoring Tool:

Tableau Desktop에서 액세스할 수 있도록 RDS 인스턴스를 구성해야 합니다.Resource Monitoring Tool PostgreSQL 데이터베이스에 대한 사용자 이름 및 비밀번호를 검색하고 .tds 파일을 다운로드하는 데 사용합니다.자세한 내용은 [AWS 사이트의 설명서](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html)를 참조하십시오.

### Resource Monitoring Tool 버전 2022.2 이하:

1. 텍스트 편집기에서 `postgresql.conf` 파일을 엽니다.기본적으로 파일은 `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`에 있습니다.
2. `Listen_addresses = 'localhost'`를 `Listen_addresses = '*'`로 업데이트합니다.
    
    **참고:** 이 줄에서 '`#`'을 제거해야 합니다.
3. 텍스트 편집기에서 `pg_hba.conf` 파일을 엽니다.이 파일도 `postresql.conf` 파일과 같은 디렉터리에 위치합니다.기본적으로 파일은 `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`에 있습니다.
4. `pg_hba.conf` 파일 끝에 다음을 추가한 다음 파일을 저장합니다.
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. Resource Monitoring Tool PostgreSQL 데이터베이스를 다시 시작하여 구성 변경 사항을 적용합니다.
    
    `rmtadmin restart --db`
6. `readonly` 사용자의 비밀번호를 검색합니다.
    
    `rmtadmin get db.readOnlyPassword`

## Tableau Desktop에서 RMT .tds 파일에 연결

`readonly` 사용자에 대해 Resource Monitoring Tool PostgreSQL 데이터베이스 액세스를 사용하도록 설정한 후에 Tableau Desktop에서 다운로드한 .tds 파일에 연결할 수 있습니다.

1. Tableau Desktop에서 **파일 > 열기**로 이동하고 Resource Monitoring Tool 웹 인터페이스에서 다운로드한 .tds 파일을 선택합니다.
    
    **참고**: PostgreSQL 데이터베이스 드라이버를 설치해야 할 수 있습니다.[www.tableau.com/ko-kr/support/drivers](http://www.tableau.com/ko-kr/support/drivers)에서 드라이버를 다운로드할 수 있습니다.
    
    .tds 파일을 연 후 Tableau Desktop이 자동으로 Resource Monitoring Tool Postgres 데이터베이스에 연결하지 않으면 `readonly` 사용자 이름 및 비밀번호를 Tableau Desktop의 연결 편집 창에 수동으로 입력해야 할 수도 있습니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **TDS 파일 다운로드** 서버 역할이 있는 Resource Monitoring Tool 사용자