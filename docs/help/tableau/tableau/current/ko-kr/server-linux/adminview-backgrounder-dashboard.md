---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6d9d42e338fdf03c8c47f87c9e3bcf4cc36ff7b71f8aa412fff6144df84fe31
title: 백그라운더 대시보드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ac5ac9ce3be1887dde143272fa6fb31759086f8db50c7b5288b8fd7ea80f248
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 백그라운더 대시보드

**백그라운더 대시보드** 뷰는 백그라운드 작업의 개요입니다. 이 뷰를 사용하여 다음과 같은 자세한 정보를 찾을 수 있습니다.

- 작업 실행에 걸린 시간
- 백그라운더가 사용 중이거나 과부하 상태인 시간
- 성공적으로 완료되거나, 실패하거나 또는 취소된 작업

참고: 이 뷰에는 흐름 실행 작업이 포함되지 않습니다.

> [!IMPORTANT]
> 
> 이전 버전의 Tableau Server에서 관리 뷰는 모두 동일한 통합 문서에서 별도의 탭에 표시되었습니다. 이제 두 개의 새 관리 뷰는 기존 관리 뷰 통합 문서의 일부가 아니라 별도의 통합 문서로 표시됩니다. 서버 또는 사이트 상태 페이지에서 새 관리 뷰로 이동할 수 있습니다.  
> ![백그라운더 대시보드, 미사용 콘텐츠 통계, 로그인 기반 라이선스 사용량 등 사이트 상태 옵션 목록이 포함된 Tableau Cloud의 사이트 상태 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/new-admin-views-nav.png)

## 요약 및 필터

![대시보드에는 지난 31일 동안의 각 백그라운더 작업 기간을 나타내는 시계열 라인 차트와 총 작업 실행 시간의 히스토그램을 표시하는 두 번째 차트가 포함되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard.png)

**A** - 상단에는 성공하거나, 실패하거나 또는 취소된 작업 수를 알려주는 요약 차트가 있습니다. 막대 차트의 섹션을 클릭하여 작업 상태별로 정보를 필터링할 수 있습니다. 이 필터는 전체 뷰에 적용되고 표시되는 정보에는 선택한 작업 상태인 작업만 포함됩니다.

**B** - 필터 아이콘을 클릭하여 추가적인 필터 옵션을 찾을 수 있습니다. 표시되는 필터 패널에서 **작업 유형**, **작업 실행 시간**, **사이트**, **프로젝트**, **콘텐츠 소유자**, **일정** 및 **백그라운더 ID**별로 필터링할 수 있습니다. 백그라운더 ID는 백그라운더 프로세스마다 고유합니다. 이 ID를 사용하여 각 백그라운더 프로세스에서 수행된 작업과 관련된 정보를 볼 수 있습니다. 이러한 필터 중 하나 이상을 선택한 경우 필터가 전체 뷰에 적용됩니다.

![대시보드 필터 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-filters.png)

## 세부 정보

백그라운더 대시보드에는 작업에 대한 서로 다른 정보를 보여주는 네 개의 섹션이 있습니다. 이러한 섹션 각각에는 드롭다운 메뉴에 해당 특정 섹션에만 적용할 수 있는 추가적인 필터가 있습니다.

1. **왼쪽 상단 섹션**에는 선택한 작업 상태이거나 필터 패널을 사용하여 선택한 필터에 해당하는 작업에 대한 정보가 제공됩니다. 선택을 하지 않으면 모든 작업이 포함됩니다.
    
    표시되는 정보는 드롭다운을 사용하여 수행하는 선택에 따라서도 달라집니다.
    
    1. **총 실행 시간**: 선택한 작업 상태 및 선택한 다른 모든 필터 상태인 모든 작업의 총 실행 시간을 보여줍니다.
        
        예를 들어, 작업 상태: 실패 및 작업 유형: 구독을 선택한 경우 그래프에 실패한 모든 구독 작업이 표시됩니다.
    2. **작업 수**: 선택한 작업 상태와 다른 모든 선택한 필터에 대해 실행된 작업 수를 보여줍니다.
    3. **최대 지연**: 작업이 실행되기 전에 큐에서 대기한 시간을 보여줍니다.
    
    ![시간 경과에 따른 작업의 최대 지연을 표시하는 라인 차트입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **오른쪽 상단 섹션**에는 지정된 날짜 및 시간에 백그라운더가 사용 중이었는지, 어느 정도 과부하 상태였는지에 대한 정보가 제공됩니다. 표시되는 정보는 필터 패널의 작업 상태 및 기타 옵션에 대해 사용자가 선택한 필터에 따라 달라집니다.
    
    ![각 작업이 일주일 동안 실행되는 데 걸리는 시간을 시각적으로 보여주는 히트 맵입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    이 섹션의 오른쪽 상단에 있는 정보 아이콘을 클릭하면 색상 범례가 표시됩니다.
    
    - 파란색의 변화는 해당 기간에 실행된 작업 수와 관련이 있습니다. 파란색이 진할수록 더 많은 작업이 실행된 것입니다.
    - 주황색의 변화는 큐 시간과 관련이 있습니다. 주황색이 진할수록 큐 시간이 깁니다.
    - 이 두 메트릭을 모두 사용하여 백그라운더가 사용 중(진한 파란색)인지, 아니면 과부하 상태(진한 주황색)인지 식별할 수 있습니다.
    
    ![큐 시간과 실행 중인 백그라운드 작업 간의 상관 관계를 보여주는 두 가지 변수로 구성된 색상 맵입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **왼쪽 하단 섹션**에는 선택한 상태이거나 필터 패널을 사용하여 선택한 다른 모든 필터에 해당하는 작업에 대한 실행 시간 정보가 제공됩니다. 선택을 하지 않으면 모든 작업이 포함됩니다. 상단 섹션에서 마크를 선택하여 이 섹션을 선택한 콘텐츠의 세부 정보로 채웁니다.
    
    ![제목별로 각 작업의 총 실행 시간을 나타내는 막대 차트입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    드롭다운 선택 항목은 더 많은 옵션을 제공하고 표시되는 정보는 그에 따라 변경됩니다.
    
    - **제목**을 선택하면 각 개별 작업에 대한 실행 시간 정보가 표시됩니다.
    - **프로젝트**를 선택하면 각 프로젝트의 총 실행 시간이 표시됩니다.
    - **작업 Creator**를 선택하면 특정 사용자가 만든 작업의 총 실행 시간이 표시됩니다.
    - **사이트**를 선택하면 해당 특정 사이트에 있는 작업의 총 실행 시간이 표시됩니다.
    - **일정**을 선택하면 해당 특정 일정을 사용하는 작업의 총 실행 시간이 표시됩니다.
4. **오른쪽 하단 섹션**에는 각 작업의 실행에 걸린 시간이 나타납니다.
    
    ![작업별 작업 기간 분포를 보여주는 박스 플롯입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/admin-view-backgrounder-dashboard-botton-right-section.png)