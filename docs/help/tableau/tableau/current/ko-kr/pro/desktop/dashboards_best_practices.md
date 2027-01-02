---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0362a040a99e89923f96dd1f5a024505cc81fb805b8cbfe1e03553174dee2567
title: 효율적인 대시보드를 위한 최상의 방법
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d4bf999487f54fc7c3db5ab9de353ddfc0ad79957edc24ab70681da60900176
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 효율적인 대시보드를 위한 최상의 방법

적절하게 설계된 대시보드는 조직의 효율을 높여주고, 주요한 통찰력을 얻을 수 있도록 도와주며, 신속한 의사 결정을 가능하게 합니다. 이 항목에서는 Tableau에서 효율적인 대시보드를 만들 수 있는 최상의 방법에 대한 몇 가지 팁을 제공합니다.

## 목표가 무엇입니까?

### 목표와 대상을 파악하십시오.

최상의 비주얼리제이션은 목표가 명확하며 대상 사용자에게 유용해야 합니다. 이 대시보드로 전달하려는 정보는 무엇입니까? 결론이나 핵심적인 질문을 제시합니까?

전달하려는 정보가 무엇인지 파악하는 것뿐만 아니라 정보를 전달할 대상을 파악하는 것도 중요합니다. 대상이 이 주제를 매우 잘 알고 있습니까, 아니면 이 주제를 새로 접합니까? 대상에게 어떤 종류의 단서가 필요합니까? 설계 단계를 시작하기 전에 이러한 질문에 답해 보면 좋은 대시보드를 만드는 데 도움이 됩니다.

### 가장 많이 보는 지점 활용

웹 페이지를 볼 때 대부분 왼쪽 맨 위부터 콘텐츠를 살펴봅니다. 대시보드의 기본적인 용도를 파악했으면 가장 중요한 뷰가 대시보드의 왼쪽 위를 차지하도록 배치해야 합니다. 아래 대시보드에서 작성자는 맵 뷰가 핵심 메시지를 포함하도록 결정했습니다.

![미국 맵, 주별 수익을 보여주는 막대 차트, 세그먼트별 수익 및 매출과 하위 범주별 평균 수익이 자세히 표시된 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dashboard_best_practices3.png)

## 현실에 맞는 설계

### 최종 사용자가 사용하는 디스플레이 크기에서 작성하십시오.

기본적으로 Tableau 대시보드는 고정 크기를 사용하도록 설정되며 이 설정을 유지해야 하는 경우 비주얼리제이션을 보는 크기에 맞게 구성해야 합니다. 크기를 자동으로 설정할 수도 있으며, 이 경우 Tableau에서 비주얼리제이션의 전체 크기가 화면 크기를 기준으로 자동으로 조정됩니다. 즉, 대시보드를 1300 x 700픽셀로 설계한 경우 더 작은 디스플레이에서 대시보드 크기가 자동으로 조정되어 뷰가 이상하게 표시되거나 스크롤 막대가 나타날 수 있습니다. 이 경우 범위 크기 조정 기능으로 문제를 해결할 수 있습니다.

![대시보드에서 고정 크기나 상대 크기를 선택하기 위한 메뉴와 기기 미리 보기 옵션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sizing3.png)

Tableau Desktop을 사용하여 대시보드를 만드는 경우 특정 기기 레이아웃에 맞게 설계할 수도 있습니다. 예를 들어 태블릿에서는 특정 뷰 및 개체 집합을 포함하는 대시보드를 표시하고 스마트폰에서는 이와 다른 대시보드를 표시할 수 있습니다. 단계를 보려면 [서로 다른 기기 유형에 대한 대시보드 레이아웃 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_dsd_create.htm)를 참조하십시오.

### 뷰 개수 제한

일반적으로 대시보드에 포함되는 뷰의 개수를 두 개나 세 개로 제한하는 것이 좋습니다. 너무 많은 뷰를 추가하면 시각적 명확성이 떨어지고 통찰력 있는 정보를 얻기가 힘들어집니다. 스토리 범위가 두 개나 세 개의 뷰가 부족할 정도로 커진 경우 언제라도 추가적인 대시보드를 만들 수 있습니다.

너무 많은 뷰는 게시된 대시보드의 성능을 저하시킬 수도 있습니다. 성능에 대한 자세한 내용은 [더욱 빠른 비주얼리제이션 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/perf_visualization.htm)를 참조하십시오.

![대시보드에서 뷰의 수를 제한합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dashboard_best_practice1.gif)  
이미지를 클릭하면 재생됩니다.

## 용이한 탐색을 지원하는 상호 작용 추가

### 필터 표시

필터를 사용하여 뷰에 표시할 데이터를 지정할 수 있습니다.

필드에 대해 필터를 설정하려면

- Tableau Desktop의 경우 데이터 탐색기에서 필드를 마우스 오른쪽 단추로 클릭하고 **필터 표시**를 선택합니다.
- Tableau Server 또는 Tableau Cloud의 경우 툴바에서 카드 표시/숨기기 > 필터를 클릭합니다.

다양한 데이터 유형 각각에 대해 필터를 사용자 지정할 수 있습니다. 예를 들어 필터를 다중 선택 확인란, 단일 선택 라디오 단추, 드롭다운 목록 등으로 표시할 수 있습니다. 검색 단추, 모든 필드를 표시하는 옵션, Null 컨트롤 등을. 포함할 수 있으며 필터 제목을 편집하여 Viewer(뷰어)에게 데이터 상호 작용 방법을 알아보기 쉽게 전달할 수 있습니다.

![Furniture(가구), Office Supplies(사무용품), Technology(기술)의 다양한 범주와 하위 범주에 대한 세그먼트별 수익을 표시하는 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/best-practice-viz-design7.png)

### 하이라이트 사용

툴바의 **하이라이트** 단추를 사용하여 뷰 간에 하이라이트를 설정할 수 있습니다. 하이라이트를 설정하고 한 뷰에서 선택을 하면 다른 뷰에서 관련 데이터가 하이라이트됩니다. 모든 필드에 대해 하이라이트를 설정하거나 하이라이트를 설정할 특정 필드만 선택할 수 있습니다. 데이터 하이라이트에 사용할 수 있는 다양한 방법에 대한 자세한 내용은 [하이라이트 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight.htm)을 참조하십시오.

고객이 입력하거나 선택하는 대상을 기준으로 뷰 일부를 하이라이트할 수 있게 해 주는 하이라이터를 표시할 수도 있습니다.

하이라이터를 표시하려면

1. 뷰가 있는 워크시트로 이동하거나 대시보드에서 시트로 이동을 선택합니다.
2. 하이라이트하려는 필드(개별 필드여야 함)를 오른쪽 단추로 클릭하고 하이라이터 표시를 선택합니다.
    
    ![세그먼트별 수익을 보여주는 테이블이 있고 상황에 맞는 메뉴가 확장되어 있으며, 하이라이터 표시 옵션이 선택 및 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dashboard_best_practices4.png)
    
    하이라이터에서 사용자가 항목을 선택하거나 입력하여 뷰의 데이터를 하이라이트할 수 있습니다.
    
    ![세그먼트별 수익을 보여주는 테이블이며, 하위 범주 하이라이트 구성 옵션에 검색어를 입력하고 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dashboard_best_practices5.png)