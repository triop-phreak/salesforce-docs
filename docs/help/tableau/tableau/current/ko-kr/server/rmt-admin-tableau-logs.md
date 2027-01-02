---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b3f86aaf7f3051e2dcdfc4d6692e41aa380524c0635d484d15c3d47f1cb51fc
title: Tableau Server 로그 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 628a5fbc04c24a56152c6588443135eacdce0b28503472122526a12f0b35179c
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 로그 파일

Tableau Resource Monitoring Tool 에이전트는 Tableau 로그 파일을 거의 실시간으로 모니터링하고 처리 및 보고를 수행할 RMT 서버로 로그 메시지를 보냅니다.

아래에는 모니터링되는 특정 Tableau 로그 파일의 목록이 나와 있습니다.

모든 디렉터리 경로는 Tableau Server 데이터 디렉터리와 관련됩니다. 기본적으로 이 위치는 `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`입니다.

| 디렉터리 | 파일 이름 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |