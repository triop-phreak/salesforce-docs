---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 199a36b925d3c6c37509c1a098e306ea31edde21ecd2fa960ce0a4d1036f8d1c
title: Tableau Resource Monitoring Tool 성능 차트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b908d5da704a79855617f48ab65721e1965db4679ca8893c042879c40b80d1fd
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 성능 차트

Tableau Resource Monitoring Tool에는 하드웨어 리소스 사용량, 사용자 작업 및 Tableau Server 프로세스 상태 등 다양한 성능 메트릭을 모니터링하고 분석하는 데 도움이 되는 대시보드가 포함됩니다. 대시보드는 성능 병목 현상과 Tableau Server의 전체 상태를 식별하는 데 유용할 수 있습니다.

이 항목에서는 **Performance**(성능) 페이지의 차트에 대한 정보를 설명합니다. 성능 페이지는 Tableau Server의 전체 상태에 대한 대시보드 뷰를 제공하며 다음과 같은 탭을 포함합니다.

1. **Environment(환경):** 선택한 환경과 관련된 성능 메트릭의 대시보드입니다.
2. **Servers(서버):** 하드웨어 리소스 메트릭에 중점을 둡니다.
3. **Insights(인사이트):** 가장 느린 뷰와 가장 긴 추출 새로 고침을 하이라이트합니다.
4. **Status(상태):** Tableau Server 프로세스 상태입니다. 노드의 각 프로세스에 대한 정보(활성, 사용 중 또는 중단)를 보여줍니다. Tableau Server 설정 페이지에서 보는 것과 유사합니다.

![Tableau Server의 성능 드롭다운입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-perf-charts-tabs.png)

## Environment(환경) 탭

환경 탭의 차트는 Tableau Server의 상태를 전체적으로 보여줍니다.

- 페이지의 왼쪽에는 리소스 관련 메트릭(성능, Tableau 프로세스 및 백그라운드 작업)이 있습니다.
- 차트의 오른쪽은 사용자 활동 및 영향(동시 사용자, 느린 뷰 로드 요청 및 총 뷰 로드 요청 수)에 중점을 둡니다.

> [!TIP]
> 
> **탐색 팁:**  
> 페이지의 왼쪽 위에서 이 페이지의 모든 차트에 적용되는 일정을 선택할 수 있습니다. 특정 차트의 부분을 선택(범위 선택)하여 시간 범위를 선택할 수도 있습니다.  
> \- 하드웨어 성능 및 백그라운드 작업 차트에서 범위를 선택하면 일정이 이 탭의 모든 차트에 대한 필터로 작용합니다.  
> \- 느린 뷰 로드와 사용자 작업 차트에서 범위를 선택하면 선택한 시간 범위에 대한 세부 정보를 제공하는 작업 페이지로 자동으로 이동됩니다.

### Performance(성능) 차트

이 차트의 정보는 각 Tableau Server 노드에 대한 하드웨어 리소스의 전체 상태 및 사용량을 보여줍니다. 이 차트에 포함되는 하드웨어 리소스는 CPU, 메모리, 디스크 큐 및 네트워크입니다.

**참고:** Linux에서 실행되는 Tableau Server에서는 네트워크 정보를 사용할 수 없으며 현재 지원되지 않습니다.

### Tableau Processes(Tableau 프로세스) 차트

이 차트를 사용하면 특정 노드 및 노드에서 실행되는 프로세스에 대한 세부 정보를 확인할 수 있습니다. **2021.4부터는** 외부 리포지토리, 외부 파일 저장소 및 독립 게이트웨이와 같이 Tableau Server 클러스터 외부에 구성된 프로세스와 클러스터 컨트롤러 같은 몇 가지 예외를 제외한 거의 모든 Tableau Server 프로세스가 추적됩니다. 이 차트를 사용하면 특정 노드에서 CPU 또는 메모리 활용률을 높이는 프로세스를 식별할 수 있습니다. 이 차트는 선택한 기간에 노드에서 가장 많은 리소스를 사용하는 상위 10개 프로세스를 하이라이트하도록 동적으로 업데이트됩니다.

**참고:** tabprotosrv, postgres 및 gateway와 같은 일부 Tableau Server 하위 프로세스는 RMT 서버에서 캡처되지 않으며 성능 차트와 Tableau 프로세스 차트의 모든 값 합계 간에 명백한 불일치가 발생할 수 있습니다.

### Background Tasks(백그라운드 작업) 차트

이 차트는 백그라운드 작업의 볼륨에 대한 개요를 작업 유형별로 범주화하여 보여줍니다. 설정/해제 단추를 사용하여 작업의 총 수, 작업 기간의 중앙값 및 선택한 기간의 런타임을 보여주는 히스토그램을 볼 수 있습니다. 이렇게 하면 오래 실행되는 작업을 빠르게 드릴다운하여 확인할 수 있습니다.

