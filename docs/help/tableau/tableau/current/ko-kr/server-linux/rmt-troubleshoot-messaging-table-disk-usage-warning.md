---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ace8edee56a2b5cb7efe8200af7c825f22dcafb543557bfad1844fb31d59b524
title: 메시징 테이블 디스크 사용량 경고 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d70fcf34a650aa77cf8f2a7b145939931917b9cf47ff6710cf76c1dde701bc93
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 메시징 테이블 디스크 사용량 경고 문제 해결

드문 경우지만 `rmtadmin status` 명령을 실행한 후 명령줄에 디스크 공간 사용량 경고가 표시될 수 있습니다.

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

디스크 공간이 경고 임계값인 4GB에 도달하거나 초과하면 메시지가 표시됩니다.

데이터베이스에서 일반적으로 불필요한 테이블이 자동으로 정리되지만 이 경고가 표시되면 다음 단계를 수행하여 테이블을 수동으로 정리하십시오.

1. RMT 서버를 중지합니다.
    
    rmtadmin stop
2. 데이터베이스 서비스를 시작합니다.
    
    rmtadmin start --db
3. 불필요한 테이블을 정리합니다.
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. RMT 서버를 시작합니다.
    
    rmtadmin start

## 이 작업을 수행할 수 있는 사용자

필요한 명령을 실행하려면 Resource Monitoring Tool 관리자여야 합니다.