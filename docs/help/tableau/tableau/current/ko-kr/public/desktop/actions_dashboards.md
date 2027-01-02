---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c67fc204bfa4417a8e7575392e1ec59a91b411082985efb7a5d3b316a544457
title: 동작 및 대시보드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 635bee3119f358500297c312034d4a9ab48d788acd12f5170d2632c6662b2a88
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동작 및 대시보드

대시보드가 여러 뷰를 포함할 수 있기 때문에 단일 필터 또는 하이라이트 동작이 광범위한 영향을 미칠 수 있습니다.대시보드에는 웹 페이지 개체도 포함될 수 있으며, 이러한 개체를 대화형 URL 동작의 대상으로 지정할 수 있습니다.

## 단일 뷰를 사용하여 대시보드에서 다른 뷰 필터링

수익성과 관련된 세 가지 뷰(맵, 막대 차트 및 고객 이름 테이블)를 포함하는 대시보드가 있다고 가정합니다.필터 동작을 사용하면 대시보드의 뷰 중 하나(예: 맵)로 필터 동작을 제어할 수 있습니다.사용자가 맵에서 한 영역을 선택하면 해당 영역과 관련된 데이터만 표시하도록 다른 뷰의 데이터가 필터링됩니다.

1. 대시보드에서 필터로 사용할 뷰를 선택합니다.
2. 뷰의 바로 가기 메뉴에서 필터로 사용을 선택합니다.필터로 사용 아이콘 ![필터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/action_dashboards3.png)을 클릭하여 같은 작업을 수행할 수도 있습니다.

![시/도를 파란색과 주황색으로 구분하여 필터로 사용할 수 있는 옵션이 표시된 Tableau의 미국 북동부 지역 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/action_dashboards4.png)

여러 데이터 원본에서 데이터를 가져올 때 필터 동작을 사용하여 대시보드의 데이터를 필터링할 수도 있습니다.자세한 내용은 Tableau 기술 자료에서 [매개 변수를 사용하여 여러 데이터 원본에 걸쳐 데이터 필터링](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=ko-kr)을 참조하십시오.

