---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec11a27d84f47cb4e38c669b4b14d9ed3ef441e00e1f40305caa872b30dad836
title: 시각화를 위한 최상의 방법
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d18821bd2a095971a91a0aa8bf07a44c1a2101b39d16fcd6e60fefff86887847
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 시각화를 위한 최상의 방법

비주얼리제이션에서 글꼴, 색상, 음영, 맞춤, 테두리, 격자선 등은 분석뿐 아니라 전달하려는 스토리에 있어서 중요한 요소입니다. Tableau 제품은 기본적으로 최상의 방법을 사용하여 시각적으로 우수한 비주얼리제이션을 만들 수 있도록 지원하기 위해 제작되었습니다. 따라서 명시적으로 원하는 경우를 제외하고 글꼴, 색상 등의 항목에 대해 고심할 필요가 없습니다.

사용자 지정하려는 경우 워크시트에 표시된 거의 모든 항목을 시각적으로 제어할 수 있습니다. 이 문서에서는 이상적인 작업 흐름부터 도구 설명을 최대한 활용하는 방법까지 사용자 지정하면서 명심해야 할 최상의 시각화 방법 및 팁을 간단히 소개합니다.

## 최대 항목에서 최소 항목 순서로 서식 지정

작업의 디자인을 변경할 때 최대 항목에서 최소 항목 순서 작업 흐름을 사용합니다. 통합 문서 수준에서 글꼴 및 제목의 서식을 먼저 지정한 다음 워크시트 수준으로 이동합니다. 뷰의 개별 부분에 대한 서식은 마지막으로 지정하여 저장합니다. 통합 문서는 서식 변경 내용을 저장할 수 있는 최대 컨테이너이므로 먼저 통합 문서 수준에서 변경 작업을 수행하는 것이 시간이 절약됩니다.

![탐색 도구 모음에서 통합 문서 서식 메뉴로 이동하는 서식 경로입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_workbook1.png)

자세한 내용은 [통합 문서 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_workbook.htm), [워크시트 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm) 및 [텍스트 및 숫자 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific.htm)을 참조하십시오.

## 목적에 맞게 색상 변경

