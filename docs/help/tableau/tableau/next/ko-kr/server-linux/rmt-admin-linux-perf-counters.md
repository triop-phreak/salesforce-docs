---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c649f719dbd85e2dcca78af89b831cf9e04ebea98e91906c426a700a9100722
title: 데이터 수집에 사용되는 도구
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c2257223c0f666a30de90fdfe3791e8b5d335ec7abfbd644fbd11f163a440ca
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 수집에 사용되는 도구

다음은 모니터링 데이터를 수집하는 데 사용되는 특정 클래스의 목록입니다.

| 클래스 | 명령 | 모니터링 범주 |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | Process |
| `LinuxSystemMemoryCollector` | free | Memory |
| `LinuxDiskQueueLengthCollector` | iostat | Disk |
| `LinuxDiskUsageCollector` | df | Disk |