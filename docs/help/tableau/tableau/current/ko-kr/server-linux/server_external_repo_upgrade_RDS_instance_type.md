---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5196c17dd26e35dfa1fd018ea8bf679594d8efb325b3bc6c50ee56066f8f4bd5
title: RDS 인스턴스 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33fbf4b379116528137e95ce96e581f90b4273e7b8278e0423407de1f447ba2d
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RDS 인스턴스 업그레이드

Tableau 리포지토리를 호스팅하기 위해 사용하는 현재 RDS 인스턴스가 성능 병목 지점이 된 경우 RDS 인스턴스를 더 큰 크기로 업그레이드할 수 있습니다. 이 항목에서는 RDS 인스턴스를 업그레이드하는 데 사용할 수 있는 단계에 대해 설명합니다.

1. [Tableau Server 데이터 백업](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm).
2. Tableau Server를 중지합니다.
    
    `tsm stop`
3. 서버가 종료되었는지 확인한 후 AWS 관리 콘솔에 로그인하고 Amazon RDS 콘솔(위치:
    
    https://console.aws.amazon.com/rds/)을 엽니다.
4. 탐색 패널에서 **Databases(데이터베이스)**를 선택한 다음 수정하려는 DB 인스턴스를 선택합니다.
5. **Modify(수정)**를 선택합니다. Modify DB Instance(DB 인스턴스 수정) 페이지가 나타납니다.
6. DB 인스턴스 클래스를 원하는 클래스로 설정하여 RDS 인스턴스를 수정합니다.
7. **Apply immediately(즉시 적용)**를 선택하여 변경 사항이 즉시 적용되게 합니다. 자세한 내용은 AWS 설명서 사이트에서 [PostgreSQL 데이터베이스 엔진을 실행 중인 DB 인스턴스 수정](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html)을 참조하십시오.
8. AWS 콘솔에서 RDS 인스턴스의 상태를 모니터링합니다. 시간이 걸릴 수 있으며 상태가 Available(사용 가능)로 표시되면 Tableau Server를 시작하고 정상 작업을 재개할 수 있습니다.
    
    `tsm start`

## 이 작업을 수행할 수 있는 사용자

Amazon RDS 계정에 액세스할 수 있는 Tableau Server 관리자는 Amazon RDS 인스턴스를 업그레이드하는 데 필요한 모든 단계를 수행할 수 있습니다.