Tableau에서 비주얼리제이션에 사용되는 색상을 변경하는 작업은 매우 간편합니다. 간단히 색상 카드를 클릭한 후 색상 편집을 클릭합니다. 예를 들어 주요 결과를 강조하려 할 수 있습니다. 중간색을 전반적으로 사용하고 밝은 색상은 하나만 사용하여 검토자의 주의가 필요한 항목을 강조할 수 있습니다. 회사 브랜드와 색상을 일치시키려면 사용자 지정 색상표를 만들면 됩니다. 단계는 [사용자 지정 색상표 만들기](https://help.tableau.com/current/public/desktop/ko-kr/formatting_create_custom_colors.htm)를 참조하십시오.

색상을 변경하는 경우 다음과 같은 모범 사례를 고려하십시오.

#### 불연속형 필드와 범주형 색상표

불연속형 필드는 필드 값이 각자 고유한 필드입니다. 이에 대한 한 가지 예로 '고객 이름'이 있습니다. 불연속형 필드는 _범주형_ 색상표와 자동으로 연결됩니다. 범주형 색상표의 색상은 서로 뚜렷하게 구분되면서도 비주얼리제이션에서 함께 잘 어울리도록 설계되었습니다.

![데이터 항목을 선택하고 색상표를 적용할 수 있는 색상 편집 창입니다. 보라색이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/color4.png)

#### 개별 필드의 색상 변경

범주형 색상표를 선택한 후 특정 필드에 연결된 색상을 수동으로 변경할 수 있습니다.

1. 색상 편집 대화 상자에서 데이터 항목 선택 패널의 필드 중 하나를 두 번 클릭(Mac의 경우 Control-클릭)합니다.
2. 운영 체제의 색상표가 열리고 선택한 항목에 대해 새 색상을 정의할 수 있습니다.

#### 연속형 필드와 수량 색상표

연속형 필드에서 필드 값은 전체 값의 일부입니다(예: 기간별 매출). 연속형 필드는 연속체 또는 범위에 따라 색상이 변하는 _수량_ 색상표와 자동으로 연결됩니다. 필드의 값이 양수이면 단색 범위가 가장 적합합니다.

![매출 범례 항목의 합계는 545달러부터 시작하는 연한 파란색에서 105,643달러로 끝나는 진한 파란색까지 파란색 범위로 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/color5.png)

양수와 음수 값이 모두 있는 경우 두 가지 색상 범위를 선택합니다.

![자동 색상표가 선택된 수익 측정값 창의 색상 편집 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/color6.png)

## 색상 제한

올바르게 사용된 색상은 분석을 개선할 수 있습니다. 색상이 지나치게 많으면 사용자가 시각적인 부담을 느낄 수 있으며 분석에 방해가 될 수 있습니다. 아래 뷰에서 누적 막대는 휴대폰 가입을 나타내고 추세선은 시간에 따른 인터넷 사용량입니다. 첫 번째 이미지에서 Years가 색상 선반에 있습니다. 첫 번째 이미지에서는 많은 색상이 사용되어 추세선을 구분하기가 쉽지 않지만 두 번째 이미지에서는 두 가지 색상만 사용되어 추세선을 구분하기가 쉽습니다.

![대시보드에 색상 값이 너무 많습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_best_practice2.gif)  
이미지를 클릭하면 재생됩니다.

## 온라인 가독성을 최적화하는 글꼴 사용  

Tableau 서체의 글꼴은 데이터 비주얼리제이션에 어울리게 제작되었으며 작은 크기에서도 읽기 쉽게 최적화되었습니다. Tableau 비주얼리제이션은 기본적으로 이들 글꼴을 사용합니다.

![Tableau 글꼴 패밀리가 하이라이트된 글꼴 메뉴에서 선택할 수 있는 다양한 글꼴을 보여주는 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_font_best_practices.png)

다른 글꼴을 사용해야 하는 경우 다음과 같이 온라인 가독성을 최적화하는 글꼴을 선택하십시오.

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## 도구 설명으로 스토리 강화  

대시보드를 보고 있는 사람은 직관적으로 마우스를 사용하여 마크를 탐색하고, 마우스를 올리면 도구 설명이 나타납니다. 도구 설명은 대부분의 뷰에서 기본적으로 나타나며 데이터 스토리를 강화하는 좋은 방법입니다. 워크시트 > 도구 설명을 클릭하여 도구 설명을 사용자 지정할 수 있습니다.

예를 들어 웹 사이트의 페이지 뷰에 대한 도구 설명이 있습니다.

![라인 그래프의 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tooltip_best_practice1.jpg)

다음은 이 뷰를 보는 사람들에게 중요한 내용을 부각시키기 위해 위 도구 설명을 다시 작성 및 서식 지정한 예입니다.

![라인 그래프의 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tooltip_best_practice2.jpg)

또한 도구 설명을 다시 작성하여 간단한 스토리를 만들 수도 있습니다. 예를 들어 다음은 이탈리아의 석유 시추 시설 수에 대한 도구 설명입니다.

![라인 그래프의 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tooltip_best_practice3.jpg)

다음 예에서는 도구 설명을 문장으로 다시 작성하고 조회자의 시선을 끌기 위해 주요 요소를 굵은 글꼴로 표시합니다.

![라인 그래프의 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tooltip_best_practice4.jpg)

## 축 고려

기본적으로 Tableau의 축 범위는 비주얼리제이션의 데이터에 기반하여 자동으로 조정됩니다. 필터링과 기타 동작을 통해 이러한 축 범위가 변경될 수 있습니다. 두 뷰를 비교하는 경우와 같이 특정 비교를 만들려는 경우 축 범위를 변경하면 사용자가 분석을 이해하기 어려울 수 있습니다. 이런 경우 축을 특정 고정 범위로 설정할 수 있습니다. 이 작업을 수행하는 단계는 [예: 다양한 축 범위(균일, 독립, 고정) 사용](https://help.tableau.com/current/public/desktop/ko-kr/formatting_editaxes.htm#Examples)을 참조하십시오.

상당히 큰 범위의 데이터로 작업하는 경우 고정 축은 실용적이지 않을 수 있습니다. 그러한 경우 비주얼리제이션에 격자선을 추가하십시오. 축이 자동으로 조정되는 경우 격자선은 사용자가 축의 위치를 파악하는 데 도움이 될 수 있습니다. 자세한 내용은 [라인 서식](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm#Format_lines_)을 참조하십시오.