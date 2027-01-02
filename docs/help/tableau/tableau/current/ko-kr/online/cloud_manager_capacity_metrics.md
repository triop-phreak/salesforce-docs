---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08eab7ac408fe2aabfbcda6c27bd956b8f198a895b6d9197e4a233ce9e65ebdd
title: Tableau Cloud Manager의 용량 메트릭
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6827159dee210a9317d92681311d8156d5ebf03f77169925f5303759499514e8
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager의 용량 메트릭

Cloud 관리자는 TCM(Tableau Cloud Manager)의 용량 메트릭을 통해 사이트 용량 리소스가 시간 경과에 따라 어떻게 소비되는지를 시각적으로 파악할 수 있습니다. 용량 메트릭은 사이트가 제한에 근접하는 시기를 식별하고, 높은 사용량이 정기적인 패턴인지 아니면 분리된 이벤트인지를 파악하고, 용량을 재할당해야 하는지를 결정하는 데 도움이 됩니다.

TCM의 다음 두 위치에서 용량 메트릭을 검토하고 모니터링할 수 있습니다.

- **용량 페이지:** 테넌트 내의 모든 사이트에 대한 지난 24시간 동안의 소비 데이터를 표시합니다.
- **용량 메트릭 페이지:** 추가 동시성 메트릭을 포함하여 특정 사이트에 대한 지난 24시간 및 48시간 동안의 더 세부적인 추세 데이터를 표시합니다.

## 용량 페이지의 용량 메트릭

용량 페이지에는 테넌트 내의 모든 사이트에 대한 리소스 할당 및 소비에 대한 개략적인 뷰가 표시됩니다. 표시된 데이터는 지난 24시간을 반영합니다.

용량 페이지의 용량 관리 대시보드에는 각 사이트에 할당된 사용 가능한 용량의 양과 현재 소비되고 있는 용량의 양이 표시됩니다. 각 사이트 행에는 용량 유형별로 구성된 제한과 함께 사용량 값이 표시됩니다. 소비량은 Tableau에서 정의한 임계값에 도달하면 노란색 또는 주황색 표시기로 하이라이트됩니다.