필터 동작에 대한 자세한 내용은 [필터 동작](https://help.tableau.com/current/public/desktop/ko-kr/actions_filter.htm)을 참조하십시오.

## 여러 뷰를 사용하여 대시보드에서 다른 뷰 필터링

단일 뷰를 사용하여 대시보드에서 다른 뷰를 필터링하는 방식과 유사하게, 여러 뷰를 필터로 사용할 수도 있습니다.이 기법에서는 이러한 뷰를 필터로 사용할 뿐만 아니라 뷰 자체가 필터로 숨겨지는 걸 방지할 수도 있습니다.

1. 3개 이상의 뷰가 있는 대시보드를 만들거나 엽니다.
    
    ![미국 맵에는 시/도별 총 수익이 표시되고 테이블에는 수익 기준 상위 25곳의 고객이 열거되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_multifilter1.png)
2. 필터로 사용할 첫 번째 뷰(예: 맵)를 선택하고 뷰 바로 가기 메뉴에서 필터로 사용을 선택합니다.
    
    ![필터로 사용, 페이지 컨트롤 표시, 뷰 툴바 옵션을 포함하여 대시보드의 맵 레이어에 대한 옵션 목록입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_multifilter2.png)
3. 동일한 뷰의 바로 가기 메뉴를 다시 열고 동작 무시를 선택합니다.그러면 다음에 만들 동작을 비롯한 다른 필터 동작이 이 뷰에 영향을 미치지 않게 됩니다.
    
    ![필터로 사용, 페이지 컨트롤 표시, 뷰 툴바 옵션을 포함하여 대시보드의 맵에 대한 옵션 목록으로, 동작 무시가 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_multifilter3.png)
4. 필터로 사용할 다른 모든 뷰에서 2단계와 3단계를 반복합니다.

이제 제어 뷰에서 마크를 선택하여 하나 이상의 세부 정보 뷰에서 데이터를 필터링합니다. 이러한 동작은 다른 어떤 제어 뷰에도 영향을 미치지 않습니다.

![미국 맵이 있는 대시보드에는 일리노이가 하이라이트되어 있으며, 해당 주를 기준으로 필터링된 고객 정보를 제공하는 설명선 상자가 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_multifilter4.png)

## 한 뷰에서 다른 뷰, 대시보드 또는 스토리로 이동

'시트로 이동' 동작을 사용하면 사용자가 원래 뷰의 마크 또는 도구 설명 메뉴 항목을 선택할 때 관련 시트로 전환할 수 있습니다.

**참고:** 사용자가 데이터 상호 작용 없이 한 대시보드에서 다른 대시보드로 직접 이동할 수 있게 하려면 [탐색 개체](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_create.htm#Add_objects)를 사용하는 것이 좋습니다.

1. 대시보드에서 대시보드 > 작업을 선택합니다.
2. 동작 대화 상자에서 작업 추가를 클릭하고 시트로 이동을 선택합니다.
    
    ![시트로 이동 옵션이 있는 동작 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/go-to-sheet-action-1.png)
3. 동작의 이름을 지정합니다.(도구 설명 메뉴를 사용하여 동작을 실행하도록 선택하는 경우 여기에서 지정한 이름이 도구 설명에 표시됩니다.)
    
    ![시트 탐색 옵션 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/go-to-sheet-action.png)
4. 동작을 시작할 원본 시트를 선택합니다.
5. 표시된 대시보드에서 동작을 실행하는 방법을 지정합니다.탐색 동작의 경우 선택 또는 메뉴를 선택하는 것이 좋습니다.
    
    선택을 선택하는 경우 사용자가 여러 마크가 선택되어 있을 때 뷰에서 벗어나는 일을 방지할 수 있도록 단일 선택만 해당을 선택하는 것이 좋습니다.
6. 대상 시트에서 사용자가 원본 시트의 마크 또는 도구 설명 메뉴 항목을 클릭하면 나타나는 탐색 대상을 선택합니다.그런 다음 확인을 클릭합니다.

## 대시보드 내부에 대화형으로 웹 페이지 표시(Tableau Desktop에서 만들기)

대시보드 내부에 웹의 대화형 정보를 표시하려면 웹 페이지 개체를 포함하는 URL 동작을 사용할 수 있습니다.예를 들어 국가별 수익을 표시하는 대시보드가 있을 수 있습니다.대시보드에 수익 데이터를 표시하면서 추가로 웹 사이트의 국가 관련 보충 정보를 표시하고 싶습니다.

**팁:** 대시보드 내부에서 여러 웹 페이지 개체를 구성하고 대상으로 지정할 수 있도록 [개체 이름을 변경](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_organize_floatingandtiled.htm#Rename)합니다.

1. 웹 페이지 개체를 대시보드로 끌어오고 URL을 입력합니다.
    
    ![웹 페이지가 하이라이트된 대시보드 개체 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_urlaction4.png)
2. 대시보드에서 대시보드 > 작업을 선택합니다.
3. 작업 대화 상자에서 작업 추가를 클릭하고 URL로 이동을 선택합니다.
4. 링크의 이름을 지정합니다.도구 설명의 메뉴 옵션과 같이, 메뉴를 사용하여 동작을 실행하는 경우 여기에서 지정한 이름이 메뉴에 나타납니다.
    
    ![동작 이름을 지정할 텍스트 입력 상자가 있는 URL 동작 추가 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_urlaction1.png)
5. 원본 시트에서 동작을 시작할 뷰 또는 데이터 원본을 선택합니다.예를 들어 사용자가 맵의 도구 설명에 있는 링크를 클릭할 때 동작이 시작되게 하려면 맵 뷰를 선택합니다.
6. 표시된 대시보드에서 동작(마우스오버, 선택 또는 메뉴)을 실행할지 여부를 지정합니다.자세한 내용은 [동작 실행](https://help.tableau.com/current/public/desktop/ko-kr/actions_running.htm)을 참조하십시오.
7. http:// 또는 https:// 접두사로 시작하는 URL을 입력합니다(예: `http://www.example.com`).
    
    URL에서 필드 값을 매개 변수로 사용할 수 있습니다.예를 들어 Country(국가)가 대시보드의 뷰에서 사용되는 필드인 경우 URL에서 `<Country>`를 매개 변수로 사용할 수 있습니다.자세한 내용은 [URL 동작](https://help.tableau.com/current/public/desktop/ko-kr/actions_url.htm)을 참조하십시오.
    
    ![URL을 삽입할 텍스트 입력 상자가 있는 URL 동작 추가 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_dashboard_urlaction3.png)
8. URL 대상에서 웹 페이지 개체를 선택하고 1단계에서 만든 개체를 선택합니다.
    
    이 동작을 트리거하면 별도의 브라우저 창이 열리는 대신 대시보드 내에서 웹 페이지가 자동으로 로드됩니다.
    
    ![브라질 관련 Wikipedia 항목으로 연결되는 웹 페이지 링크가 있는 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard2.png)