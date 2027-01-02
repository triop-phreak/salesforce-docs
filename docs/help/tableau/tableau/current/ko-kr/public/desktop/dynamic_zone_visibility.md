---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09b86fd83eb799c2bdd89147ebd953651911db75b95468cd3c7ad68c1cf38094
title: 동적 영역 표시 유형 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40d28d892672b6ad59c6f7c94be3a7ecc6e09824106b445abb18842496e03a8c
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동적 영역 표시 유형 사용

대시보드 공간은 특히 데이터에 대한 인사이트를 점진적으로 나타내고자 할 때 유용합니다. 동적 영역 표시 유형 기능을 사용하면 필드 또는 매개 변수 값을 기준으로 영역(바둑판식 또는 부동식 대시보드 요소)을 숨기거나 표시할 수 있습니다. 상호 작용할 때 대시보드의 영역이 표시되거나 사라집니다. 따라서 원하는 레이아웃을 그대로 사용할 수 있는 동적 대시보드가 만들어집니다.

[대시보드에서 단추를 클릭하여 개체를 표시하거나 숨길 수 있지만](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_create.htm#Show) 동적 영역 표시 유형 기능을 사용하면 개체를 자동으로 표시하거나 숨길 수 있습니다. 이 기능은 여러 사용자 그룹에 사용되는 대시보드에 적합합니다. 예를 들어 대시보드를 방문할 때 사용자 그룹별로 서로 다른 영역을 표시할 수 있습니다.

또한 [매개 변수 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_parameters.htm)과 함께 동적 영역 표시 유형을 사용할 수 있습니다. 예를 들어 사용자가 비주얼리제이션의 마크를 클릭하면 이전에 숨겨진 영역이 나타날 수 있습니다. 이 기능을 사용하면 더 깊은 수준의 데이터를 표시하는 시점을 선택할 수 있으므로 복잡한 대시보드에 적합합니다.

## 지원되는 필드 유형

동적 영역 표시 유형에 사용할 필드 또는 매개 변수는 다음과 같아야 합니다.

- 부울이어야 합니다.
- 단일 값이어야 합니다.
- 비주얼리제이션과 관계없이 필드는 고정 세부 수준(LOD) 계산과 같이 비주얼리제이션의 구조와 무관한 상수 값을 반환합니다.

## 동적 대시보드 영역 구성

다음 예에는 [Superstore 데이터](https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-connect.htm)를 사용하는 두 개의 시트가 있습니다. 첫 번째 시트에는 Sales by Category(범주별 매출)와 막대 차트가 있고 두 번째 시트에는 Sales by Sub-Category(하위 범주별 매출)와 막대 차트가 있습니다. 동적 영역 표시 유형을 사용하면 두 번째 시트는 범주별 매출 영역에서 마크를 클릭한 후에만 표시됩니다. 이 예에서는 부울 형식의 계산된 필드를 사용하며 이는 매개 변수 동작의 원본 필드로 사용됩니다. 계산을 매개 변수 동작의 원본 필드로 사용하려면 계산을 마크 카드에 추가해야 합니다.

1. 범주별 매출 시트에서 [매개 변수를 만듭니다](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm). 이 예에서는 매개 변수 데이터 유형을 부울로 설정해야 합니다.
2. 범주별 매출 시트에서 [계산된 필드를 만듭니다](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_formulas.htm). 이 예에서는 다음 계산을 사용합니다. `True`
3. 범주별 매출 시트에서 만든 계산을 마크 카드의 세부 정보로 끌어옵니다.
4. 대시보드를 만듭니다.
5. 항상 표시할 시트를 대시보드로 끌어옵니다. 이 예에서는 범주별 매출을 표시하려 합니다.
6. 대시보드에서 범주별 매출 영역(대시보드 개체)을 클릭합니다. 그런 다음 대시보드의 워크시트 메뉴에서 [매개 변수 동작을 만듭니다](https://help.tableau.com/current/pro/desktop/ko-kr/actions_parameters.htm). 이 예에서는 다음과 같은 매개 변수 변경 동작을 사용합니다.  
    원본 시트는 만들었던 대시보드와 범주별 매출 시트를 사용하도록 설정됩니다.  
    대상 매개 변수는 사용자가 만든 매개 변수입니다.  
    원본 필드는 사용자가 만든 계산입니다.  
    ![이 이미지 앞의 텍스트에 설명된 대로 구성된 매개 변수 동작](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dynamic_zone_action.png)
7. 하위 범주별 매출 워크시트를 대시보드로 끌어옵니다.
8. 범주별 매출 영역을 클릭합니다. 오른쪽 맨 위에서 드롭다운 화살표를 클릭하고 필터로 사용을 선택합니다.
9. 하위 범주별 매출 영역을 클릭한 다음 레이아웃 탭을 클릭합니다.
10. 값을 사용하여 표시 유형 제어 확인란을 선택합니다.
11. 드롭다운에서 영역 표시 여부를 제어하기 위해 만든 매개 변수를 선택합니다.

**참고:** 값을 사용하여 표시 여부를 제어하는 옵션에 사용하려는 필드가 나타나지 않는 경우 해당 필드가 지원되는 필드 유형인지 확인하십시오.

!["값을 사용하여 표시 유형 제어" 확인란이 선택되고 "매개 변수로 영역 숨기기"라는 매개 변수가 선택됨](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dynamic_zone_visibility.png)

이제 범주별 매출 영역에서 범주 마크를 클릭하면 하위 범주별 매출 영역이 대시보드에 나타납니다.

![대시보드의 마크를 클릭하면 다른 차트를 나타나는, 동적 영역 표시 유형을 사용한 애니메이션](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dynamic_zone_demo.gif)

## 제한 사항 및 드문 사례 이해

[스토리](https://help.tableau.com/current/pro/desktop/ko-kr/stories.htm)(정보를 전달하기 위해 함께 작동하는 일련의 비주얼리제이션)에서 워크시트를 사용할 때는 동적 영역 표시 유형 기능이 작동하지 않습니다.