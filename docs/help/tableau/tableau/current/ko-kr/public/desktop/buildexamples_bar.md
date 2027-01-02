---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e0cd66029283dd71851516208dee8a60899cf1d1c0f75349b7f0050df84a71e
title: 막대 차트 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1357501282cce4c2d2ab23217fe7f7170975f499033e145765d3dce496f3222
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 막대 차트 작성

여러 범주의 데이터를 비교하려면 막대 차트를 사용합니다. 차원을 행 선반에 배치하고 측정값을 열 선반에 배치하거나 그 반대로 배치하여 막대 차트를 만듭니다.

막대 차트는 막대 마크 유형을 사용합니다. 데이터 뷰가 이후에 표시된 두 가지 필드 정렬 중 하나와 일치하는 경우 Tableau에서 이 마크 유형이 선택됩니다. 이러한 선반에 다른 필드를 추가할 수 있습니다. 막대 마크 유형에 대한 자세한 내용은 [막대 마크](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_marktypes.htm#BarMark)를 참조하십시오.

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>세로 막대 만들기</b></td><td><b>가로 막대 만들기</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/dataview_examples_bar1a.png" alt="열 선반에 범주 측정값이 있고 행 선반에 수익 합계 측정값이 있습니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/dataview_examples_bar1b.png" alt="열 선반에는 수익 합계 측정값이 있고 행 선반에는 범주 측정값이 있습니다."></td></tr></tbody></table>

4년 동안의 총 매출을 표시하는 막대 차트를 만들려면 다음 단계를 수행합니다.

**참고**: 절차의 끝에 있는 추가 단계에 따라 막대 상단에 총계를 표시할 수 있습니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Order Date(주문 날짜) 차원을 열로 끌어오고 Sales(매출) 측정값을 행으로 끌어옵니다.

데이터가 연도별로 집계되고 열 머리글이 나타납니다. Sales(매출) 측정값은 합계로 집계되고 축이 만들어지는 반면 열 머리글은 뷰의 아래쪽으로 이동됩니다. 날짜 차원을 추가했기 때문에 Tableau에서 라인을 마크 유형으로 사용합니다.

![매출의 상승 추세를 보여주는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_1.png)

5. **마크** 카드의 드롭다운 목록에서 막대를 선택합니다.

![마크 카드의 막대 차트 드롭다운 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_2.png)

뷰가 막대 차트로 변경됩니다.

![2011년부터 2014년까지의 연간 매출 수치를 표시한 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_3.png)

축이 세로이기 때문에 마크(이 경우 막대)도 세로입니다. 각 마크의 길이는 해당 연도의 매출 합계를 나타냅니다. 샘플 데이터는 계속 변경되기 때문에 여기에서 표시되는 실제 숫자는 보이는 숫자와 다를 수 있습니다.

![선택한 막대의 연도와 총 매출이 도구 설명에 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_4.png)

11. Ship Mode 차원을 마크 카드의 **색상**으로 끌어옵니다.

배송 형태별로 시간 경과에 따른 총 매출이 어떻게 달라지는지가 뷰에 표시됩니다. 비율이 매년 일정한 것 같습니다.

![배송 형태와 연도에 따른 매출을 표시하는 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_21.png)

14. Region 차원을 행으로 끌어 Sales 왼쪽에 놓아 지역별 매출에 대한 다중 축을 생성합니다.

![지역 및 연도별 매출을 표시하는 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_22.png)

16. West 지역의 데이터만 보려면 다른 지역을 필터링할 수 있습니다. 이렇게 하려면 Region 차원을 다시 끌되 이번에는 데이터 패널에서 필터 선반으로 끌어옵니다.

![데이터 패널, 페이지 선반, 필터 선반 및 마크 카드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_23.png)

18. \[Region\] 필터 대화 상자에서 Central, East 및 South 확인란 선택을 취소한 다음 확인을 클릭합니다.

![서부 지역의 배송 형태와 연도에 따른 매출을 표시하는 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_25.png)

이 뷰는 데이터에 대한 심층 정보를 제공합니다. 예를 들어 4년 동안 West 지역에서 배송 형태가 어떻게 변환했는지 알 수 있습니다.

## 추가 단계: 누적 막대에 총계 추가

경우에 따라 툴바에서 마크 레이블 표시 아이콘을 클릭하여 간단하게 차트의 막대 위에 총계를 추가할 수 있습니다. 그러나 막대가 색상이나 크기별로 구분된 경우에는 막대의 총계가 표시되지 않고 각 개별 세그먼트에 레이블이 지정됩니다. 몇 단계만 수행하면 막대가 나뉜 경우에도 모든 막대 위에 총계 레이블을 추가할 수 있습니다. 이후 절차는 기술적으로 보면 참조선을 추가하는 것입니다. 하지만 특정 방식으로 '라인'을 구성하면 결과적으로 원하는 레이블을 얻을 수 있습니다.

1. 분석 패널에서 참조선을 뷰로 끌어 셀 위에 놓습니다.
    
    ![사용자 지정 참조선을 추가하는 옵션이 표시된 분석 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_26.png)
2. 대화 상자에서 SUM(Sales)에 대한 집계를 합계로 설정하고, 레이블을 값으로 설정하고, 서식 지정의 라인을 없음으로 설정합니다.
    
    ![차트의 참조선, 구간 또는 박스 플롯을 편집하기 위한 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_27.png)
    
    확인을 클릭하여 참조선, 구간 또는 플롯 편집 대화 상자를 닫습니다.

이제 각 막대 위에 통화 총계가 표시됩니다.

![서부 지역의 연도별 매출을 표시하는 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_28.png)

뷰가 올바르게 보이도록 조정해야 할 경우가 있습니다. 예를 들어 막대가 너무 좁으면 숫자가 잘립니다. 이 문제를 해결하려면 키보드에서 Ctrl 키를 누른 채로 오른쪽 화살표를 눌러 막대를 더 넓게 만듭니다. 또는 기본적으로 왼쪽 맞춤인 막대의 총계를 가운데에 맞추려면 다음을 수행합니다.

6. 막대 차트의 총계 중 하나를 마우스 오른쪽 단추로 클릭하고 서식을 선택합니다.
7. 서식 창의 참조선 레이블 영역에서 맞춤 컨트롤을 열고 가로 맞춤에 대해 가운데 옵션을 선택합니다.
    
    ![참조선을 서식 지정하고 참조선 레이블에 대한 사용자 지정 정렬을 설정하는 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bar_29.png)

## 기타 리소스

[그룹화된 막대 차트 만들기](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=ko-kr): 병렬 막대 차트라고도 하는 그룹화된 막대 차트를 만드는 방법을 설명하는 내장 동영상이 있는 기술 자료 문서입니다.