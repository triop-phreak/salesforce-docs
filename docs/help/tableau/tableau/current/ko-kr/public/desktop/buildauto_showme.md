---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1a53a700b07f6260d5464f24a041c412506f80b4d011dc4c0af990261c1231c
title: 표현 방식을 사용하여 뷰 시작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30e151d8864da484f6ed9ed04100032f3d7b83df20a43c52715cf921f221a919
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 표현 방식을 사용하여 뷰 시작

표현 방식은 뷰에 이미 사용된 필드와 데이터 패널에서 선택한 필드를 기준으로 뷰를 만듭니다. 툴바 ![툴바에 있는 표현 방식 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_showmebutton.png)에서 표현 방식을 클릭하여 표현 방식을 엽니다.

## 선택한 필드에 기반한 뷰 시작

표현 방식을 사용하려면 데이터 패널에서 분석할 필드를 선택하고 표현 방식 패널에서 만들려는 비주얼리제이션 유형을 선택합니다. 선택한 필드가 자동으로 평가되고 해당 필드에 적합한 여러 유형의 뷰 옵션이 제공됩니다.

1. 데이터 패널에서 분석할 필드를 선택합니다. 여러 항목을 선택하려면 Ctrl 키(Mac의 경우 Command 키)를 누른 상태로 선택합니다.
    
    ![차원과 측정값 목록이 있는 데이터 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/showme1_10.0.png)
2. 툴바에서 표현 방식을 클릭한 다음 만들려는 뷰 유형을 선택합니다.
    
    ![다양한 차트 유형이 있는 표현 방식 미리 보기 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/showme3.png)
    
    각 비주얼리제이션 유형을 마우스오버하면 각 비주얼리제이션 유형의 최소 요구 사항을 보여주는 설명이 표시됩니다. 이 예제에서는 누적 막대를 선택했습니다.
3. 데이터 뷰가 자동으로 만들어집니다.
    
    ![2011년부터 2014년까지 각 지역의 매출과 수익을 보여주는 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/showme2.png)

## 데이터 원본의 필드에 기반한 뷰 시작

버전 25.2부터 Tableau는 워크시트에 데이터가 거의 또는 전혀 없는 경우에도 데이터 원본의 필드를 사용하여 비주얼리제이션을 작성하는 데 도움이 될 수 있습니다. 데이터 패널에서 데이터 원본이 선택되어 있기만 하면 됩니다.

만들려는 비주얼리제이션 유형을 선택한 다음 나를 위해 선택을 선택합니다.  
  
![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/showme_chooseforme.png)

Tableau에서 데이터 원본의 필드를 사용하여 비주얼리제이션이 자동으로 만들어집니다. 필드를 비주얼리제이션에 끌어와 뷰를 추가로 구체화할 수 있습니다.

## 표현 방식을 사용하여 라인 차트 만들기

이 예제에서는 표현 방식을 사용하여 수익을 시간 함수로 표시하는 라인 차트를 만듭니다.

1. 데이터 패널에서 **\[Order Date(주문 날짜)\]** 및 **Profit(수익)**를 선택합니다. Ctrl 키(Mac의 경우 Command 키)를 누른 상태로 필드를 선택합니다.
2. 툴바에서 표현 방식을 클릭하여 표현 방식 카드를 표시합니다(표시되어 있지 않은 경우).
3. 표현 방식 패널에서 Tableau가 제안하는 주황색 테두리의 뷰 유형을 봅니다.
    
    ![라인 차트 유형이 선택된 표현 방식 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example6c.png)
    
    날짜 차원과 측정값을 선택했으므로 라인 뷰 작성이 제안됩니다. 라인은 측정값의 시간대별 변화를 보는 데 적합합니다.

아래 뷰는 결과 차트를 보여줍니다. 라인의 각 요소는 해당 연도의 수익 합계를 나타냅니다.

![시간에 따른 수익 증가를 나타내는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example6d_10.0.png)

툴바에서 마크 레이블 표시 단추를 클릭하여 포인트를 쉽게 볼 수 있습니다.

![시간 경과에 따른 수익 성장을 나타낸 라인 차트이며, 데이터 요소에 달러 단위의 수익이 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example6e_10.0.png)

## 표현 방식을 사용하여 분산형 차트 만들기

이 예제에서는 표현 방식을 사용하여 각 제품과 고객의 매출 및 수익을 비교 표시하는 분산형 차트를 작성합니다.

1. 데이터 패널에서 **Customer Name(고객 이름)** 및 **Product Name(제품 이름)** 차원 필드와 **Profit(수익)** 및 **Sales(매출)** 측정값 필드를 선택합니다. 여러 필드를 선택하려면 Ctrl 키(Mac의 경우 Command 키)를 누른 상태로 필드를 클릭합니다.
2. 툴바에서 표현 방식을 클릭합니다.
3. 표현 방식에서 분산형 차트 유형을 선택합니다.
    
    ![분산형 차트 유형이 선택된 표현 방식 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example7c.png)

선택한 필드를 사용하여 분산형 차트가 만들어집니다. 필드를 비주얼리제이션에 끌어와 뷰를 추가로 구체화할 수 있습니다.

![수익과 매출 사이의 상관 관계를 보여주는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/example7d_10.0.png)