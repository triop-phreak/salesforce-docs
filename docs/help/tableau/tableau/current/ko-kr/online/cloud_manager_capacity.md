---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 219547f566dd379167dc8a70028a709e4e61928516e3fe9e3740960a2d925e29
title: Tableau Cloud Manager에서 관리되는 용량
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ee26465d362981f3dd4efc6cbfa196c8e32a2293f98057219bb03a5f44e7c4b
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager에서 관리되는 용량

용량 관리는 TCM(Tableau Cloud Manager)의 용량 페이지에 있는 기능 모음입니다.TCM의 용량 관리를 통해 클라우드 관리자는 테넌트 내 여러 사이트에 걸쳐 리소스가 어떻게 분배되는지에 대해 더 명확한 가시성과 제어력을 확보할 수 있습니다.

![TCM의 용량 페이지 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_homepage.png)

2026년 5월(Tableau 2026.1)부터 용량은 고정된 사이트 제한과 테넌트 수준에서 구성 가능한 사이트 제한이 결합된 것입니다.특정 기능은 테넌트 수준 제한(클라우드 제한이라고도 함)으로 통합되어 공유 용량 풀을 형성합니다.Cloud 관리자는 이 풀을 활용하여 가장 필요한 사이트에 용량을 할당할 수 있습니다.

TCM을 통해 관리할 수 있는 용량 유형은 다음과 같습니다.

