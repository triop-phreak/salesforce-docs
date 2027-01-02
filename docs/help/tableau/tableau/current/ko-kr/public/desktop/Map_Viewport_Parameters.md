---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b7edb794b0155e642839bd5d7ae077ef0d61ddf1e24f31fe366e02619efe7e0
title: 맵 표시 영역 매개 변수
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cb07b2b97185d1b043754ef17bd54127a5aff7c73f46e3f1e3788dfabac3fde
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵 표시 영역 매개 변수

## 맵 표시 영역이란?

Tableau에서 맵 표시 영역은 맵에서 현재 표시되는 영역입니다. 맵의 각 인스턴스(워크시트 또는 대시보드)에는 고유한 표시 영역이 있습니다. 표시 영역은 크기와 모양이 다양하여 맵의 여러 부분을 볼 수 있는 창이라고 생각하면 됩니다. 예를 들어 맵의 특정 지역을 확대하여 보거나 축소하여 지리 정보를 더 많이 표시할 수 있습니다. 같은 맵이지만 볼 수 있는 지역이 다릅니다.

특정 지역에서 확대된 맵 표시 영역입니다.  
  
![워싱턴 주가 확대된 맵 표시 영역입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/Map_Viewport_zoomed_in.png)

더 많은 양의 지리적 정보를 표시하도록 축소된 맵 표시 영역입니다.  
  
![미국, 캐나다, 남아메리카 일부를 표시하도록 축소된 맵 표시 영역입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_viewport_zoomed_out.png)

동적 맵 표시 영역 매개 변수를 이해하고 사용하면 Tableau에서 더 매력적인 대화형 맵 비주얼리제이션을 만들 수 있습니다.

## 동적 맵 표시 영역 매개 변수를 사용해야 하는 이유

Tableau에서 동적 맵 표시 영역 매개 변수를 사용하면 공간 데이터 값 매개 변수를 맵 표시 영역인 사각형으로 설정할 수 있습니다. 이 매개 변수는 통합 문서가 열릴 때뿐만 아니라 맵의 모든 확대/축소 및 이동 동작에서 자동으로 업데이트됩니다. 표시 영역은 맵 검색 기능을 사용할 때도 작동합니다. 이 기능을 사용하면 반응이 빠른 대화식 맵 비주얼리제이션을 만들 수 있습니다.

동적 맵 표시 영역 매개 변수를 사용할 수 있는 몇 가지 방법은 다음과 같습니다.

**점 필터링**: [교차 계산](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_spatial.htm#intersects)을 사용하여 현재 맵 표시 영역과 교차하는 점을 필터링합니다.

**마크 크기 조정**: [면적 계산](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_spatial.htm#area)을 사용하여 표시 영역 크기를 기준으로 마크 크기를 조정합니다.

**새 맵 다각형 만들기**: [공간 연산자](https://help.tableau.com/current/pro/desktop/ko-kr/spatial_parameters.htm#spatial-operators)를 사용하여 여러 맵 다각형을 비교하고 현재 표시 영역을 기반으로 새 다각형을 생성합니다.

**매개 변수 직접 시각화**: 계산에서 매개 변수를 사용하여 현재 표시 영역을 보는 방식으로 매개 변수를 시각화할 수 있습니다.

**여러 맵 동기화**: 하나의 맵을 표시 영역으로 선택하고 표시 영역을 사용하여 다른 맵의 데이터를 필터링합니다. 이렇게 하면 첫 번째 맵에 표시된 영역을 기준으로 두 번째 맵이 업데이트됩니다.

이 이미지에서는 맵 하나가 표시 영역 매개 변수로 사용됩니다. 뉴욕 지하철 맵을 확대/축소 및 이동하면 뉴욕 학교 맵에 변경 사항이 동시에 발생합니다.  
  
![대시보드에 있는 두 개의 맵입니다. 하나는 뉴욕 학교를 보여주고 다른 하나는 뉴욕 지하철을 보여줍니다. 동일한 수준으로 확대되며, 맵 표시 영역이 맵을 동기화했기 때문에 맵 표시 영역 매개 변수를 한쪽에서 사용하면 다른 표시 영역도 이동 및 확대/축소됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/Map_Viewport_Parameter_sync_maps.png)

## 동적 맵 표시 영역 매개 변수를 어떻게 만듭니까?

1. 데이터 패널에서 오른쪽 위의 드롭다운 화살표를 선택하고 매개 변수 만들기를 선택합니다.
2. 매개 변수 만들기 대화 상자에서 매개 변수의 이름을 지정합니다.
3. 데이터 유형을 공간으로 설정합니다.
4. 허용 가능한 값을 전체로 설정합니다.
    
    참고: 목록은 동적 맵 표시 영역 매개 변수와 호환되지 않습니다.
5. 동적 값에서 맵 표시 영역 메뉴를 펼치고 표시 영역으로 사용할 맵을 선택합니다.  
      
    ![데이터 유형에 대한 옵션이 공간으로 설정되고 허용 가능한 값이 전체로 설정된 매개 변수 만들기 대화 상자입니다. 맵 표시 영역이 나타나도록 동적 값 메뉴가 펼쳐져 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> 팁: 사용하려는 맵이 보이지 않으면 워크시트로 이동하여 표시 영역을 초기화합니다. 그런 다음 매개 변수 대화 상자를 다시 열면 맵 표시 영역이 나열되는 것을 볼 수 있습니다.

컨트롤 또는 동작을 통해 매개 변수 값을 설정하지 마십시오. 매개 변수 값은 맵에서 확대/축소 및 이동할 때마다 변경됩니다. 컨트롤 또는 동작을 통해 설정된 모든 값을 맵 표시 영역 값으로 덮어씁니다.

매개 변수를 만들고 비주얼리제이션에 매개 변수 컨트롤을 표시하는 방법에 대한 자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm)를 참조하십시오.

공간 매개 변수 및 연산자에 대해 자세히 알아보려면 [공간 매개 변수 및 연산자](https://help.tableau.com/current/pro/desktop/ko-kr/spatial_parameters.htm)를 참조하십시오.