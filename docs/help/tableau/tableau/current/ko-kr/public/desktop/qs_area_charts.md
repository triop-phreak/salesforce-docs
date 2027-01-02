---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b877c964db20e6449ee9bd0f27cfb93eb0500e8dd90b904b0942de7654980d2b
title: "빠른 시작: 영역 차트"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3258e3729a44dbc5dca540792dbbe697db2f36e34418ff32db534af03c00f5f8
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 영역 차트 만들기

영역 차트는 라인과 축 사이의 공간이 색상으로 채워진 라인 차트입니다. 이러한 차트는 대개 시간별 누계를 표현하는 데 사용되며 누적 라인을 표시하는 간편한 방법입니다.

영역 차트의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 영역
- **열 선반**: 차원
- **행 선반**: 측정값
- **색상**: 차원

불연속형 또는 연속형 차원이 있는 영역 차트를 만들 수 있습니다.

- _연속형_ 차원은 선형의 연속형 축을 사용하여 데이터를 시각화합니다. 이러한 차트는 특히 데이터 요소의 간격이 균등하지 않은 경우 추세와 비례 변화를 표시하는 데 유용합니다.
- _불연속형_ 차원은 불연속형의 범주별 머리글로 데이터를 시각화합니다. 이러한 차트는 회계 기간과 같은 증분 데이터를 표시할 때 유용합니다.

불연속형 및 연속형 데이터 유형에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

영역 차트를 만들려면 다음 단계를 수행합니다.

1. **샘플 - 슈퍼스토어** 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. 새 워크시트로 이동합니다.
3. **데이터** 패널에서 Order Date(주문 날짜)를 열 선반으로 끌어옵니다.
4. 열 선반에서 YEAR(Order Date)를 다시 마우스 오른쪽 단추로 클릭하고 월을 선택합니다.
    
    ![월 옵션이 선택되어 하이라이트된 필터 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/area_charts1.2.png)
5. **데이터** 패널에서 Quantity(수량)를 행 선반으로 끌어옵니다.
6. **날짜** 패널에서 Ship Mode(배송 형태)를 마크 카드의 색상으로 끌어옵니다.
7. 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 영역을 선택합니다.
    
    ![마크 메뉴에 표시된 차트 유형이며, 영역 유형이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/area_charts2.png)

비주얼리제이션이 다음과 같이 업데이트됩니다.

![누적 영역 차트는 배송 방법별로 분류한 시간 경과에 따른 주문 수를 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/area_charts1.png)

영역 차트에 서식을 추가할 수 있습니다. 예를 들어 색상 범례를 편집하고 마크 레이블 및 테두리를 설정할 수 있습니다. 자세한 내용은 [워크시트 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm)을 참조하십시오.

영역 차트에서 하이라이트 동작을 사용할 수도 있습니다. 예를 들어 범례에서 색을 선택하거나 하이라이터를 켜면 라인만이 아니라 전체 영역이 하이라이트됩니다. 자세한 내용은 [하이라이트 동작](https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight.htm)을 참조하십시오.