- [추출 동시성](#extracts)
- [추출 API](#extract_apis)
- [구독 동시성](#subscriptions)
- [게시 API](#publish_apis)
- [흐름 동시성](#flows)
- [VizQL 데이터 서비스 API](#vds_apis)
- [비주얼리제이션](#visualizations)(용량 기반 모델로 라이선스가 부여된 경우)
- [Pulse 요약문](#pulse_digests)(용량 기반 모델로 라이선스가 부여된 경우)

**참고:**

- TCM에서 관리할 수 있는 용량 유형은 인프라가 발전함에 따라 변경될 수 있습니다.
- Tableau Cloud 버전, Creator 라이선스 수에 따라 또는 Viewer(뷰어)에 대한 용량 기반 라이선스 모델 사용을 통하여 용량을 늘릴 수 있습니다.

이 항목에서는 테넌트 수준 용량에 대해 다룹니다. 이 용량은 구성 가능하며, TCM을 사용하여 테넌트 내의 여러 사이트에 걸쳐 할당할 수 있습니다.고정된 제한이 있는 용량, 이러한 제한에 대한 최적화 및 문제 해결 제안 사항에 대해서는 [사이트에 설정된 용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm)을 참조하십시오.

### TCM의 용량 관리 이점

TCM의 용량 관리는 다음과 같은 이점을 제공합니다.

- **선제적 가시성.**테넌트 수준 용량 및 사이트 용량 제한을 볼 수 있습니다.소비 데이터 및 하이라이트를 사용하면 사이트가 제한에 근접하거나 도달할 때 적시에 조치를 취하여 사용자에게 미치는 영향을 줄일 수 있습니다.
- **리소스를 재분배할 수 있는 유연성.**사용량 및 비즈니스 요구 사항에 따라 사이트 간에 테넌트 수준 용량을 이동할 수 있습니다.
- **중앙 집중식 관리.**TCM에서 테넌트 수준의 할당을 관리할 수 있습니다.용량을 보거나 조정하기 위해 특정 사이트의 사이트 관리자일 필요가 없습니다.
- **성장 지원.**새 사이트, 계절적 급증 또는 기타 수요가 높은 기간에 대비하여 용량을 예약할 수 있습니다.

## TCM의 용량

용량 페이지에는 세 가지 범주의 정보가 표시됩니다.

- **클라우드 제한:** 클라우드 제한은 테넌트에 있는 사이트를 위한 용량 풀입니다.용량 값은 사용 가능한 최대 용량을 나타냅니다.
- **기본 사이트 제한:** 기본 사이트 제한은 제한을 사용자 지정하지 않은 모든 새 사이트에 할당되는 용량입니다.
- **리소스 할당 및 사용량:** 테넌트의 여러 사이트에 걸쳐 리소스 할당 및 소비를 모니터링하는 대시보드입니다.소비량은 용량 유형에 따라 동시성 사용량 또는 속도 제한 사용량으로 표시되며, 제한이 특정 임계값에 도달하면 시각적 표시기를 통해 하이라이트됩니다.자세한 내용은 [Tableau Cloud Manager의 용량 메트릭](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_metrics.htm)을 참조하십시오.

**참고:** TCM의 속도 제한 사용 용량은 시간 단위로 측정되며, 사용 가능한 경우에 한해 Pulse 요약문은 일 단위로 측정됩니다.

### 추출 동시성

테넌트에는 추출 새로 고침 작업에 지정된 용량이 제공됩니다.추출 용량은 테넌트 내의 사이트가 한 번에 동시에 실행할 수 있는 추출 새로 고침 작업의 수를 의미합니다.

사용 가능한 시스템 리소스에 따라 대기 시간(즉, 작업이 시작되기 전 시간)이 예약된 시작 시간으로부터 15분 이내에 작업을 시작하도록 조정됩니다.

추출 용량을 사용하는 작업은 다음과 같습니다.

- 예약된 새로 고침
- 수동 새로 고침
- 추출 만들기
- 새로 고침을 트리거하는 특정 명령줄 또는 API 호출(예: 데이터를 증분식으로 추가하는 작업)

추출 새로 고침 작업 런타임 및 메모리 크기 제한에 대해서는 [추출 - 일별, 런타임 및 메모리 사용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm#extracts)을 참조하십시오.

**참고:** Tableau Bridge에서 내장된 추출 및 가상 연결을 새로 고치면 사이트의 추출 동시성 용량이 영향을 받습니다.Tableau Bridge의 영향을 받는 용량 유형에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.

### 추출 API

테넌트에는 추출 새로 고침 API 호출에 지정된 용량이 제공됩니다.추출 API 용량은 1시간 동안 사이트에서 수행할 수 있는 호출 수를 의미합니다.

추출 API 용량을 사용하는 호출은 다음과 같습니다.

- **Tableau REST API:**[추출 새로 고침 작업 실행](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#run_extract_refresh_task), [지금 데이터 원본 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_data_source_now) 및 [지금 통합 문서 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau 클라이언트(Python) 라이브러리](https://tableau.github.io/server-client-python/docs/)**:** 추출 새로 고침 작업을 시작하는 호출

**참고:** 호출 횟수가 위에 설명된 API 또는 명령줄 호출 용량을 초과하면 다음 오류 중 하나가 나타납니다. _Unknown 429(알 수 없음 429)_ 또는 _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.(ApiCallError: 429000: 너무 많은 요청 – <작업 유형> ‘api.rest.refresh\_extracts’에 대한 요청이 너무 많습니다.)Please retry after 146 second(s).(146초 후에 다시 시도하십시오.)_

### 구독 동시성

테넌트에는 구독 작업에 지정된 용량이 제공됩니다.구독 용량은 사이트에서 한 번에 동시에 실행할 수 있는 구독 작업의 수를 의미합니다.

사용 가능한 시스템 리소스에 따라 대기 시간(즉, 작업이 시작되기 전 시간)이 예약된 시작 시간으로부터 15분 이내에 작업을 시작하도록 조정됩니다.

구독 용량을 사용하는 작업에는 Tableau Cloud를 통해 직접 생성되는 구독의 이메일 생성이나 이메일 구독을 생성하는 API 호출이 포함됩니다.

구독 작업 런타임 및 이메일 크기 제한에 대해서는 [구독 - 런타임 및 이메일 크기](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm#subscriptions)을 참조하십시오.

### 게시 API

테넌트에는 게시 및 업데이트 작업을 시작하기 위해 게시 API 호출에 지정된 용량이 제공됩니다.

게시 API 용량을 사용하는 호출은 다음과 같습니다.

- **Tableau REST API:**[통합 문서 게시](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#publish_workbook), [데이터 원본 게시](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#publish_data_source), [통합 문서 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_workbook), [데이터 원본 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_data_source), [Tableau Prep 흐름 실행](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau 클라이언트(Python) 라이브러리](https://tableau.github.io/server-client-python/docs/): 통합 문서 및 데이터 원본에 대한 게시 또는 업데이트 작업을 시작하는 호출

### 흐름 동시성

흐름 용량은 리소스 블록으로 측정됩니다.각 리소스 블록은 한 번에 동시에 실행할 수 있는 흐름 작업의 수를 나타냅니다.

사이트의 기본 용량은 동시에 1개의 흐름 작업을 실행하는 용량이며, 이는 리소스 블록 1개를 보유한 것과 같습니다.

사용 가능한 시스템 리소스에 따라 대기 시간(즉, 작업이 시작되기 전 시간)이 예약된 시작 시간으로부터 15분 이내에 작업을 시작하도록 조정됩니다.

**참고:**

- TCM의 용량 관리에는 동시성 사용량과 구성 가능한 제한이 모두 표시됩니다.흐름 동시성 사용량 용량에는 사이트의 _모든_ 흐름 작업이 포함됩니다(사이트용 기본 리소스 블록과 테넌트용으로 구매한 리소스 블록 모두 포함).그러나 추가 흐름 동시성 제한에는 구매한 리소스 블록과 사이트 간에 이동할 수 있는 용량만 포함됩니다.
- 사이트의 기본 리소스 블록은 TCM에서 볼 수 없으며 사이트 간에 이동할 수도 없습니다.

사용자 요청률, 흐름 작업 런타임 및 메모리 사용량 제한에 대해서는 [흐름 - 사용자 요청, 일별, 런타임 및 메모리 사용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm#flows)을 참조하십시오.

### VizQL 데이터 서비스 API

테넌트에는 [VDS(VizQL 데이터 서비스) API](https://help.tableau.com/current/api/vizql-data-service/ko-kr/index.html)를 사용하는 호출에 지정된 용량이 제공됩니다.VDS API 용량은 1시간 동안 사이트에서 수행할 수 있는 VDS API 호출 수를 의미합니다.

**참고:**

- 조직에서 UBL(사용량 기반 라이선스)을 사용하는 경우 이 용량은 TCM에 표시되지 않습니다.이는 계정 관리의 기준이 구성 가능한 용량 제한이 아닌 사용량이기 때문입니다.
- 조직에서 용량 기반 라이선스를 사용하는 경우 VDS API 용량은 비주얼리제이션 용량에 따라 결정됩니다.

### 비주얼리제이션

TCM의 비주얼리제이션 용량은 용량 기반 라이선스 모델을 통해 사용할 수 있으며, 이는 대시보드 및 뷰를 로드하고, 뷰 데이터를 새로 고치고, [VDS(VizQL 데이터 서비스) API](https://help.tableau.com/current/api/vizql-data-service/ko-kr/index.html)를 호출하고, Pulse 메트릭을 탐색하며 [Pulse API](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_pulse.htm)를 호출하기 위해 1시간 동안 사이트에서 실행할 수 있는 테넌트 전체 요청 수를 나타냅니다.

**참고:**

- 용량 기반 라이선스 모델은 여러 사이트에 걸쳐 유연한 테넌트 전체 요청 풀을 제공하지만, 각 사용자는 시간당 600건의 요청 제한을 받습니다.사용자 요청률은 사이트 수준에서 고정되며 TCM에서 구성할 수 없습니다.
- 용량 기반 라이선스 모델을 사용하도록 설정하지 않은 경우 비주얼리제이션 용량은 사이트 수준에서 고정되며 TCM에서 구성할 수 없습니다.자세한 내용은 [비주얼리제이션 - 시간 초과, 요청률, 메모리 사용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm#visualizations)을 참조하십시오.
- 용량 기반 라이선스 모델을 사용하도록 설정하지 않은 경우 VDS API 용량은 독립 실행형 용량 유형으로 추적됩니다.자세한 내용은 [VizQL 데이터 서비스 API](#vds_apis)를 참조하십시오.

### Pulse 요약문

용량 기반 라이선스 모델을 통해 사용할 수 있는 TCM의 Pulse 요약문 용량은 24시간 동안 사이트에서 생성하여 전송할 수 있는 예약된 요약문 수를 나타냅니다.

**참고:** Pulse 요약문의 역할 기반 사용량 모델에는 용량 제한이 없습니다.

## 용량 관리

아래 드롭다운 화살표 단추를 클릭하여 각 섹션을 확장하십시오.

### 용량 관리에 도입된 변경 사항

드롭다운 화살표 단추를 클릭하여 섹션을 확장하고 TCM의 용량 관리에 도입된 변경 사항을 확인합니다.

#### 사이트 할당 변경 사항

용량 관리 이전에는 사이트에 고정된 용량 제한 집합이 있었습니다.

2026년 5월(Tableau 2026.1)부터는 일부 용량 제한이 테넌트 수준 제한(일명, 클라우드 제한)으로 통합되어 Cloud 관리자가 테넌트의 사이트 간에 용량을 할당하거나 기존 또는 신규 사이트에 필요한 상황에 대비해 용량을 보류할 수 있는 유연성이 제공됩니다.

#### 추출 동시성 변경 사항

용량 관리 이전에는 Advanced Management Add-on이 있는 사이트나 Tableau+ 또는 Enterprise Edition 라이선스가 부여된 사이트가 25개의 동시 추출 새로 고침 용량으로 생성되었습니다.

2026년 5월(Tableau 2026.1)부터는 모든 새 사이트에 기본 제한인 10개의 동시 추출 새로 고침 용량으로 프로비저닝됩니다.Cloud 관리자는 이 기본값을 변경할 수 있습니다.

#### 흐름 동시성 변경 사항

용량 관리 이전에는 흐름 리소스 블록이 사이트에 자동으로 프로비저닝되었습니다.

2026년 5월(Tableau 2026.1)부터는 흐름 리소스 블록이 테넌트 수준에서 할당됩니다.Cloud 관리자는 구매한 리소스 블록을 필요한 사이트에 할당할 수 있습니다.

**참고:**

- 용량 페이지에서는 구매한 리소스 블록 제한만 구성할 수 있습니다.
- 각 사이트는 하나의 리소스 블록을 할당받고, 이는 테넌트의 다른 사이트로 이동할 수 없습니다.

#### 라이선스 모델 추가

Tableau Cloud의 용량을 늘리려면 2026년 7월(Tableau 2026.2)에 도입된 용량 기반 라이선스 모델을 사용하도록 설정하면 됩니다.용량 기반 라이선스 모델인 용량 기반 Viewer Block은 추출, 추출 API, 게시 API 및 구독과 같은 용량 유형에 대해 해당 버전의 기본 용량을 대체합니다.새 모델에서는 예약된 Pulse 요약문에 대한 용량과 추가 비주얼리제이션 용량도 제공됩니다.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">용량 유형</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">사용량 기반</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">용량 기반</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 테넌트당 최대 15개 동시 작업</p><p><b>Enterprise:</b> 최대 25개 동시 작업(테넌트당 Creator 라이선스 10개마다 추가 작업 1개 포함)</p><p><b>Cloud+, Tableau+:</b> 최대 50개 작업(테넌트당 Creator 라이선스 5개마다 추가 작업 1개 포함)</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트당 15개 동시 작업</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 API</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 테넌트당 120회 호출</p><p><b>Enterprise:</b> 240회 호출(테넌트당 Creator 라이선스마다 매시간 추가 호출 1회 포함)</p><p><b>Cloud+, Tableau+:</b> 480회 호출(테넌트당 Creator 라이선스 1개마다 매시간 추가 호출 2회 포함)</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트당 매시간 1,000회 호출</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">흐름</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 사이트당 리소스 블록 1개</p><p><b>Enterprise, Cloud+, Tableau+:</b> 구매한 리소스 블록에 따라 테넌트당 개수가 다름</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">해당 없음</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">게시 API</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 테넌트당 매시간 800회 호출</p><p><b>Enterprise:</b> 1,200회 호출(테넌트당 Creator 라이선스 2개마다 매시간 추가 호출 1회 포함)</p><p><b>Cloud+, Tableau+:</b> 2,400회 호출(테넌트당 Creator 라이선스 1개마다 매시간 추가 호출 1회 포함)</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트당 매시간 1,000회 호출</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse 요약문</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">해당 없음</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트당 매일 1,000회 호출</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">구독</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b> 테넌트당 최대 20개 동시 작업</p><p><b>Enterprise:</b> 최대 25개 동시 작업(테넌트당 Creator 라이선스 10개마다 작업 1개 추가)</p><p><b>Cloud+, Tableau+:</b> 최대 50개 동시 작업(테넌트당 Creator 라이선스 5개마다 작업 1개 추가)</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">테넌트당 25개 동시 작업</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>사이트별로 사용자당 매시간 최대 600회 호출</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>사이트별로 사용자당 최대 600회 호출</p><p>테넌트당 매시간 300회 호출</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL 데이터 서비스 API</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">테넌트별로 매시간 Creator 라이선스 1개마다 100회 호출</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">해당 없음</td></tr></tbody></table>

### 자주 묻는 질문(FAQ)

드롭다운 화살표를 클릭하여 섹션을 확장하고 용량 관리 질문과 대답을 확인하십시오.

#### 사이트 제한이 여전히 존재합니까?

예, 용량 페이지에 표시되는 용량은 테넌트 수준에서 관리됩니다.즉, 사이트 제한은 테넌트가 사용할 수 있는 용량을 초과할 수 없습니다.용량 페이지에 표시되지 않는 용량은 여전히 해당 사이트 전용 용량이며, 테넌트의 다른 사이트에 재할당할 수 없습니다.

#### 관리할 수 있는 용량으로는 무엇이 있습니까?

TCM에서 관리할 수 있는 용량은 다음과 같습니다.

- 추출 동시성
- 구독 동시성
- 추출 API 호출
- 흐름 동시성
- 게시 API 호출
- VizQL 데이터 서비스 호출
- 비주얼리제이션(용량 기반 모델로 라이선스가 부여된 경우)
- Pulse 요약문(용량 기반 모델로 라이선스가 부여된 경우)

#### 용량 페이지에서 수행할 수 있는 작업은 무엇입니까?

- 테넌트의 용량 허용량 보기
- 테넌트의 사이트에 할당된 용량 보기
- 테넌트의 사이트 간 제한 관리 및 재할당
- 테넌트의 사이트 전체에서 용량 사용량에 대한 인사이트 및 권장 사항 액세스

#### 사이트 관리자가 아닌 경우 사이트에 용량을 할당할 수 있습니까?

예, 용량 할당은 TCM(Tableau Cloud Manager)의 테넌트 수준에서 처리됩니다.특정 사이트의 사이트 관리자인지 여부와 관계없이 테넌트에 있는 사이트의 용량을 보고 할당하려면 Cloud 관리자여야 합니다.

#### 제한은 어떻게 결정됩니까?

용량 허용량은 Tableau 에디션과 Creator 라이선스 수를 기준으로 계산됩니다.2026년 7월부터 용량 기반 라이선스 모델에 기반하여 용량 허용량을 계산할 수도 있습니다.

#### 용량이 부족하여 새 사이트를 만들 수 없는 경우 어떻게 됩니까?

정의된 기본 사이트 제한으로 인해 새 사이트를 만들 수 있는 용량이 부족한 경우 사이트는 Tableau에 정의된 최소 용량 제한으로 만들어집니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>용량 유형</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>최소 용량 제한</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">구독 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">게시 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">흐름 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL 데이터 서비스 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 요약문(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

테넌트에서 최소 용량이 부족하면 사이트 만들기 오류가 표시됩니다.자세한 내용은 아래의 [용량 관리 문제 해결](#troubleshoot) 섹션을 참조하십시오.

#### 비주얼리제이션 용량이 초과되면 어떻게 됩니까?

사이트가 비주얼리제이션 용량을 초과하면 TCM에 사용량이 경고 및 중요 임계값을 초과함을 알리는 표시기가 표시됩니다.

또한 특정 임계값에 도달하면 제한을 알리는 이메일 알림이 모든 Cloud 관리자에게 전달됩니다.사이트별 임계값에 도달할 때마다 시간당 최대 1개의 이메일을 받게 됩니다.

표시기와 이메일 알림은 모두 용량이 얼마나 초과되었는지에 대해 미리 알 수 있도록 설계되었습니다.이러한 알림은 Cloud 관리자가 사이트에서 연속성과 사용자 액세스를 유지하면서 과도한 사용 추세를 모니터링할 수 있도록 고안된 것입니다.

### 사이트 제한 사용자 지정

테넌트의 각 사이트에는 용량 제한이 할당됩니다.각 사이트의 용량 요구 사항에 따라 용량 제한을 재할당하거나 수정할 수 있습니다.

1. Cloud 관리자로 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 용량 페이지로 이동합니다.
3. 용량 페이지에서 사이트 제한 사용자 지정 단추를 클릭합니다.
4. 특정 사이트의 용량 유형 아래에서 새 용량 제한을 입력하거나 위쪽 또는 아래쪽 화살표를 클릭하여 용량 제한을 조정합니다.
    
    **참고:** 입력하는 값은 해당 용량 유형에서 사용할 수 있는 제한을 초과할 수 없습니다.

![TCM의 용량 페이지에 있는 '사이트 제한 사용자 지정' 구성 페이지의 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_customize_limits.png)

### 기본 용량 제한 변경

테넌트에서 만든 새 사이트마다 기본 용량 제한이 할당됩니다.이러한 제한은 수정할 수 있습니다.

**참고:** 사이트에 사용할 수 있는 기본 용량이 충분하지 않은 경우 최소 용량으로 새 사이트가 만들어집니다.최소 용량도 없으면 Cloud 관리자가 기존 사이트에서 용량을 이동하여 가용 용량을 확보할 때까지 사이트 만들기가 실패하고 오류가 발생합니다.자세한 내용은 [사이트 추가, 이름 변경, 삭제 또는 활성화](https://help.tableau.com/current/online/ko-kr/cloud_manager_sites.htm)를 참조하십시오.

1. Cloud 관리자로 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 용량 페이지로 이동합니다.
3. 용량 페이지에서 기본 사이트 제한 편집 단추를 클릭합니다.
4. 용량 유형 아래에서 새 용량 제한을 입력합니다.

![TCM의 용량 페이지에 있는 '기본 사이트 제한 편집' 구성 페이지의 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_default_limits.png)

## 용량 관리 모니터링

[작업 로그](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm) 이벤트 로그를 사용하여 용량 할당 변경 사항을 모니터링할 수 있습니다.예를 들어 다음과 같은 이벤트 유형을 쿼리할 수 있습니다.

- `[site_capacity_change](https://help.tableau.com/current/online/ko-kr/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/ko-kr/activity_log_tenant_schema.htm#site-capacity-default-change)`

## 용량 관리 문제 해결

이 섹션은 TCM의 용량 관리와 관련하여 발생할 수 있는 문제를 해결하는 데 도움이 됩니다.

### 새 사이트를 추가할 수 없음

테넌트에 사이트를 추가할 때 다음 오류가 표시됩니다.

_'사용 가능한 용량이 부족하여 사이트를 만들 수 없습니다. 기본 사이트 제한을 편집하거나 클라우드 제한을 사용자 지정한 후 다시 시도하십시오.'_

이 문제는 새 사이트를 만드는 데 사용할 수 있는 최소 용량이 충분하지 않은 경우에 발생할 수 있습니다. 테넌트 내의 모든 사이트는 정상적으로 작동하기 위해 최소한의 용량이 할당되어야 합니다. 이 문제를 해결하려면 테이블에서 최소 용량 제한(Tableau에 정의됨)을 검토하고 새 사이트에서 사용할 수 있는 용량을 더 확보해야 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>용량 유형</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>최소 용량 제한</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">추출 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">구독 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">게시 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">흐름 동시성</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL 데이터 서비스 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 요약문(용량 기반 모델로 라이선스가 부여된 경우)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

용량을 추가로 확보하려면 다른 사이트의 용량을 이동하여 할당되지 않은 용량을 늘리는 것이 좋습니다.

1. Cloud 관리자로 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 용량 페이지로 이동합니다.
3. 용량 페이지에서 사이트 제한 사용자 지정 단추를 클릭합니다.
4. 사용 가능한 용량을 보유한 사이트 및 용량 유형을 식별합니다.
5. 값을 입력하거나 용량 유형 옆에 있는 아래쪽 화살표 단추를 선택하여 용량 제한을 줄입니다.
6. 완료하면 저장을 클릭합니다.

용량 제한을 사용자 지정하여 사용 가능한 용량을 확보한 후, 새 사이트를 다시 추가합니다. 사이트 추가에 대한 자세한 내용은 [사이트 추가, 이름 변경, 삭제 또는 활성화](https://help.tableau.com/current/online/ko-kr/cloud_manager_sites.htm)를 참조하십시오.

### 사이트 제한 축소 메시지

용량 페이지의 용량 관리 대시보드에 빨간색(오류) 표시기가 표시되고 권장 사항 열에 '사이트 제한 축소' 메시지가 표시되면 총 사이트 제한이 테넌트 제한(클라우드 제한이라고도 함)을 초과합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

이 문제의 가장 일반적인 이유는 Creator 라이선스 수량이 변경된 경우이며 규정 준수 문제를 방지하기 위해 즉시 해결해야 합니다.이 문제를 해결하려면 [Tableau Cloud Manager에서 관리되는 용량](#customize)에 설명된 단계에 따라 용량을 다시 할당하여 제한을 초과하는 사이트의 용량을 이동하면 됩니다.

![용량이 규정을 준수하지 않는 여러 사이트를 보여주는 '사이트 제한 사용자 지정' 페이지의 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**참고:** 제한을 사용자 지정한 후 총 사이트 할당이 계속해서 테넌트의 제한을 초과하면 용량을 최소 제한으로 줄이라는 메시지가 표시됩니다.최소 제한을 수락한 후 사이트 제한 사용자 지정 페이지로 돌아가서, 테넌트 수준에서 허용되는 제한 범위 내에서 각 사이트의 용량을 조정할 수 있습니다.

!['최소 사이트 제한으로 재설정' 대화 상자의 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_troubleshoot_reset_limits.png)

### 용량 업데이트 API 오류

프로그래밍 방식으로 제한을 재할당하기 위해 [용량 업데이트](https://help.tableau.com/current/api/cloud-manager/ko-kr/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) REST API 메서드를 사용하는 경우, 요청이 사용 가능한 용량보다 많거나 Tableau에서 정의한 최소 제한보다 적은 용량을 할당하려고 하면 업데이트 오류가 발생할 수 있습니다.

API에서 다음과 같은 오류 코드 및 메시지가 반환될 수 있습니다.

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**207 업데이트 오류를 해결하려면:**

1. 오류 응답을 검토하여 제한을 초과한 용량 유형을 식별합니다.
2. API를 호출하기 전에 TCM의 용량 페이지에서 사용 가능한 테넌트 수준 제한을 확인합니다.
3. 사이트 할당이 테넌트의 제한을 초과하지 않아야 합니다.

**400 업데이트 오류를 해결하려면:**

- 용량을 업데이트하는 사이트가 활성 사이트인지 확인합니다.일시 중단된 상태의 사이트에 대한 용량 업데이트는 지원되지 않습니다.

### 너무 많은 이메일 알림

'조치 필요: '<site\_name>'에 대해 150%의 비주얼리제이션 용량이 제한을 초과함'이라는 이메일 알림이 너무 많이 수신됩니다.

사이트가 비주얼리제이션 용량을 초과하는 경우, 사용량이 특정 임계값 제한을 초과할 때마다 이메일 알림이 전송됩니다.이러한 알림은 사이트별로 특정 임계값에 도달할 때마다 시간당 한 번의 이메일로 제한됩니다.이러한 알림을 너무 자주 받는 경우 사이트 간에 용량을 재할당하거나 용량 기반 Viewer Block을 추가로 구매하여 비주얼리제이션 사용을 원활히 지원하는 것이 좋습니다.

용량을 재할당하려면 [사이트 제한 사용자 지정](#custom)을 참조하십시오.용량 기반 Viewer Block을 구매하려면 Tableau 계정 관리자가 있는 경우 계정 관리자에게 문의하십시오.