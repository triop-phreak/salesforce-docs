---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad22e02dc8ef5ca736ceca554e034eaa312480874a0409346cf0cd506b949130
title: RMT 서버의 하드웨어 변경 - PostgreSQL 데이터베이스 조정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3e179133239e61530a665924179202cd8c303073a7f607ae4e1dbe8005f198b
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT 서버의 하드웨어 변경 - PostgreSQL 데이터베이스 조정

RMT 서버가 설치된 컴퓨터의 하드웨어를 업그레이드하거나 변경해야 하는 경우가 있습니다. 메모리와 CPU 같은 하드웨어를 변경한 경우에는 항상 RMT 서버에 설치되어 있는 기초 PostgreSQL 데이터베이스를 튜닝하는 것이 좋습니다.

RMT 서버를 설치할 때 설치 프로그램은 컴퓨터에서 사용 가능한 하드웨어의 사용을 최적화할 수 있도록 PostgreSQL 데이터베이스를 구성합니다. 최적화의 예에는 버퍼 및 캐시 크기 관리가 포함됩니다. 컴퓨터의 하드웨어를 변경할 경우 성능이 영향을 받을 수 있습니다.

다음 단계에 따라 하드웨어 변경 내용을 반영하도록 구성이 업데이트되었는지 확인하십시오.

1. PowerShell 명령 프롬프트를 엽니다. 관리자로 실행합니다.
2. Tableau Resource Monitoring Tool 의 필수 요건 디렉터리로 이동합니다. 기본적으로 이 디렉터리는 _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_입니다.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. 다음 명령을 실행합니다.
    
    `.\tunePostgres.psl`
    
    구성 파일이 업데이트되었음을 알리는 메시지가 나타나야 합니다. 변경 내용을 적용하려면 PostgreSQL 서비스를 다시 시작해야 한다는 메시지도 나타납니다. 구성 파일이 업데이트된 경우 서버를 중단할 필요가 없습니다.
4. PostgreSQL 데이터베이스를 다시 시작합니다. 업무 외 시간 중에 Resource Monitoring Tool가 사용되지 않을 때 이 작업을 수행할 수 있습니다.