이러한 표시기에 대한 자세한 내용은 아래의 [경고, 위험 및 오류 표시기](#indicators) 섹션을 참조하십시오.

## 용량 메트릭 페이지의 용량 메트릭

용량 메트릭 페이지에는 지난 24시간 및 48시간 동안의 특정 사이트에 대한 더 세부적인 소비 데이터가 표시됩니다. 이 추가적인 기간은 단발성 최고점과 잠재적 추세를 구분하는 데 도움이 됩니다.

용량 메트릭 페이지에 액세스하려면:

1. Cloud 관리자로 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 용량 페이지로 이동합니다.
3. 용량 관리 대시보드에서 메트릭을 검토하려는 사이트를 클릭합니다.
    
    ![TCM의 용량 메트릭 페이지 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_homepage_metrics.png)

**참고:** 용량 메트릭 데이터와 함께 다양한 관리 도구 및 작업 로그를 사용하여 사이트의 특정 활동과 사이트 용량의 전체 소비에 대한 상관 관계를 분석할 수 있습니다. 이 유형의 정보는 추출 동시성, 구독 동시성 및 흐름 동시성에 사용할 수 있습니다.

용량 유형에 따라 사용할 수 있는 메트릭은 다음과 같습니다.

### 동시성 용량 메트릭

동시성 용량 메트릭은 추출 새로 고침 동시성, 구독 동시성 및 흐름 동시성과 같은 백그라운드 작업에 적용됩니다. 이러한 메트릭은 완전히 활용된 사이트의 동시 작업 용량 기간을 측정합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">용량 메트릭</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">설명</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">표시하는 내용</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">동시성이 지속된 최대값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">동시성 용량이 완전히 사용된 기간 내 백분율에 대한 시간당 최고값입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">소비 최고점 또는 부족한 용량을 하이라이트합니다.<p><b>중요:</b> 동시성이 지속된 최대값이 0%보다 크면 특정 시점에 최대 동시성 용량에 도달했음을 나타냅니다. 백분율이 높을수록 최대 소비가 지속적으로 발생했음을 의미하며, 이는 작업 완료 시간과 사용자에게 최신 데이터를 제공하는 데 영향을 줄 수 있습니다.</p><p><b>예</b><br>사이트에 월요일 오전 9시에 실행되도록 설정된 500개의 구독 작업이 있다고 가정하겠습니다. 500개의 구독이 모두 동시에 실행되도록 전송되기 때문에 최대 동시성에 도달합니다. 각 구독이 전송될 때마다 새 구독이 이를 대체하여 연속 30분 동안 동시성 제한이 완전히 사용된 상태로 유지됩니다. 30분이 지나면 최대 동시성이 더 이상 사용되지 않으며 나머지 구독이 완료됩니다. 구독의 용량 메트릭을 확인하면 용량 메트릭이 50%로 표시되는데, 이는 특정 시간 범위 내 60분 중 30분 동안 구독 동시성이 최대치로 사용되었기 때문입니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">동시성이 지속된 중앙값</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">동시성 용량이 완전히 사용된 기간 내 백분율에 대한 시간당 중앙값입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">이상값을 생략하고 시스템의 일반적인 부하를 반영합니다. 이 메트릭을 사용하여 높은 동시성이 정상인지 예외인지 파악할 수 있습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">동시성이 지속된 평균값</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">동시성 용량이 완전히 사용된 기간 내 백분율에 대한 시간당 평균값입니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">이상값에 민감하며, 시스템의 일반적인 부하 추세를 반영합니다. 중앙값과 비교하여 최고점이 평균값을 왜곡하는지 여부를 확인합니다.</td></tr></tbody></table>

### 사용량 메트릭

사용량 용량 메트릭은 추출 API, 게시 API 및 VDS(VizQL 데이터 서비스) API와 같은 속도 제한 용량 유형에 적용됩니다. 이러한 메트릭은 시간당 API 호출 허용량 중 얼마나 사용되었는지를 측정합니다.

용량 기반 라이선스 모델에서 사용량 용량 메트릭에는 VDS API 호출을 비롯하여 비주얼리제이션 및 Pulse 요약문이 포함됩니다. 비주얼리제이션 용량 메트릭은 시간당 호출 허용량 중 얼마나 사용되었는지를 측정합니다. Pulse 요약문 용량 메트릭은 일별 호출 허용량 중 얼마나 사용되었는지를 측정합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">용량 메트릭</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">설명</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">표시하는 내용</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>최대 용량 사용량</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1시간 단위로 봤을 때 사용된 용량 비율의 최고값입니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">높은 호출 속도 또는 부족한 용량을 하이라이트합니다. 값이 높으면 호출이 실패할 위험이 있음을 나타낼 수 있습니다.</td></tr></tbody></table>

## 경고, 위험 및 오류 표시기

용량 및 용량 메트릭 페이지는 주의가 필요한 사이트 및 용량을 빠르게 식별할 수 있도록 하이라이트합니다. 표시기를 트리거하는 임계값 범위는 동시성 및 사용량 용량 유형에 따라 달라집니다.

**참고:** 용량 페이지의 경고, 위험 및 오류 표시기는 지난 24시간을 반영합니다. 용량 메트릭 페이지의 표시기는 지난 48시간 용량 메트릭 카드가 아닌 지난 24시간 용량 메트릭 카드에만 표시됩니다.

### 노란색 표시기 - 경고

![노란색(경고) 표시기의 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_indicator_yellow.png)

- **동시성 용량 유형:** 용량 유형에 대한 사이트 사용량이 지속적 포화도의 50%~75%에 도달하면 노란색(경고) 표시기가 표시됩니다. 이는 사이트에 상당한 부하가 걸리고 있다는 초기 신호입니다.
- **사용량 용량 유형:** 특정 용량 유형에 대한 사이트의 소비량이 할당된 제한의 85%~99%에 도달하면 노란색(경고) 표시기가 표시됩니다. 이는 해당 사이트에서 대량의 호출이 발생하고 있으며, 속도 제한에 근접하고 있다는 초기 징후입니다.

이러한 표시기가 표시되면 아래의 [경고, 위험 또는 오류 표시기가 표시되는 경우](#indicators_next_steps) 섹션을 검토해 보십시오.

### 주황색 표시기 - 위험

![주황색(위험) 표시기 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_indicator_orange.png)

- **동시성 용량 유형:** 용량 유형에 대한 사이트 사용량이 지속적 포화도의 76%~100%에 도달하면 주황색(위험) 표시기가 표시됩니다. 이 수준에서는 백그라운드 작업에서 상당한 지연이 발생할 가능성이 높고 사용자가 오래된 데이터를 수신할 위험이 높습니다.
- **사용량 용량 유형:** 사이트 소비량이 할당된 제한의 100%에 도달하면 주황색(위험) 표시기가 표시됩니다. 이는 사이트에서 해당 유형에 사용할 수 있는 용량이 완전히 소진되었음을 의미합니다. 이 경우 호출이 지연되거나 실패하여 사용자에게 혼란을 줄 수 있습니다.

이러한 표시기가 표시되면 아래의 [경고, 위험 또는 오류 표시기가 표시되는 경우](#indicators_next_steps) 섹션을 검토하는 것이 좋습니다.

### 빨간색 표시기 - 오류

![빨간색(오류) 표시기 이미지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tcm_ccm_indicator_red.png)

- **모든 용량 유형:** 총 사이트 제한이 테넌트의 제한을 초과하면 빨간색(오류) 표시기가 표시됩니다. 이 문제는 Creator 라이선스 수량이 변경될 때 발생할 수 있으며, 이로 인해 규정 준수 문제가 나타날 수 있습니다. 이 문제는 용량을 재할당하여 즉시 해결해야 합니다. 자세한 내용은 [사이트 제한 축소 메시지](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#troubleshoot_reduce_limits)을 참조하십시오.

### 경고, 위험 또는 오류 표시기가 표시되는 경우

용량 관리 대시보드에 노란색, 주황색 또는 빨간색 하이라이트가 표시되면 권장 사항 열을 확인하십시오.

사이트 제한 검토가 있는 사이트는 용량 재할당의 후보입니다. 용량을 재할당할 때 다음과 같은 사항을 고려하십시오.

- 사이트 이름을 클릭하여 용량 메트릭 페이지를 열면 더 자세히 볼 수 있습니다.
- 특정 사이트에 대해 동작 메뉴를 클릭하고 사이트 제한 사용자 지정을 선택합니다. 자세한 내용은 [Tableau Cloud Manager에서 관리되는 용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#allocate)을 참조하십시오.

사이트 제한 축소가 있는 사이트에서는 하이라이트된 용량 제한이 감소해야 합니다. 자세한 내용은 [Tableau Cloud Manager에서 관리되는 용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#reduce_limits)을 참조하십시오. 용량 제한을 줄이려면 [Tableau Cloud Manager에서 관리되는 용량](https://help.tableau.com/current/online/ko-kr/cloud_manager_capacity.htm#allocate)을 참조하십시오.