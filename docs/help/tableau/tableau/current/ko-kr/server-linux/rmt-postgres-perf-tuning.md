---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe8ee30900cfb7132d7fb3ac98bd7d9438ad379ac9fc4a21d31653c420bbe375
title: RMT 서버의 하드웨어 변경 - PostgreSQL 데이터베이스 조정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0143d6af5a1b84dfd3d7c85d4f932c9b01fdb8f449a49677e11657bc496071bc
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT 서버의 하드웨어 변경 - PostgreSQL 데이터베이스 조정

RMT 서버가 설치된 컴퓨터의 하드웨어를 업그레이드하거나 변경해야 하는 경우가 있습니다. 메모리와 CPU 같은 하드웨어를 변경한 경우에는 항상 RMT 서버에 설치되어 있는 기초 PostgreSQL 데이터베이스를 튜닝하는 것이 좋습니다.

RMT 서버를 설치할 때 설치 프로그램은 컴퓨터에서 사용 가능한 하드웨어의 사용을 최적화할 수 있도록 PostgreSQL 데이터베이스를 구성합니다. 최적화의 예에는 버퍼 및 캐시 크기 관리가 포함됩니다. 컴퓨터의 하드웨어를 변경할 경우 성능이 영향을 받을 수 있습니다.

다음 단계에 따라 하드웨어 변경 내용을 반영하도록 구성이 업데이트되었는지 확인하십시오.

1. 완전한 sudo 액세스 권한이 있는 사용자로 RMT 서버에 연결합니다.
2. “master” 디렉터리로 이동하고 다음 명령을 실행합니다.
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    구성 파일이 업데이트되었음을 알리는 메시지가 나타나야 합니다. 변경 내용을 적용하려면 PostgreSQL 서비스를 다시 시작해야 한다는 메시지도 나타납니다. 구성 파일이 업데이트된 경우 서버를 중단할 필요가 없습니다.
3. PostgreSQL 데이터베이스를 다시 시작합니다. 업무 외 시간 중에 Resource Monitoring Tool가 사용되지 않을 때 이 작업을 수행할 수 있습니다.