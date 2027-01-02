---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d76435e370e0474df824df5b3b22224346d3094afe5824b99d39b9a45a38ff6
title: Tableau Resource Monitoring Tool 작업 페이지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af8f7d5e53f932bd52990f5bc60a02d3e94ee942c638242de230e7e37e4bd8a9
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 작업 페이지

Tableau Resource Monitoring Tool에는 하드웨어 리소스 사용량, 사용자 작업 및 Tableau Server 프로세스 상태 등 다양한 성능 메트릭을 모니터링하고 분석하는 데 도움이 되는 대시보드가 포함됩니다. 대시보드는 성능 병목 현상과 Tableau Server의 전체 상태를 식별하는 데 유용할 수 있습니다.

이 항목에서는 **Activity**(작업) 페이지의 정보를 설명합니다. 작업 페이지는 **Performance**(성능) 페이지의 차트에 표시되는 항목에 대한 다음 세부 수준을 제공합니다. 두 대시보드에서 선택한 필터가 서로 연결되므로 성능 문제를 식별하려고 할 때 해당하는 정보를 볼 수 있습니다.

작업 페이지에는 다음에 대한 자세한 정보가 포함됩니다.

- VizQL Sessions(VizQL 세션)
- Background Tasks(백그라운드 작업)
- Data Queries(데이터 쿼리)
- View Loads(뷰 로드)
- Slowest Views(가장 느린 뷰)

![Tableau Resource Monitoring Tool 작업 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-activity-tabs.png)

## VizQL Sessions(VizQL 세션)

선택한 시간 범위에 있는 모든 VizQL 세션의 목록을 보여줍니다. VizQL 세션은 사용자가 Tableau Server의 통합 문서에 수행하는 상호 작용의 집합입니다.

세션 ID를 클릭하면 요약 차트와 추가 세부 정보(예: 세션 중에 제출된 요청, 요청 기간 및 관련 통합 문서 세션)가 표시됩니다. 관련된 데이터 쿼리, 보고된 인시던트 및 VizQL 세션의 기간과 동일한 기간으로 필터링된 환경 작업도 볼 수 있습니다.

## Background Tasks(백그라운드 작업)

선택한 시간 범위에 있는 모든 백그라운드 작업의 목록을 보여줍니다.

작업의 시작 시간을 클릭하여 백그라운드 작업에 대한 세부 정보를 볼 수 있습니다. 예를 들어 작업을 완료하는 데 소요된 시간을 유사한 작업을 완료하는 데 소요되는 평균 기간과 비교하는 요약을 볼 수 있습니다. 또한 이 작업이 실행되는 동안 보고된 관련 인시던트와 전체 환경 작업도 볼 수 있습니다.

사이트 이름을 클릭하면 해당 사이트의 각 프로젝트에 대한 통합 문서, 뷰 및 VizQL 세션 수와 같은 사이트 정보가 표시됩니다.

## Data Queries(데이터 쿼리)

선택한 시간 범위 중의 모든 데이터 쿼리의 목록을 보여줍니다.

쿼리를 클릭하면 쿼리 성능 세부 정보, 전체 쿼리 텍스트 및 연결 세부 정보가 표시됩니다.

## View Loads(뷰 로드)

선택한 시간 범위에 렌더링된 뷰의 목록을 보여줍니다.

**Load Time Severity Category**(로드 시간 심각도 범주) 필터를 사용하면 로드 시간이 일반적으로 예상되는 시간보다 긴 뷰를 필터링할 수 있습니다. 이 필터는 **Slow View Load Request**(느린 뷰 로드 요청) 차트에 사용된 것과 동일한 기준선 개념 및 비교를 사용합니다. 기준선은 특정 통합 문서가 렌더링되는 처음 10회의 중앙값을 계산하여 설정됩니다. 기준선이 설정된 후에는 이후 동일한 통합 문서가 렌더링될 때마다 통합 문서를 로드하는 데 소요되는 시간이 자체 기준선과 비교됩니다.

로드 시간 심각도 범주는 다음과 같습니다.

- **Normal(정상):** <=2배 기준선
- **Long(김):** >=2배 기준선
- **Very Long(매우 김):** >=4배 기준선
- **Failed(실패):** 로드되지 않거나 오류가 발생함
- **Processing(처리 중):** 기준선 계산이 진행 중이며 아직 설정되지 않음

## Slow Views(뷰 성능 저하)

가장 긴 시간이 걸린 모든 뷰의 목록을 내림차순으로 보여줍니다. 이 목록은 기준선에 대한 비교가 아니라 평균 로드 기간을 기반으로 합니다. 기간, 게시자, 사이트 또는 특정 뷰로 필터링하여 이 목록을 좁힐 수 있습니다.

- 뷰를 클릭하면 로드 시간에 대한 세부 정보가 표시됩니다. 또한 이 작업이 실행되는 동안 보고된 관련 인시던트와 전체 환경 작업도 볼 수 있습니다.
- 통합 문서를 클릭하면 특정 통합 문서에 대한 세부 정보가 표시됩니다.

## 이 작업을 수행할 수 있는 사용자

모든 Resource Monitoring Tool 사용자는 차트를 볼 수 있습니다.

## 관련 항목

- [Tableau Resource Monitoring Tool 로 Tableau Server 성능 모니터링](https://help.tableau.com/current/server-linux/ko-kr/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 성능 차트](https://help.tableau.com/current/server-linux/ko-kr/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool 콘텐츠 페이지](https://help.tableau.com/current/server-linux/ko-kr/rmt-content-pages.htm)