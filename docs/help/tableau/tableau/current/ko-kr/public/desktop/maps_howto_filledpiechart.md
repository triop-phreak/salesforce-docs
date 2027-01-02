---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 026e2f32cba7526355ce6b44a5f301df004749f5dd99de5aa3dc9e51b5a2b907
title: Tableau에서 파이 차트로 채워진 맵 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4ec1d66562d6a8bbdd8c7df758dce35ccbf22f250d99d2cceee04ea0b40a70f
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 파이 차트로 채워진 맵 만들기

파이 차트 마크 유형은 전체에 대한 상대적인 비율을 간단히 표시할 때 유용합니다. 예를 들어 지리적 위치별로 제품 수익의 백분율을 표시하려는 경우 파이 차트 마크가 효과적일 수 있습니다.

이 예에서는 파이 차트 마크 유형과 함께 채워진 맵 마크 유형을 사용하여 주별 총 수익을 기준으로 사무 용품, 가구 및 기술 제품 수익의 백분율을 표시합니다. 이 예에서는 Tableau Desktop과 함께 제공된 Sample-Superstore 데이터 원본을 사용합니다.

## 계층을 사용하여 맵 뷰 작성

1. Tableau에서 새 통합 문서를 열고 Sample-Superstore 데이터 원본에 연결합니다.
2. 데이터 원본 페이지에서 시트 1을 클릭하여 새 워크시트로 이동합니다.
3. 데이터 패널의 Orders(주문) 테이블에서 위치 폴더를 열고 State(시/도)를 두 번 클릭합니다.
    
    Sample-Superstore 데이터 원본의 각 시/도에 대한 데이터 요소를 사용하여 기호 맵이 만들어집니다.
4. 마크 카드에서 마크 유형 드롭다운을 클릭하고 **맵** 마크 유형을 선택합니다.
    
    ![맵이 선택된 상태에서 다양한 차트 유형 옵션을 표시하도록 마크 카드의 드롭다운 메뉴가 확장되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filled_pie1.png)
5. 데이터 패널에서 **Profit(수익)**를 마크 카드의 **색상**으로 끌어 놓습니다.
6. 데이터 패널의 Orders(주문) 테이블에서 위치 폴더를 열고 State(시/도)를 맵으로 끌어옵니다. 필드를 맵 위에 두면 마크 계층 추가 옵션이 표시됩니다. State(시/도)를 여기에 놓아 새 계층을 만듭니다.  
    ![이미 맵이 포함된 캔버스에 지리적 필드를 끌어 올 때 나타나는 마크 레이어 추가 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_marks_layer.png)  
    
    이제 시/도별 Profit(수익)을 보여주는 다각형과 각 시/도 중간에 요소 위치라는 2개의 계층이 있는 맵이 만들어졌습니다. 다음 단계에서는 이 요소를 파이 차트로 바꿀 것입니다.
7. 계층을 구성하고 이름을 지정하려면 계층 이름 오른쪽의 드롭다운 화살표를 클릭하고 이름 바꾸기를 선택한 다음 해당 콘텐츠를 반영하는 이름으로 계층 이름을 바꿉니다(예: '파이 차트').
8. 파이 차트 계층에서 마크 유형 드롭다운을 클릭하고 파이 차트 마크 유형을 선택합니다.  
    ![파이 마크 유형이 선택된 마크 카드 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_marks_pie_mark.png)
9. 데이터 패널의 Orders(주문) 테이블에서 Sales(매출)를 파이 차트 계층에 있는 마크 카드의 크기로 끌어옵니다.
    
    각 주의 매출 합계가 비례 배분된 크기의 원으로 표시됩니다.
10. 데이터 패널의 Orders(주문) 테이블 아래에서 제품 폴더를 열고 Category(범주)를 마크 카드의 색상으로 끌어옵니다.  
    팁: 파이 차트가 너무 작은 경우 마크 카드에서 크기를 클릭하고 크기를 조정하십시오.  
    맵이 업데이트되어 각 범주 및 주의 수익 합계와 매출 합계가 표시됩니다.

![미국 전역의 범주별 매출을 표시한 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filled_pie4.png)

## 이중 축을 사용하여 맵 뷰 작성

1. Tableau에서 새 통합 문서를 열고 Sample-Superstore 데이터 원본에 연결합니다.
2. 데이터 원본 페이지에서 시트 1을 클릭하여 새 워크시트로 이동합니다.
3. 데이터 패널의 Orders(주문) 테이블에서 위치 폴더를 열고 State(시/도)를 두 번 클릭합니다.
    
    Sample-Superstore 데이터 원본의 각 시/도에 대한 데이터 요소를 사용하여 기호 맵이 만들어집니다.
4. 마크 카드에서 마크 유형 드롭다운을 클릭하고 **맵** 마크 유형을 선택합니다.
    
    ![맵이 선택된 상태에서 다양한 차트 유형 옵션을 표시하도록 마크 카드의 드롭다운 메뉴가 확장되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filled_pie1.png)
5. 데이터 패널에서 **Profit(수익)**를 마크 카드의 **색상**으로 끌어 놓습니다.
6. 데이터 패널에서 **위도(생성됨)**를 **행** 선반으로 끌어 다른 위도 필드 오른쪽에 배치합니다.
    
    이제 2개의 동일한 맵 뷰가 만들어졌습니다.
7. 행 선반에서 두 번째 **위도** 필드를 마우스 오른쪽 단추로 클릭하고 **이중 축**을 선택합니다.  
    ![이중 축 옵션이 선택된 행 선반의 필드에서 확장된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filled_pie3.png)  
    
    이제 두 번째 맵이 첫 번째 맵 위에 겹쳐집니다. 이제 마크 카드에는 각 맵 뷰에 대한 드롭다운 두 개와 두(전체) 뷰에 대한 드롭다운 하나, 이렇게 세 개의 드롭다운이 있습니다. 이러한 드롭다운은 각 맵 뷰의 시각적 세부 수준을 제어하는 데 사용할 수 있는 별도의 마크 카드입니다.
8. 마크 카드에서 위도(생성됨) 탭 중 하나를 클릭한 다음 마크 유형 드롭다운을 클릭하고 파이 차트 마크 유형을 선택합니다.
9. 데이터 패널의 Orders(주문) 테이블에서 **Sales(매출)**를 선택한 위도(생성됨) 마크 카드의 **크기**로 끌어옵니다.
    
    각 주의 매출 합계가 비례 배분된 크기의 원으로 표시됩니다.
10. Orders(주문) 테이블 아래에서 제품 폴더를 열고 **Category(범주)**를 동일한 마크 카드의 **색상**으로 끌어옵니다.

팁: 파이 차트가 너무 작은 경우 마크 카드에서 크기를 클릭하여 크기를 조정하십시오.

이제 맵 뷰에 각 주의 범주별 수익 합계와 매출 합계가 표시됩니다.

![미국 전역의 범주별 매출을 표시한 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filled_pie4.png)

## 참고 항목:

[Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)

[Tableau에서 매핑 시작하기](https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_maps.htm)