---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dbfe3029fa5ad1dcc6a64ee719066eee0121411df52ea3ccb12fdd6e779dca1
title: 대시보드 브랜드 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e505a3f3af4eda040aefe06a7d1f5fb38130771f9763f396b0d71380acba472a
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 브랜드 변경

Tableau Desktop에서는 시각화를 위한 최상의 방법을 기본 서식 설정으로 제공하므로 처음부터 멋지게 보이는 비주얼리제이션을 만들 수 있습니다.하지만 대시보드의 서식 설정을 변경하고 싶을 수 있습니다. 예를 들어 조직의 브랜드에 맞게 서식을 변경할 수 있습니다.

이 문서에서는 Citywide Bike Share라는 가상의 조직을 예로 들어 대시보드 브랜드 변경 프로세스를 단계별로 설명합니다.이 조직의 브랜드에는 색상으로 터키색, 주황색 및 회색이 포함되고 글꼴로 Century Gothic이 포함됩니다.전체적인 모양은 밝고 깔끔하면서도 한 눈에 자전거를 상징한다는 것을 알 수 있습니다!

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">이전</th><th style="text-align: left;">이후</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/formatting_rebrand_before.png" alt="시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/formatting_rebrand_after.png" alt="주 눈금선과 보조 눈금선을 편집하기 위한 대화 상자입니다."></td></tr></tbody></table>

## 제목의 글꼴 및 글꼴 색상 변경

글꼴 및 색상은 일반적으로 조직 브랜드의 중요 부분입니다.대시보드의 모든 제목에 빠르고 대규모의 변경 사항을 적용하는 가장 빠른 방법은 통합 문서 수준에서 제목을 변경하는 것입니다.통합 문서는 서식 설정에 대한 가장 큰 컨테이너입니다.

1. 서식 > 통합 문서를 클릭합니다.
2. 통합 문서 서식 패널의 글꼴에서 설정을 변경합니다.
    
    여기에서는 글꼴을 Century Gothic으로 변경하고 글꼴 색상을 터키색으로 변경했습니다.또한 통합 문서의 모든 제목을 변경하도록 선택했지만 개별 제목의 모양을 변경할 수도 있습니다.
    
    ![시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트의 서식이 다시 지정되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand1.png)
    
    사용하려는 글꼴이 Tableau에 없는 경우 글꼴을 추가할 수 있습니다.자세한 내용은 [사용자 지정 글꼴 사용](https://help.tableau.com/current/public/desktop/ko-kr/formatting_create_custom_fonts.htm)을 참조하십시오.

## 마크 색상 변경

마크는 뷰에서 데이터를 나타냅니다.이 브랜드 변경 시나리오에서는 마크가 자전거 공유 위치를 표시합니다.마크 색상을 변경하는 것은 조직의 브랜드를 잠재 고객에게 전달하는 또 다른 방법입니다.특정 유형의 마크에서는 마크를 둘러싸는 색상 링인 후광 서식을 추가하고 지정할 수 있습니다.

1. 대시보드의 뷰로 이동하고 뷰의 바로 가기 메뉴에서 시트로 이동을 클릭합니다.
2. 뷰에서 마크 카드의 색상을 클릭합니다.
3. 새 색상을 선택합니다.
    
    여기에서는 Chicago Ride Share 맵의 마크를 터키색 후광이 있는 회색을 사용하도록 변경했습니다.
    
    ![시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트의 서식이 다시 지정되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand2.png)
4. 대시보드의 모든 뷰에서 위 단계를 반복합니다.

사용하려는 색상이 없는 경우 고유한 사용자 지정 색상표를 만들 수 있습니다.자세한 내용은 [사용자 지정 색상표 만들기](https://help.tableau.com/current/public/desktop/ko-kr/formatting_create_custom_colors.htm)를 참조하십시오.예를 들어 여기서는 사용자 지정 다중 색상표를 만들어 막대 차트의 색상을 변경했습니다.

![시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트의 서식이 다시 지정되었으며, 다중 색상 대화 상자가 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand3.png)

글꼴과 마크 색상 일부를 변경했지만 이미 대시보드 브랜드가 형태를 잡아가고 있습니다.

![시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트의 서식이 다시 지정되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand4.png)

## 도구 설명 사용자 지정

마크 위에 포인터를 마우스오버하면 도구 설명이 표시됩니다.대부분의 뷰에서 기본적으로 도구 설명이 나타납니다.이는 브랜드를 강조하고 스토리 전달 방식을 개선하는 좋은 방법이 됩니다.

다음은 기본적으로 표시되는 맵 도구 설명의 모양입니다.

![다른 색 구성표를 적용하여 서식이 다시 지정된 맵과 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand6.png)

1. 뷰의 워크시트로 이동하고 워크시트 > 도구 설명을 클릭합니다.
2. 도구 설명에 표시하려는 세부 정보가 포함되어 있는지 확인합니다.글꼴, 순서, 텍스트, 정렬 및 색상을 변경할 수 있습니다.
    
    이 브랜드 변경 시나리오에서는 사용자가 더 쉽게 궁금한 사항을 빠르게 확인할 수 있도록 도구 설명에 표시되는 항목의 수를 줄였습니다. 또한 몇 가지 항목의 텍스트를 변경하고 브랜드에 적합한 대비 색상인 주황색을 추가했습니다.
    
    ![서식이 서로 다르게 지정된 두 개의 도구 설명 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand5.png)
    
    이제 맵 도구 설명이 다음과 같이 표시됩니다.
    
    ![다른 색 구성표를 적용하여 서식이 다시 지정된 맵과 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand7.png)

## 이미지 또는 로고 추가

고유한 이미지 추가는 조직의 브랜드를 통합 문서에 표현하는 방법이 될 수 있습니다.예를 들어 로고를 가져와 기본 대시보드 제목 대신 대시보드 상단에 표시할 수 있습니다.

제목을 제거하고 이미지를 추가하려면

1. 대시보드 패널에서 왼쪽 아래에 있는 대시보드 제목 표시 확인란 선택을 취소하여 대시보드 제목이 표시되지 않게 합니다.
    
    ![대시보드 제목 표시 옵션이 선택 취소된 개체 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand10.png)
2. 이미지 개체를 로고를 표시하려는 영역에 끌어 놓습니다.다른 대시보드 개체를 조정하거나 제거해야 할 수도 있습니다.
    
    ![대시보드로 이미지를 끌어 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand13.gif)  
    이미지를 클릭하면 재생됩니다.
    
    다음은 브랜드가 변경된 최종적인 통합 문서입니다.
    
    ![시카고 자전거 공유 이용객의 행동을 보여주는 맵, 막대 그래프, 라인 차트의 서식이 다시 지정되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_rebrand14.png)