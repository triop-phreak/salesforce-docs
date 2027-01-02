---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a6d7384483512f1e95bbc832d5c741abbb1c63d11480e2f4ee46c7f30008a8a
title: 성능 모니터링 개요
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/ko-kr/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95c57ff94cc9e038006981bf85795d86f320ffb8049a8b930422c788b7dac816
description: Overview of monitoring Tableau Server performance and resource usage.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 성능 모니터링 개요

서버를 모니터링하는 경우 서버 성능이 저하되었는지, 또는 문제가 발생했는지 여부를 나타내는 데이터를 수집하고 분석하게 됩니다. 예를 들어 장시간 동안 서버가 처리 용량 100%를 사용하고 있는 경우 문제가 있다는 것을 알 수 있습니다.

수집하고 분석해야 하는 데이터는 다음과 같은 넓은 범주로 분류됩니다.

- 리소스 사용량 데이터 - Tableau Server가 디스크 공간, 메모리 및 프로세서와 같은 하드웨어 리소스를 사용하는 방식
- 세션 및 로드 시간 데이터 - 뷰 로드 시간 및 동시 사용자 수 등 Tableau Server와 사용자의 상호 작용 방식.
- 백그라운드 작업 데이터 - Tableau Server가 사용자 작업에 직접 연결되지 않은 작업을 실행하는 방식. 예를 들어 백그라운드 작업에는 추출 새로 고침 작업, 구독 작업 등이 포함됩니다.

로드 시간 데이터 및 추출 새로 고침 데이터를 포함한 이 데이터 중 일부는 Tableau Server에서 기본 제공되는 관리 뷰에서 액세스 가능합니다. 그러나 리소스 사용량 데이터를 수집하려면 외부 성능 모니터링 도구를 사용해야 합니다. (이 섹션에서는 Windows Server에 포함된 Windows 성능 모니터를 예제로 사용합니다.) 추가 로드 시간 데이터 및 백그라운드 작업 데이터를 수집하려면 Tableau Server 리포지토리에 연결할 수 있습니다.

분석하려는 성능 데이터를 수집한 후에는 이 섹션의 샘플 통합 문서를 출발점으로 사용하여 성능 데이터를 분석할 수 있습니다. 만든 뷰를 Tableau Server에 사용자 지정 관리 뷰로 게시하면 성능 데이터를 한 위치에서 보다 쉽게 분석할 수 있습니다.

기본 제공 관리 뷰에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server/ko-kr/adminview.htm) 를 참조하십시오.

사용자 지정 관리 뷰에 대한 자세한 내용은 [사용자 지정 관리 뷰 만들기](https://help.tableau.com/current/server/ko-kr/adminview_postgres.htm)를 참조하십시오.

고급 모니터링 도구에 대한 자세한 내용은 [Tableau Resource Monitoring Tool 정보](https://help.tableau.com/current/server/ko-kr/rmt-intro.htm)에서 참조하십시오.

**참고:** 샘플 통합 문서를 사용하여 뷰를 Tableau Server에 게시하려면 Tableau Desktop이 있어야 합니다.

## 이 섹션의 다른 문서