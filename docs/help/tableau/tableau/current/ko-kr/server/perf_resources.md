---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a2d24380b459ea02e39d5c5059d005d6025cc60af2a7ad68a198cfa40f99e96
title: 성능 모니터링 도구
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/ko-kr/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2db2884eecc30d5b6d334866cca50e37481812bd3231f2d7a9fdc84a14b1255a
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 성능 모니터링 도구

이 항목에서는 성능 모니터링 및 조정에 사용할 수 있는 외부 리소스를 설명합니다.

Tableau Server에는 서버 성능 및 상태를 모니터링하는 데 사용할 수 있는 여러 도구가 포함되어 있습니다. 이러한 도구에 대한 자세한 내용은 [성능 모니터링 개요](https://help.tableau.com/current/server/ko-kr/perf_monitor.htm)를 참조하십시오.

**고지 사항**: 이 항목에는 타사 및 커뮤니티 지원 제품에 대한 정보가 포함되어 있습니다. 타사 및 커뮤니티 콘텐츠를 정확하게 참조하기 위해 모든 노력을 기울이지만 여기서 제공하는 정보는 사전 고지 없이 변경될 수 있습니다. 최신 정보가 필요한 경우 여기에 언급된 제품의 설명서를 참조하십시오. 커뮤니티 지원 도구에 대해 자세히 알아보려면 [Support levels for IT and developer tools](https://www.tableau.com/ko-kr/support-levels-it-and-developer-tools)(IT 및 개발자 도구의 지원 수준)를 참조하십시오.

- [TabJolt](https://github.com/tableau/tabjolt). 환경의 워크로드에 맞춰 Tableau Server가 확장하는 방식을 이해하고 확장성 및 용량 요구 사항에 대한 정보를 얻는 데 사용할 수 있는 로드 및 성능 테스트 도구입니다. TabJolt를 사용하는 몇 가지 주요 사용 사례는 다음과 같습니다.
    
    - 서버 성능에 대한 기준을 설정하고, 프로덕션 환경에 푸시하기 전체 배포를 테스트합니다.
    - 새로운 Tableau Server에서 환경의 새 서버가 하드웨어 및 워크로드에 맞춰 확장하는 방식을 확인합니다.
    - 업그레이드 전에 환경에서 새 버전의 확장 방식을 확인합니다.
    - 하드웨어, 통합 문서 및 환경에 가장 적합한 서버 배포 구성을 찾습니다.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). 다른 모든 서버 또는 구성에서 Tableau Server의 로그 기반 실제 사용자 트래픽을 재생할 수 있는 도구입니다. 이 도구는 Tableau Server 단일 또는 다중 사용자 세션을 재생합니다. 다음은 재생 기능을 사용할 수 있는 몇 가지 방법입니다.
    
    - 특정 Tableau Server 세션을 재생하고 시작 시간 또는 RequestID에 기반하여 세션을 필터링합니다.
    - 이를 사용하여 부하 조건을 시뮬레이션하면 Tableau Server 설치를 확장하고 부하를 분산시키는 방법을 테스트할 수 있습니다.
    - Tableau Server 업그레이드를 위한 종합적인 사용자 시나리오를 실행하고 비교하여 회귀 테스트를 수행합니다.
    - 단일 사용자 세션에서 발생하는 HTTP 예외를 캡처하고 보고합니다.
    - 문제를 재현하여 문제를 해결하고 해결되었는지 확인합니다.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Tableau Desktop 및 Tableau Server 모두에서 통합 문서에 대한 성능 메트릭을 캡처하는 탐색 도구입니다. 다음은 Scout를 사용할 수 있는 몇 가지 방법입니다.
    
    - 서버에서 느리게 실행되는 통합 문서를 찾습니다.
    - 서버 구성 또는 토폴로지 변경 후 성능 향상 또는 저하를 확인합니다.
    - 새 Tableau Server로 업그레이드한 후 통합 문서 및 대시보드가 올바르게 로드되는지 확인합니다.
    - 데이터 원본이 변경된 후에도 통합 문서가 계속 올바르게 작동하는지 확인합니다.
- [TabMon](https://github.com/tableau/TabMon). Windows 성능 모니터 및 Java Management Extensions를 사용하여 Tableau Server에 대한 성능 데이터를 PostGreSQL 데이터베이스에 기록하는 모니터링 도구입니다.
- [Microsoft System Center.](https://www.microsoft.com/ko-kr/cloud-platform/system-center-2012-r2) 모니터링, 구성, 자동화 및 기타 기능을 제공하는 서버 관리 제품의 집합입니다.
- [Sitescope](https://software.microfocus.com/ko-kr/products/sitescope-application-monitoring/overview). 에이전트 없는 응용 프로그램 모니터링 도구입니다.
- [Zabbix](http://www.zabbix.com/). 오픈 소스의 실시간 모니터링 도구입니다.
- [Splunk](http://www.splunk.com/)의 글꼴이 포함됩니다. 로그를 비롯한 시스템 데이터의 모니터링 및 분석 기능을 제공하는 도구입니다.
- [Graylog](https://www.graylog.org/). 오픈 소스 로그 관리 도구입니다.