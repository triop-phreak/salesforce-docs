---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a4032044fbf7f9c95c0ecfc2ffa40dc10bfb034c3eaf2f5cb49301caea1aced
title: 사이트에 설정된 용량
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc625f94fb8dc60320bb2ab2f0ed533d2778c5723e6fb728befec38e262c650f
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에 설정된 용량

Tableau 사이트가 만들어질 때 저장소, 비주얼리제이션 렌더링 및 시스템 응답성을 최적화하기 위해 용량 제한이 설정됩니다.

이 항목에서는 사이트 수준의 고정된 용량에 대해 설명합니다.여기에 언급된 용량이 모든 제품 제한을 포함하는 것은 아닙니다.테넌트의 사이트 전체에 할당할 수 있는 테넌트 수준 용량은 [Tableau Cloud Manager에서 관리되는 용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm)을 참조하십시오.

## 사이트 수준에 설정된 용량

다음 용량 유형은 사이트 수준에서 고정됩니다.

- [저장소](#storage)
- [추출 - 일별, 런타임 및 메모리 사용량](#extracts)
- [구독 - 런타임 및 이메일 크기](#subscriptions)
- [흐름 - 사용자 요청, 일별, 런타임 및 메모리 사용량](#flows)
- [비주얼리제이션 - 시간 초과, 요청률, 메모리 사용량](#visualizations)
- [추가 API 및 명령줄 호출](#apis)

### 저장소

사이트에는 사이트 및 개별 콘텐츠 저장소 용량이 제공됩니다.

- **사이트 저장소:** 사이트에는 1TB의 저장소 용량이 제공됩니다.통합 문서, 게시된 데이터 원본 및 흐름이 이 저장소 용량에 포함됩니다.
    
    **참고:**
    
    - Enterprise 버전, Tableau+ 버전 또는 Advanced Management Add-on이 있는 기존 사이트에는 5TB의 사이트 저장소가 제공됩니다.
    - Tableau Bridge에서 생성된 추출은 사이트 저장소에 영향을 미칩니다.Tableau Bridge의 영향을 받는 용량 유형에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.
- **개별 통합 문서, 게시된 데이터 원본 및 흐름 크기:** 개별 통합 문서, 데이터 원본(라이브 또는 추출) 또는 사이트에 게시된 흐름은 25GB를 초과해서는 안 됩니다.최적의 성능을 유지하고 쿼리 사용량 및 런타임 제한과 같은 다른 제약을 방지하기 위해 콘텐츠가 이 크기를 초과해서는 안 됩니다.
    
    **참고:**
    
    - 추출 데이터 원본의 크기가 10GB를 초과하는 경우 데이터베이스에 대한 라이브 연결을 사용하거나 추출에서 데이터를 집계하여 크기를 줄이거나 증분 추출을 사용하는 것이 좋습니다.큰 전체 추출을 자주 게시하거나 새로 고치는 경우 시간이 낭비될 수 있으며 대개 더 효율적인 데이터 새로 고침 전략을 고려해야 한다는 의미입니다.
    - Tableau Bridge에서 생성된 추출에는 크기 제한이 적용됩니다.Tableau Bridge의 영향을 받는 용량 유형에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.

### 추출 - 일별, 런타임 및 메모리 사용량

사이트에는 추출 새로 고침, 일별 작업, 런타임 및 메모리 사용량에 지정된 용량이 제공됩니다.

**참고:** Tableau Bridge에서 내장된 추출 및 가상 연결을 새로 고치면 사이트의 추출 일별, 런타임 및 메모리 사용량 용량이 영향을 받습니다.Tableau Bridge의 영향을 받는 용량 유형에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.

- **일별 작업:** 일별 작업 용량은 각 사이트가 사이트의 모든 작업을 수행하기 위해 Creator 라이선스당 하루에 소비할 수 있는 공유된 시간입니다.백그라운더라고 하는 서버 프로세스가 이러한 작업을 시작하고 수행합니다.더 많은 Creator 라이선스가 있는 사이트에는 더 많은 일별 작업(백그라운더) 용량이 제공되므로 대규모 사이트 사용자의 요구 사항을 충족시킬 수 있습니다.
    
    예를 들면 다음과 같습니다.
    
    | 사이트의 라이선스 수... | 기본 시간의 배수 | 일별 작업 용량 |
    | --- | --- | --- |
    | 10개의 Creator 라이선스 | 8시간 | 최대 **80시간/일** |
    | 50개의 Creator 라이선스 | 8시간 | 최대 **400시간/일** |
    
    일별 작업 용량은 매일 24:00:00 UTC(협정 세계시)에 재설정됩니다.
    
    #### 추출 새로 고침 정보
    
    일별 작업 용량을 사용하는 새로 고침 작업에는 예약된 새로 고침, 수동 새로 고침 및 특정 명령줄 또는 API 호출을 사용하여 시작할 수 있는 전체 및 증분 새로 고침과 추출 만들기가 포함됩니다.
    
    **참고:**
    
    - 사이트의 일별 새로 고침 용량에 남은 시간이 있는 한 새로 고침 작업이 시작됩니다.
    - 사이트가 일별 새로 고침 용량의 70%, 90% 및 100%에 도달하면 사이트 관리자에게 이메일 알림이 전송됩니다.
    - 사이트의 일별 새로 고침 용량이 모두 사용된 경우 모든 후속 추출 새로 고침이 취소되고 콘텐츠 소유자에게 새로 고침 취소를 알리는 이메일 알림이 전송됩니다.
- **작업 런타임:** 각 추출 새로 고침 작업 유형에는 최대 2시간(120분 또는 7,200초)의 런타임이 있습니다.새로 고침 작업이 최대 런타임에 도달하면 시간 초과 오류가 나타납니다.이 오류에 대한 자세한 내용과 새로 고침 작업이 런타임 용량 내에서 유지되도록 추출을 수정하는 방법에 대해서는 [추출 새로 고침에 대한 시간 제한](https://help.tableau.com/current/online/ko-kr/schedule_add.htm#timeout)을 참조하십시오.
- **새로 고침 메모리 사용량:** 사이트는 추출 새로 고침에 최대 20GB의 메모리만 사용할 수 있습니다.추출을 새로 고치는 데 필요한 메모리의 양은 추출의 크기와 다른 요인에 따라 달라질 수 있습니다.

#### 추출 새로 고침 용량을 최적화하기 위한 팁

추출 사용량이 많은 환경을 관리하는 경우 다음과 같은 몇 가지 최상의 방법에 따라 추출 새로 고침 용량을 최대한 효율적으로 사용하는 것이 좋습니다.

- **사용되지 않는 추출의 새로 고침을 중지합니다**.사이트에 대한 용량을 확보하는 가장 좋은 방법 중 하나는 Tableau Cloud에서 일정을 통해 실행되거나 스크립트를 통해 실행되는 사용되지 않는 추출의 자동 새로 고침을 중지하는 것입니다.새로 고침 일정 삭제에 대한 자세한 내용은 [작업 관리](https://help.tableau.com/current/online/ko-kr/task.htm)를 참조하십시오.
- **새로 고침 빈도를 줄입니다**.사이트에 대한 용량을 확보하는 또 다른 방법은 추출 새로 고침의 빈도를 줄이는 것입니다.예를 들어 추출을 매시간마다 새로 고치는 대신 하루에 한 번 새로 고치거나 업무 시간 중에 최신 데이터가 가장 유용한 때에만 새로 고치는 것이 좋습니다.새로 고침 일정 변경에 대한 자세한 내용은 [작업 관리](https://help.tableau.com/current/online/ko-kr/task.htm)를 참조하십시오.
- **전체 새로 고침 대신 증분 새로 고침을 사용합니다**.추출을 새로 고치는 데 걸리는 시간을 줄이려면 추출의 전체 새로 고침 대신 증분 새로 고침을 수행하는 것이 좋습니다.자세한 내용은 [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)을 참조하십시오.
    
    **참고:** 전체에서 증분 새로 고침으로 변경하는 것은 추출을 게시하기 전에 Tableau Desktop에서 추출에 증분 새로 고침을 구성한 경우에만 Tableau Cloud에서 수행할 수 있습니다.증분 새로 고침에 대한 자세한 내용은 Tableau 사용자 도움말에서 [증분 추출 새로 고침 구성](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm#incremental)을 참조하십시오.
- **추출 연결 대신 라이브 연결을 사용합니다**.데이터를 빈번하게 업데이트해야 하는 뷰, 대시보드 및 통합 문서의 경우 데이터 원본을 추출 연결 대신 라이브 연결을 사용하도록 설정하는 것이 좋습니다.
- **추출의 데이터를 최적화합니다**.추출의 성능을 개선하면 추출을 새로 고칠 때 걸리는 시간도 줄일 수 있습니다.추출의 전체 성능을 개선하기 위해 추출의 데이터에 수행할 수 있는 많은 변경 사항이 있습니다. 예를 들어 사용되지 않는 필드 제거. 필터를 사용하여 사용되지 않는 행 제거 및 날짜 범위 변경이 있습니다.

### 구독 - 런타임 및 이메일 크기

사이트에는 구독 런타임 및 이메일 크기에 지정된 용량이 제공됩니다.

- **작업 런타임:** 각 구독 작업의 최대 런타임은 30분(1,800초)입니다.
- **이메일 크기:** 구독 이메일의 최대 크기는 2MB일 수 있습니다.

### 흐름 - 사용자 요청, 일별, 런타임 및 메모리 사용량

사이트에는 흐름 사용자 요청, 런타임 및 메모리 사용량에 지정된 용량이 제공됩니다.

- **사용자 요청률:** 각 사용자는 한 번에 최대 4개의 활성 흐름 웹 편집 세션을 사용할 수 있습니다.더 많은 세션이 열리면 가장 오래된 세션이 닫힙니다.
- **일별 작업:** 사용자가 리소스 블록당 하루에 최대 24시간 동안 흐름을 실행할 수 있습니다.각 리소스 블록은 사이트에서 한 번에 동시에 실행할 수 있는 흐름 작업의 수를 나타냅니다.동시 흐름 작업을 위한 추가 용량을 구매할 수 있습니다.자세한 내용은 [리소스 블록](https://help.tableau.com/current/online/ko-kr/to_resource_blocks.htm)을 참조하십시오.흐름 용량이 측정되는 방식에 대한 자세한 내용은 [흐름 동시성](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#flows)을 참조하십시오.
- **작업 런타임**: 일별 사이트 허용량 외에도, 단일 개별 흐름 작업의 런타임은 최대 6시간으로 제한됩니다.개별 흐름 실행이 이 6시간 임계값을 초과하면 작업이 자동으로 시간 초과되어 실패합니다.
- **흐름 메모리 사용량:** 한 사이트에서 흐름 작업에 사용할 수 있는 메모리 용량은 최대 19.5GB입니다.

### 비주얼리제이션 - 시간 초과, 요청률, 메모리 사용량

각 사이트에는 뷰라고도 하는 개별 비주얼리제이션을 쿼리하기 위해 지정된 용량이 제공됩니다.아래에서 각 용량 유형에 대한 자세한 내용을 찾을 수 있습니다.

- **유휴 시간 초과:** 사용자가 연속 120분 동안 뷰와 상호 작용하지 않거나 뷰를 편집하지 않은 경우 다시 상호 작용하려면 뷰 또는 저장된 초안을 다시 로드해야 합니다(예: 페이지를 새로 고치거나 배너가 표시되는 경우 다시 연결 단추 클릭).
- **사용자 요청률:** 사이트의 각 사용자는 뷰를 로드하고 새로 고치는 요청을 시간당 최대 600개까지 할 수 있습니다.이 용량에 도달하면 사용자는 뷰와 상호 작용, 편집 및 저장할 수 없습니다.1시간 후 뷰를 새로 고치고 새 뷰를 로드할 수 있습니다.
    
    **참고:**
    
    - 누적 사용자 요청 수가 사이트 수준 요청 비율을 초과하면 사용자는 뷰와 상호 작용하거나 편집 및 저장할 수 없습니다.
    - 개별 사용자 요청률은 모든 라이선스 유형에 적용되지만, 용량 기반 모델은 테넌트 전체 요청률 용량을 추가하며 이는 TCM(Tableau Cloud Manager)에서 구성 가능합니다.자세한 내용은 [비주얼리제이션](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#visualizations)을 참조하십시오.
- **쿼리 메모리 사용량 크기:** 사이트에서 추출 데이터 원본을 사용하는 뷰를 쿼리할 때 사용할 수 있는 메모리 용량은 최대 40GB입니다.뷰를 쿼리하는 데 필요한 메모리의 양은 Tableau에서 뷰의 마크를 생성하는 데 필요한 데이터 조작의 복잡성에 따라 달라질 수 있습니다.

이러한 용량 유형을 초과하는 뷰는 사이트의 다른 뷰를 로드하기에 충분한 시스템 리소스를 확보하기 위해 취소될 수 있습니다.

#### 비주얼리제이션 용량 최적화를 위한 팁

비주얼리제이션 용량을 초과하는 뷰는 Tableau가 뷰를 생성하기 위해 실행해야 하는 쿼리가 지나치게 복잡하다는 의미일 수 있습니다.이와 같은 경우 다음과 같은 팁을 참조하여 쿼리를 최적화함으로써 Tableau Cloud에서 뷰를 로드하는 데 걸리는 시간을 줄일 수 있습니다.대부분의 팁에서 데이터 원본 또는 통합 문서를 편집해야 하며 변경 사항을 적용하려면 Tableau Cloud에 다시 게시해야 합니다.

더 많은 팁을 보려면 Tableau 도움말에서 [통합 문서 성능](https://help.tableau.com/current/pro/desktop/ko-kr/performance_tips.htm) 항목을 참조하십시오.

- **데이터 원본 필터 사용**: 데이터 원본에 대한 필터를 추가하면 뷰에서 생성해야 하는 데이터 양을 줄일 수 있습니다.데이터의 양을 줄이면 뷰 로드 시간을 최소화하는 데 도움이 됩니다.자세한 내용은 Tableau 도움말에서 [데이터 원본에서 데이터 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/filtering_datasource.htm)을 참조하십시오.
- **컨텍스트 필터 사용**: 컨텍스트 필터는 데이터 원본 필터와 유사하지만 시트 수준이 아니라 데이터 원본에서 데이터를 줄입니다.컨텍스트 필터는 다른 필터와 독립적으로 작동하며 뷰에서 생성해야 하는 데이터 양을 상당히 줄일 수 있습니다.데이터의 양을 줄이면 뷰 로드 시간을 최소화하는 데 도움이 됩니다.자세한 내용은 Tableau 도움말에서 [컨텍스트 필터로 뷰 성능 향상](https://help.tableau.com/current/pro/desktop/ko-kr/filtering_context.htm)을 참조하십시오.
- **날짜 범위 줄이기**: 일반적으로 날짜에는 숫자 및 부울 같은 다른 데이터 유형보다 많은 컴퓨팅 성능이 필요합니다.뷰에 날짜 필터가 포함된 경우 생성해야 하는 날짜 범위 또는 날짜 수를 줄여 뷰 로드 시간을 최소화할 수 있습니다.
- **마크 줄이기**: Tableau가 뷰를 생성하려면 마크를 계산해야 하기 때문에 마크 수는 뷰를 로드할 수 있는 속도에 영향을 미칠 수 있습니다.위에 나열된 필터 중 하나를 사용하거나 집합 필터링, 데이터를 집계하는 사용자 지정 SQL 등을 사용하여 마크 수를 줄일 수 있습니다.자세한 내용은 [뷰에서 마크 수 줄이기](https://help.tableau.com/current/pro/desktop/ko-kr/perf_visualization.htm#reduce-the-number-of-marks-on-the-view)를 참조하십시오.

### 추가 API 및 명령줄 호출

사이트에는 API 및 명령줄 호출에 지정된 용량이 제공됩니다.사이트에는 다음을 위한 용량이 있습니다.

- **[작업 쿼리](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#query_job)와 [작업 취소](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#cancel_job)(Tableau REST API) 및 [Tableau 클라이언트(Python) 라이브러리](https://tableau.github.io/server-client-python/docs/):** 사이트는 24시간당 총 20,000회의 호출을 허용합니다.
- [사이트의 사용자 가져오기](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#get_users_on_site)**(Tableau REST API):** 사이트는 분당 5,000회의 호출을 허용합니다.
- [사이트에서 사용자 제거](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site)**(Tableau REST API):** 사이트는 분당 1600회의 호출을 허용합니다.

**참고:** 호출 횟수가 위에 설명된 API 또는 명령줄 호출 수를 초과하면 다음 오류 중 하나가 나타납니다. _Unknown 429(알 수 없음 429)_ 또는 _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.(ApiCallError: 429000: 너무 많은 요청 – <작업 유형> ‘api.rest.refresh\_extracts’에 대한 요청이 너무 많습니다.)Please retry after 146 second(s).(146초 후에 다시 시도하십시오.)_

## 용량 모니터링

사이트 관리자가 몇 가지 기능을 사용하여 사이트의 용량을 모니터링할 수 있습니다.

### 관리 도구

사이트에서 다양한 유형의 활동을 모니터링하는 데 유용한 여러 관리 도구가 있습니다.아래 나열된 기능에 대해 더 많은 용량 사용량 정보를 찾을 수 있습니다.

- **저장소**: 관리자 인사이트 “공간 사용량 통계” 대시보드를 사용하여 사이트의 저장소 용량을 모니터링하고 사이트에서 가장 많은 공간을 차지하는 통합 문서, 데이터 원본 및 흐름이 어떤 것인지 확인할 수 있습니다.탐색 > 관리자 인사이트 > 관리자 인사이트 스타터 > 공간 사용량 통계를 선택합니다.
    
    관리자 인사이트에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.
- **흐름**: 흐름 실행의 성능을 모니터링할 수 있습니다.사이트 상태 > 흐름 성능 기록을 선택합니다.대시보드를 사용하여 흐름 기록 아래에서 마크를 클릭하여 흐름 작업에 대한 세부 정보를 표시합니다.
    
    이 관리 뷰에 대한 자세한 내용은 [흐름에 대한 관리 뷰](https://help.tableau.com/current/online/ko-kr/prep_conductor_admin_views.htm)를 참조하십시오.
- **메트릭:** "비추출용 백그라운드 작업" 관리 뷰를 사용하여 사이트의 메트릭 작업을 모니터링할 수 있습니다.사이트 상태 > 비추출용 백그라운드 작업을 선택한 다음 작업 필터 드롭다운에서 뷰의 모든 메트릭 업데이트 확인란을 선택합니다.
    
    이 관리 뷰에 대한 자세한 내용은 [비추출용 백그라운드 작업](https://help.tableau.com/current/online/ko-kr/adminview_backgrnd_nonextract.htm)을 참조하십시오.

### 작업 로그

Advanced Management Add-on이 있는 사이트의 경우 작업 로그를 사용하여 이벤트 데이터를 캡처하고 비주얼리제이션 및 작업 용량에 영향을 미치는 뷰 로드 시간과 같은 특정 동작을 추적할 수 있습니다.

자세한 내용은 [작업 로그](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm)를 참조하십시오.