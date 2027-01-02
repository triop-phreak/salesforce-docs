---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cbc335768201007d4a29fdf40e72a902d7857cdff5652716c9260d1fcbedec4
title: Tableau Server 로그 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 987babc8e8460c781e30e363c71833f318e29e003efb19770af7f87e3c0a98a1
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 로그 파일

Tableau Resource Monitoring Tool 에이전트는 Tableau 로그 파일을 거의 실시간으로 모니터링하고 처리 및 보고를 수행할 RMT 서버로 로그 메시지를 보냅니다.

아래에는 모니터링되는 특정 Tableau 로그 파일의 목록이 나와 있습니다.

모든 디렉터리 경로는 Tableau Server 데이터 디렉터리와 관련됩니다. 기본적으로 이 위치는 `/var/opt/tableau/tabrmt/data/tabsvc`입니다.

| 디렉터리 | 파일 이름 |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |