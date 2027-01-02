---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 408a9b2d7f10c840f776df4c00edb1eb84c0f747c9afe5700d906aa53426f2ab
title: 박스 플롯 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23963802f632f66e75c3c6ad1a72b4eb43f77a7391d1a097768d19aaa991f1c3
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 박스 플롯 작성

박스 플롯을 사용하여 축에서의 값 분포를 표시합니다.

박스는 데이터의 가운데 50%(데이터 분포의 가운데 2사분위수)를 나타냅니다. _수염_이라고 하는 선을 구성하여 사분위수 범위의 1.5배 내에 있는 모든 포인트(인접한 박스 너비의 1.5배 내에 있는 모든 포인트), 즉 데이터의 최대 범위에 있는 모든 포인트를 표시할 수 있습니다(다음 이미지 참조).

![성별에 따른 평균 체중을 표시하는 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot1.png)

상자-수염 플롯의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 원
- **열 선반**: 차원
- **행 선반**: 측정값
- **세부 정보**: 차원
- **참조선**: 박스 플롯. 참조선을 추가하는 방법에 대한 자세한 내용은 [참조선, 구간, 분포 및 박스 플롯](https://help.tableau.com/current/public/desktop/ko-kr/reference_lines.htm)를 참조하십시오.

지역 및 고객 세그먼트별 할인을 표시하는 박스 플롯을 만들려면 다음 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Segment 차원을 열로 끌어옵니다.
3. Discount 측정값을 행으로 끌어옵니다. Tableau에서 세로 축을 만들고 막대 차트(열 선반에 차원이 있고 행 선반에 측정값이 있는 경우 기본 차트 유형)를 작성합니다.
4. 행 선반의 Discount 필드를 클릭하고 측정값(합계)에 마우스오버한 다음 집계를 **평균**으로 변경합니다.
5. Region 차원을 열로 끌어 Segment의 오른쪽에 놓습니다. 이제 Region(아래쪽에 나열됨) 내에 Segment(위쪽에 나열됨)가 중첩된 상태에서 뷰의 왼쪽에서 오른쪽까지 두 수준 계층의 차원이 만들어집니다.
6. 툴바에서 표현 방식을 클릭한 다음 박스 플롯 차트 유형을 선택합니다.
    
    ![표현 방식 그리드의 차트 옵션에서 박스 플롯을 만드는 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_1.png)
    
    Tableau에 박스 플롯이 표시됩니다.
    
    ![세그먼트별 평균 할인을 보여주는 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_2_10.0.png)

각 박스 플롯에는 적은 수의 마크만 있습니다. 또한 열 선반에서 **마크** 카드로 Region이 다시 할당됩니다. 차트 유형을 박스 플롯으로 변경할 때 Tableau에서 차트의 개별 마크가 무엇을 나타내야 하는지 결정했습니다. Tableau에서는 마크가 지역을 나타내야 한다고 결정했습니다. 이 결정을 변경할 것입니다.

1. Region을 **마크** 카드에서 다시 열로 끌어 Segment 오른쪽에 놓습니다.
    
    ![세그먼트 및 지역별 평균 할인을 보여주는 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_3_10.0.png)
    
    가로 라인은 평평해진 박스 플롯입니다. 이 현상은 박스 플롯이 단일 마크를 기반으로 할 때 발생합니다. 박스 플롯은 데이터 분포를 보여 주기 위한 것인데 현재 뷰에서처럼 데이터가 집계될 때 이러한 작업이 어려울 수 있습니다.
2. 데이터 집계를 해제하려면 분석 > 측정값 집계를 선택합니다. 이는 집계를 설정하거나 해제합니다. Tableau에서는 기본적으로 데이터가 집계되기 때문에 이를 처음 선택하면 데이터 집계가 해제됩니다. 자세한 내용은 [데이터 집계 해제 방법](https://help.tableau.com/current/public/desktop/ko-kr/calculations_aggregation.htm#DisAggData)을 참조하십시오.
    
    이제 뷰의 각 열에 대한 단일 마크가 표시되는 대신 데이터 원본의 각 행에 하나씩 다양한 마크가 표시됩니다.
    
    ![세그먼트 및 지역별 할인을 보여주는 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_4_10.0.png)
    
    이제 뷰에 원하는 정보가 표시됩니다. 나머지 단계에서는 뷰를 보다 읽기 쉽고 보다 보기 좋게 만듭니다.
3. 바꾸기 ![축 바꾸기 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_swap.png) 단추를 클릭하여 축을 바꿉니다. 이제 박스 플롯이 왼쪽에서 오른쪽으로 배치됩니다.
    
    ![세그먼트 및 지역별 할인을 보여주는 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_5_10.0.png)
4. 아래쪽 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 참조선 편집을 선택합니다.
5. 참조선, 구간 또는 플롯 편집 대화 상자의 채우기 드롭다운 목록에서 관심 있는 색 구성표를 선택합니다.
    
    ![박스 플롯 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_6_10.0.png)
    
    이러한 옵션에 대한 자세한 내용은 **참조선, 구간, 분포 및 박스** 문서의 [박스 플롯 추가](https://help.tableau.com/current/public/desktop/ko-kr/reference_lines.htm#Add_a_Box_Plot)를 참조하십시오.

이제 뷰가 완성되었습니다.

![세그먼트 및 지역별 할인을 보여주는 가로 박스 플롯입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/boxplot_7_10.0.png)

박스 플롯에 대한 자세한 내용은 [참조선, 구간, 분포 및 박스 플롯](https://help.tableau.com/current/public/desktop/ko-kr/reference_lines.htm)을 참조하십시오.