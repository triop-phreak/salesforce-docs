---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9817ff74f8c0f566a6a379d2489122e564555b8301b8e66197576871dbdc069e
title: Gantt 차트 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 394fb0530f36492f6c450b3ca76d8ad5ed2f439ed1327d57276f7c4948d8e78b
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Gantt 차트 작성

Gantt 차트를 사용하여 이벤트 또는 활동 기간을 표시합니다.

Gantt 차트에서 각 개별 마크(대개 막대)는 기간을 표시합니다. 예를 들어 Gantt 차트를 사용하여 다양한 제품에 대한 평균 배송 시간을 표시할 수 있습니다.

Gantt 차트의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 자동 또는 Gantt 막대. Gantt 차트 막대 마크 유형에 대한 자세한 내용은 [Gantt 차트 막대 마크](https://help.tableau.com/current/pro/desktop/ko-kr/viewparts_marks_marktypes.htm#GanttBarMark)를 참조하십시오.
- **열 선반**: 날짜 또는 시간 필드(연속형 측정값)
- **행 선반**: 차원
- **크기**: 연속형 측정값

주문 날짜와 배송 날짜 사이에 경과되는 평균 일 수를 보여 주는 Gantt 차트를 만들려면 다음 단계를 수행합니다.

1. **샘플 - 슈퍼스토어** 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Order Date 차원을 열로 끌어옵니다. 날짜가 연도별로 집계되고 연도의 레이블을 사용하여 열 머리글이 만들어집니다.
3. 열 선반에서 연도(Order Date) 드롭다운 화살표를 클릭하고 주 번호를 선택합니다.
    
    ![차원의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_5.png)
    
    열 머리글이 변경됩니다. 뷰에서 레이블로 표시하기에는 4년이라는 기간에 포함된 208주는 개수가 너무 많기 때문에 개별 주는 눈금으로 표시됩니다.
    
    ![주문 날짜의 주를 보여주는 Gantt 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_6.png)
4. Sub-Category 및 Ship Mode 차원을 행 선반으로 끌어옵니다. Ship Mode를 Sub-Category의 오른쪽에 놓습니다. 이렇게 하면 왼쪽 축을 따라 두 수준 중첩 계층의 차원이 작성됩니다.
    
    ![시간 경과에 따른 하위 범주별 배송 형태의 분포를 표시하는 Gantt 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_7_762x466.png)

다음으로, 주문 날짜와 배송 날짜 간의 간격 길이에 따라 마크의 크기를 설정합니다. 이를 위해 해당 간격을 캡처하는 계산된 필드를 만듭니다.

1. 툴바 메뉴에서 분석 > 계산된 필드 만들기를 클릭합니다. 데이터 패널에서 아무 필드나 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 만들기 \> 계산된 필드를 선택할 수도 있습니다.
2. 계산 대화 상자에서 계산된 필드의 이름을 OrderUntilShip으로 지정합니다.
3. 수식 상자에서 다음 수식을 입력하고 확인을 클릭합니다.
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    이 수식은 Order Date 값과 Ship Date 값의 차이(일)를 캡처하는 사용자 지정 측정값을 만듭니다.
4. OrderUntilShip 측정값을 마크 카드의 크기로 끌어옵니다.

OrderUntilShip에 대한 기본 집계는 합계이지만 이 경우에는 값의 평균을 구하는 것이 좋습니다.

1. 마크 카드에서 SUM(OrderUntilShip) 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 측정값(합계) \> 평균을 선택합니다.
    
    ![합계에서 평균으로 측정값을 변경하는 필드의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_9.png)

이에 따라 뷰가 표시됩니다. 그러나 너무 많은 마크가 뷰에 밀어 넣어져 있습니다.

![하위 범주 및 배송 형태별로 주문 날짜를 표시하는 Gantt 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_10.png)

보다 작은 기간으로 필터링하여 데이터를 더 읽기 쉽게 만들 수 있습니다.

1. Ctrl 키(Mac의 경우 Option 키)를 누른 상태로 주(Order Date) 필드를 열 선반에서 필터 선반으로 끌어옵니다.
    
    Ctrl 키(또는 Option 키)를 누른 상태를 유지하면 추가한 모든 사용자 지정 내용과 함께 필드를 이전 위치에서 제거하지 않고 새 위치로 복사하려고 한다는 의도를 Tableau에 전달할 수 있습니다.
2. 필터 필드 대화 상자에서 날짜 범위를 선택하고 다음을 클릭합니다.
3. 범위를 3개월 시간 간격(예: 1/1/2021 ~ 3/31/2021)으로 설정한 다음 확인을 클릭합니다.
    
    이때 슬라이더를 사용하면 정확한 날짜를 설정하기가 어려울 수 있습니다. 원하는 숫자를 날짜 상자에 직접 입력하거나 달력을 사용하여 날짜를 선택하는 것이 더 쉽습니다.
    
    ![날짜 범위, 시작 날짜, 종료 날짜 또는 특수 날짜 필터로 필터링할 수 있는 날짜 필터 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_1.png)
4. Ship Mode 차원을 마크 카드의 색상으로 끌어옵니다. 이제 주문 시간과 배송 시간 간의 지연 시간에 대한 모든 종류의 정보를 볼 수 있습니다.
    
    ![배송 형태와 하위 범주별 배송량을 보여주는 Gantt 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gantt_13.png)
    
    예를 들어 지연 시간이 보다 길어질 수 있는 배송 형태는 무엇인지, 지연 시간이 범주별로 달라지는지, 시간 경과에 따라 지연 시간이 일정한지를 확인할 수 있습니다.

**참고:** 이 뷰를 Tableau Server에 게시하는 경우 필터를 포함할 수 있습니다. 필터를 사용하면 다양한 기간을 지정하거나 다양한 하위 범주 또는 배송 형태를 필터링하여 뷰와 상호 작용할 수 있습니다. 자세한 내용은 [데이터 원본 및 통합 문서 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_overview.htm)를 참조하십시오.