### Concurrent Users(동시 사용자) 차트

이 차트는 선택한 기간에 요청을 전송한 사용자 수를 보여줍니다.

**참고:** 이 차트의 일부를 선택하면 관련된 작업 페이지로 자동으로 이동하며 특정 기간에 대한 정보가 표시됩니다.

### Slow View Load Requests(느린 뷰 로드 요청) 차트

이 차트는 각 뷰에 설정된 **기준선**을 사용하여 뷰를 렌더링하는 데 소요되는 시간을 비교함으로써 예상보다 시간이 오래 걸리는지 여부를 결정합니다.

**버전 2021.4**에서 기준선은 특정 통합 문서가 성공적으로 렌더링되는 처음 10회의 중앙값을 계산하여 설정됩니다.

**버전 2021.4.1** 이상에서 기준선은 특정 통합 문서가 성공적으로 렌더링되는 50회 중에서 95번째 백분위수를 계산하여 설정합니다.

기준선이 설정된 후에는 이후 동일한 통합 문서가 렌더링될 때마다 통합 문서를 로드하는 데 소요되는 시간이 해당 기준선과 비교됩니다. 뷰 렌더링에 소요된 시간이 예상 범위 안에 포함되는지, 아니면 다양한 수준으로 예상 범위를 벗어나는지에 따라 다음과 같이 범주화됩니다.

- **Normal(정상):** <=2배 기준선
- **Long(김):** >=2배 기준선
- **Very Long(매우 김):** >=4배 기준선
- **Failed(실패):** 로드되지 않거나 오류가 발생함

이 기준선 및 비교는 뷰의 초기 렌더링에만 적용됩니다. 필터 선택과 같은 후속 동작에 적용됩니다. 또한 새 버전의 통합 문서를 게시하는 경우 기준선 재계산이 트리거됩니다.

**참고:** 이 차트의 일부를 선택하면 관련된 작업 페이지로 자동으로 이동하며 특정 기간에 대한 정보가 표시됩니다.

이 차트를 사용하는 방법과 뷰 렌더링을 통해 성능을 조사하는 방법에 대한 자세한 내용은 [느린 뷰 로드 요청 조사](https://help.tableau.com/current/server-linux/ko-kr/rmt-slow-view-load-requests.htm)를 참조하십시오.

### Total View Load Requests(총 뷰 로드 요청 수) 차트

이 차트는 특정 기간에 렌더링된 뷰의 수를 전반적으로 보여줍니다. 이 차트는 특정 인시던트의 영향 범위를 평가할 때 유용합니다.

**참고:** 이 차트의 일부를 선택하면 관련된 작업 페이지로 자동으로 이동하며 특정 기간에 대한 정보가 표시됩니다.

## Server(서버) 탭

이 탭의 차트는 **Environment**(환경) 탭의 **Performance**(성능) 차트를 자세히 보여줍니다.

## Insights(인사이트) 탭

### Slowest Views(가장 느린 뷰)

이 차트는 평균 뷰 로드 기간으로 정렬되는 가장 느린 뷰를 보여줍니다. 주황색 점 표시기는 뷰의 최장 로드 기간을 나타냅니다. 여기에 나타나는 기간은 사용할 수 있는 데이터의 전체 기간이며 기본값은 2주입니다.

### Longest Extract Refreshes(가장 긴 추출 새로 고침)

이 차트는 기간으로 정렬되는 가장 느린 추출 새로 고침 작업을 보여줍니다. 데이터 원본 추출과 통합 문서 추출 모두 고려됩니다. 이름 옆에 있는 아이콘으로 구분할 수 있습니다. 여기에 나타나는 기간은 사용할 수 있는 데이터의 전체 기간이며 기본값은 2주입니다.

## Status(상태) 탭

이 탭에는 Tableau Server 프로세스와 Tableau Server 클러스터의 각 노드에 대한 상태가 나열됩니다. 외부 리포지토리, 외부 파일 저장소 및 독립 게이트웨이 등 Tableau Server 클러스터 외부에 구성된 Tableau Server 프로세스는 여기에 포함되지 않습니다.

## 이 작업을 수행할 수 있는 사용자

모든 Resource Monitoring Tool 사용자는 차트를 볼 수 있습니다.

## 관련 항목

- [Tableau Resource Monitoring Tool 로 Tableau Server 성능 모니터링](https://help.tableau.com/current/server-linux/ko-kr/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 작업 페이지](https://help.tableau.com/current/server-linux/ko-kr/rmt-activity-charts.htm)
- [Tableau Resource Monitoring Tool 콘텐츠 페이지](https://help.tableau.com/current/server-linux/ko-kr/rmt-content-pages.htm)