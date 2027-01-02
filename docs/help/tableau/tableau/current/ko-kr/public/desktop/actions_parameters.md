---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed9269175be4a3150b41750ce79863111a1115b9a02fce8b2752c35bb8c701e2
title: 매개 변수 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d9c05899c6d64d407ce09b708d9cad7e7bfcc421c0909653960daa37950c355
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 매개 변수 동작

매개 변수 동작을 사용하여 대상 사용자가 마크를 클릭하거나 선택하는 등, 비주얼리제이션과의 직접적인 상호 작용을 통해 매개 변수 값을 변경하도록 허용할 수 있습니다. 매개 변수 동작은 참조선, 계산, 필터 및 SQL 쿼리와 함께 사용할 수 있으며, 매개 변수 동작을 사용하여 비주얼리제이션에서 데이터를 표시하는 방법을 사용자 지정할 수 있습니다.

매개 변수 동작은 계산을 사용하지 않고 요약 값과 통계를 작성할 수 있는 새로운 가능성을 열어줍니다. 매개 변수 동작을 구성하면 사용자가 단일 매개 변수 값으로 자동 집계되는 여러 마크를 선택할 수 있습니다. 예를 들어, 매개 변수 동작으로 현재 선택된 마크에 대한 AVG(Sales) 또는 COUNTD(Orders)를 표시할 수 있습니다.

매개 변수 동작을 사용할 수 있는 방법에 대한 예는 [매개 변수 동작의 예](#Examples)를 참조하십시오.

![매개 변수 동작은 현재 선택된 마크에 대한 AVG(Sales) 또는 COUNTD(Orders)를 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_actions_overview.gif)

Tableau Desktop, Tableau Cloud 및 Tableau Server에서 매개 변수 동작을 만들 수 있습니다.

매개 변수 동작을 정의할 때는 다음을 포함해야 합니다.

- 동작이 적용될 하나 이상의 원본 시트
- 마우스오버, 선택, 메뉴 등과 같은 작업을 실행하는 사용자 동작
- 대상 매개 변수, 원본 필드 및 관련 집계(적용 가능한 경우)

동작에서 참조되는 매개 변수는 비주얼리제이션의 일부에서 참조되어야 합니다. 이러한 참조는 다양한 방법으로 수행할 수 있습니다. 예를 들어 비주얼리제이션에 사용된 계산된 필드 또는 참조선에서 매개 변수를 참조하거나 매개 변수 동작에서 참조되는 원본 필드를 사용하는 뷰를 작성할 수 있습니다.

## 매개 변수 동작을 만들기 위한 일반적인 단계

1. 하나 이상의 매개 변수를 만듭니다. 자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm)를 참조하십시오.
2. **선택 사항**: 사용자가 분석에 사용할 수 있게 만들려는 동작에 따라 해당 매개 변수를 사용하는 계산된 필드를 만들 수 있습니다. 계산된 필드 만들기에 대한 자세한 내용은 [계산된 필드 만들기](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_create.htm#Create)를 참조하십시오.
3. 매개 변수 동작을 사용할 비주얼리제이션을 작성합니다.
    
    예를 들어 매개 변수를 사용하는 계산된 필드를 만든 경우 해당 계산된 필드를 사용하여 뷰를 작성합니다. 또는 매개 변수에 연결할 필드를 뷰에 끌어 놓습니다.
4. 매개 변수를 사용하는 [매개 변수 동작](#Create)을 만듭니다. 서로 다른 용도로 여러 매개 변수 동작을 만들 수 있습니다. 매개 변수 동작은 비주얼리제이션의 시트 이름, 매개 변수 이름 및 매개 변수가 연결될 원본 필드를 참조해야 합니다.
5. 매개 변수 동작을 테스트하고 필요에 따라 해당 설정이나 비주얼리제이션의 관련 요소를 조정하여 대상 사용자에게 제공하려는 동작을 얻습니다.

**참고**: 매개 변수 동작에서 매개 변수를 사용하기 전에 Tableau에서 매개 변수를 사용하는 방법을 이해하는 것이 도움이 됩니다. 자세한 내용은 다음을 참조하십시오.

- [매개 변수 만들기](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm) 도움말 항목과 관련 매개 변수 항목을 읽어 보십시오.
- Tableau [블로그](https://www.tableau.com/ko-kr/about/blog)에서 [매개 변수로 비주얼리제이션에 멀티 뷰 추가(영문)](http://www.tableau.com/ko-kr/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767)와 [Data School](https://www.thedataschool.co.uk/) 웹 사이트에서 [매개 변수를 만드는 4단계(영문)](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/)와 같은 여러 실용적인 매개 변수 사용 방법 항목을 참조하십시오.
- 자세한 프레젠테이션을 보려면 [매개 변수 | 우리의 종착지!(영문)](https://youtu.be/Xk9HnpmWtsU) (45분)를 참조하십시오.

## 매개 변수 동작 만들기

1. 워크시트에서 워크시트 >작업을 선택합니다. 대시보드에서 대시보드 >작업을 선택합니다.
2. 작업 대화 상자에서 작업 추가를 클릭하고 매개 변수 변경을 선택합니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_add.png)
3. 작업 대화 상자에서 작업을 나타내는 알기 쉬운 이름을 지정합니다.
4. 원본 시트 또는 데이터 원본을 선택합니다. 현재 시트가 기본적으로 선택됩니다. 데이터 원본 또는 대시보드를 선택한 경우 포함된 개별 시트를 선택할 수 있습니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter-action-update3.png)
5. 사용자가 동작을 실행하는 방법을 선택합니다.
    
    - 마우스오버 - 사용자가 뷰의 마크를 마우스오버하면 실행됩니다. 또한 마크의 도구 설명에 동작에 대한 옵션을 표시합니다.
    - 선택 - 사용자가 뷰에서 마크를 클릭하거나 여러 마크를 선택하면 실행됩니다.
    - 메뉴 - 뷰에서 선택한 마크를 마우스 오른쪽 단추로 클릭(macOS: Control 클릭)하고 상황에 맞는 메뉴에서 옵션을 선택하면 실행됩니다. 또한 마크의 도구 설명에 동작에 대한 옵션을 표시합니다.
6. 대상에서 대상 매개 변수 및 원본 필드를 지정합니다. 통합 문서의 모든 매개 변수는 매개 변수 목록에서 사용할 수 있습니다.
    
    사용자가 단일 매개 변수 값으로 집계되는 여러 마크를 선택할 수 있게 하려면 집계 유형을 선택합니다.
    
    **참고**: 사용자가 여러 마크를 선택할 수 있게 하려는 경우 집계를 선택해야 합니다. 집계가 없음으로 설정되고 있는 경우 원본 필드에 대해 서로 다른 값을 포함하는 여러 마크를 선택하면 매개 변수 동작이 실행되지 않습니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter-action-update1.png)
    
    매개 변수 동작에 대해 선택한 집계는 뷰의 해당 필드에 사용된 집계와 다를 수 있습니다. 예를 들어, SUM(Sales)를 사용하는 뷰를 만들면서 매개 변수 동작에서 참조하는 Sales 원본 필드는 집계에 평균을 사용하도록 설정할 수 있습니다. 뷰에서 Sales(매출) 필드의 집계를 AVG(Sales)로 변경하면 Sales 필드를 다시 참조하도록 매개 변수 동작을 업데이트해야 한다는 것에 주의하십시오.
7. 선택을 취소할 때 수행할 작업을 지정합니다.
    
    - 현재 값 유지 - 현재 매개 변수 값이 뷰에서 유지됩니다.
    - 다음으로 값 설정 - 매개 변수 값이 표시된 값으로 되돌아갑니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter-action-update2.png)
8. 확인을 클릭하여 변경 내용을 저장하고 뷰로 돌아갑니다.
9. 비주얼리제이션과 상호 작용하여 매개 변수 동작을 테스트합니다. 동작에 대한 일부 설정을 조정하여 필요에 따라 동작을 조정합니다.

## 매개 변수 동작의 예

다음 예에서는 매개 변수 동작을 사용하는 방법을 보여줍니다. 하지만 이러한 예는 매개 변수 동작으로 가능한 작업의 시작일 뿐입니다. 이러한 예를 따라 하려면 매개 변수와 계산된 필드를 만들고 사용하는 것에 익숙해지는 것이 좋습니다. 자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm) 및 [계산된 필드 만들기](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_create.htm#Create)를 참조하십시오.

매개 변수 동작을 사용하는 방법에 대한 추가 예제는 다음을 참조하십시오.

- [매개 변수 동작을 사용하는 방법과 사용해야 하는 시점(영문)](https://www.tableau.com/ko-kr/about/blog/2019/5/parameter-actions-extend-interactivity)
- [매개 변수 동작: KPI 탐색기(영문)](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [매개 변수 동작: 연간 비교(영문)](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [매개 변수 동작: 계층화된 분석(영문)](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [매개 변수 동작: 연결(영문)](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [Tableau 매개 변수 동작을 사용하는 3가지 창조적인 방법(영어)](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/) - [PlayfairData](https://playfairdata.com/) 웹 사이트에서 Tableau Visionary인 Ryan Sleeper가 작성
- [Tableau 매개 변수 동작 살펴보기(영어)](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/) - [VizPainter](https://vizpainter.com/) 웹 사이트에서 Tableau Visionary인 Joshua Milligan이 작성

### 참조선을 동적으로 만들기

이 예제에서는 계산을 사용하지 않고 매개 변수 동작을 사용하여 참조선을 대화형으로 업데이트할 수 있는 방법에 대해 설명합니다.

참조선은 비주얼리제이션의 값을 비교하는 데 사용할 수 있는 편리한 방법입니다. 또한 매개 변수 동작을 사용하여 참조선을 동적으로 만들 수 있습니다. 참조선을 매개 변수와 연결한 다음 매개 변수 동작을 사용하여 매개 변수를 대화형으로 만들 수 있습니다. 그러면 사용자가 뷰와 상호 작용할 때 참조선이 자동으로 업데이트되어 데이터에 대한 추가적인 컨텍스트를 제공합니다.

![비주얼리제이션에서 매개 변수 동작을 업데이트하고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_reflineupdate.gif)

이 뷰에는 다음과 같은 필드가 사용됩니다.

![시계열 라인 차트가 4개의 다른 시장에서 6개월 동안 사과, 감귤류, 배의 판매 가격을 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_fields.png)

동적 참조선 예제 세부 정보

1. 매개 변수를 만듭니다. 매개 변수의 이름은 _Threshold_(임계값)입니다. 데이터 유형은 실수로 설정됩니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_reflineparam.png)
2. Threshold(임계값) 매개 변수를 사용하는 참조선을 만듭니다. 레이블은 Value(값)로 설정됩니다. 아래 채우기 옵션은 밝은 회색 색상으로 설정됩니다.

![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_referenceline.png)

4. 매개 변수 동작을 만듭니다. 이 동작은 Threshold(임계값) 매개 변수와 Values(값) 필드를 참조합니다. 이 동작은 마우스오버 시 실행됩니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_reflineaction.png)
5. 시트에서 매개 변수 동작을 테스트합니다. 뷰의 마크를 마우스오버하면 참조선이 업데이트되어 해당 값이 다른 범주의 데이터를 포함한 컨텍스트에서 어떻게 나타나는지 확인할 수 있습니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_actions_reflinetest.gif)

### 선택적 계층 표시

이 예제에서는 계산된 필드에서 참조하는 매개 변수 동작을 사용하여 대상 사용자가 뷰에 표시되는 정보의 종류를 제어할 수 있게 하는 방법에 대해 설명합니다.

![매개 변수 동작은 현재 선택된 마크에 대한 AVG(Sales) 또는 COUNTD(Orders)를 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_actions_overview.gif)

매개 변수의 일반적인 용도 중 하나는 매개 변수를 사용하여 계산의 입력 값을 변경하는 것입니다. 이 예제에서는 과일 종류에 대한 _ChooseAType_ 매개 변수와 해당 과일 종류에 대한 품종을 반환하는 계산된 필드 _Varieties_(품종)를 사용합니다. 이 계산된 필드가 원래 필드인 _Fruit variety_(과일 품종) 대신 뷰에 추가되었습니다. 사용자는 매개 변수 컨트롤을 통해 과일 종류를 선택하여 표시되는 과일 종류 및 품종을 변경할 수 있습니다.

![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_example_display1.png)

계산 및 매개 변수 컨트롤과 함께 매개 변수를 사용하여 대화형으로 매개 변수 값 변경

이것은 사용자가 뷰에서 데이터를 탐색할 수 있게 하는 한 가지 방법입니다. 매개 변수 동작으로 동일한 시나리오를 실현할 수 있지만 기능과 이점이 추가되었습니다. 뷰에서 마크와 상호 작용하는 사용자의 동작을 기반으로 매개 변수의 값을 업데이트하는 매개 변수 동작을 만들 경우 다음과 같은 이점이 있습니다.

- 사용자의 비주얼리제이션 상호 작용이 훨씬 자연스러워집니다. 사용자가 데이터 탐색의 흐름을 유지할 수 있습니다. 사용자가 매개 변수 컨트롤과 상호 작용할 필요 없이 비주얼리제이션에서 마우스오버나 클릭을 사용하여 매개 변수 값을 업데이트할 수 있습니다.
- 나중에 데이터 원본이 업데이트되고 더 많은 과일 종류 및 과일 품종 값이 추가되는 경우 해당 값이 자동으로 비주얼리제이션에 표시되고 매개 변수에서 해당 값을 자동으로 사용할 수 있게 됩니다.

매개 변수 동작을 통합하기 위해, 이 예제에서는 과일 종류의 이름으로 구성된 두 번째 시트(_Fruit Type_)를 사용합니다. 두 시트(_Fruit Type_ 및 _Varieties_)가 단일 대시보드(_Fruits_)에서 결합됩니다.

선택적 계층 예제 세부 정보

1. 위 이미지에 표시된 통합 문서에서는 _ChooseAType_ 매개 변수와 _Varieties_(품종) 계산된 필드를 사용합니다.
    
    _ChooseAType_ 매개 변수는 _모든 값_을 허용하도록 설정됩니다.
    
    ![이름, 데이터 유형, 현재 값, 표시 형식 및 허용 값에 대한 필드가 있는 매개 변수 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_display5.png)
    
    _Varieties_(품종) 계산된 필드는 _ChooseAType_ 매개 변수를 참조하여 _Fruit type_(과일 종류)에서 현재 선택된 값을 기반으로 _Fruit variety_(과일 품종) 필드의 값을 표시합니다.
    
    ![계산된 필드를 만들기 위한 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_display6.png)
2. 통합 문서에서는 _Select Fruit_(과일 선택)이라는 매개 변수 동작을 사용합니다. 이 매개 변수 동작을 만들기 위해 작성자는 시트를 클릭한 다음 워크시트 > 동작 > 동작 추가 > 매개 변수 변경을 선택했습니다.
    
    이 동작은 Fruit(과일) 데이터 원본을 사용합니다. 매개 변수와 계산 모두 작동하려면 _Fruit type_(과일 종류) 필드를 인식해야 하므로 _Fruit Type_(과일 종류) 및 _Varieties_(품종) 시트를 모두 선택해야 합니다.
    
    ![이름 지정, 원본 시트 선택 및 동작 실행 옵션이 있는 매개 변수 동작 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_display3.png)
    
    _ChooseAType_ 매개 변수는 _Fruit type_(과일 종류) 필드와 연결됩니다. 이 매개 변수 동작은 사용자가 _Fruits_(과일) 대시보드나 _Fruit Type_(과일 종류) 시트에서 과일 종류 텍스트를 마우스오버할 때마다 실행됩니다.
    
    _Varieties_(품종) 시트에서 _Fruit type_(과일 종류) 필드는 행 선반에 있지만 이 뷰에서 과일 종류 레이블을 제거하기 위해 해당 필드에 대한 머리글 표시 옵션은 선택 취소합니다.
    
    ![라인 차트는 각 과일 품종별 주간 판매량을 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameter_display4.png)
3. Fruits(과일) 대시보드에서 매개 변수 동작을 테스트합니다. 과일 종류를 마우스오버하면 해당 과일의 품종을 표시하도록 뷰가 업데이트됩니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_actions_display7.gif)

### 선택한 마크의 요약 데이터 표시

데이터 하위 집합에 대한 요약 통계를 얻는 기능은 유용한 분석 도구입니다. 이 예제에서는 선택된 마크에 대해 집계된 매개 변수 동작을 사용하여 자동으로 요약 데이터를 생성하는 방법을 보여줍니다.

이 Options라는 시트의 뷰는 과일 품종과 의도된 시장을 보여줍니다.

![도형 차트는 여러 판매 지점에 걸쳐 다양한 과일의 평균 가격을 보여줍니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata1.png)

매개 변수가 작동하려면 SUM(Values) 필드가 두 시트에 모두 있어야 합니다. SUM(Values)는 이 뷰의 마크 카드에 있는 세부 정보에 배치됩니다.

이전 Options 뷰는 두 번째 뷰의 선택기로 작동합니다. 이 두 번째 뷰는 동일한 마크를 총계 값과 수량에 대해 그리는 분산형 차트입니다. SUM(Values)는 이 뷰의 행에 배치됩니다.

![과일 품종 및 시장에 대한 색 구분과 함께 판매된 과일의 가치와 수량 간의 관계를 보여주는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata2.png)

매개 변수 동작은 대시보드에서 두 뷰가 함께 작동하도록 만드는 데 사용됩니다.

![대시보드에서 두 뷰가 함께 작동하도록 만드는 데 매개 변수 동작이 사용됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata_dashboard.gif)

요약 데이터 예제 세부 정보

1. 매개 변수를 만듭니다. 이 매개 변수의 이름은 _Average Value_(평균 값)입니다. 데이터 유형은 실수로 설정됩니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summary_parameter.png)
2. Average Value(평균 값) 매개 변수를 사용하는 참조선을 만듭니다. 레이블은 "Average value: <Value>" 텍스트를 사용하여 사용자 지정으로 설정됩니다. 선 옵션은 갈색 색상으로 설정됩니다.

![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summary_refline.png)

4. 두 시트는 한 대시보드에서 결합됩니다. 이 매개 변수 동작을 만들기 위해 대시보드 탭을 클릭한 다음 대시보드 > 동작 > 동작 추가 > 매개 변수 변경을 선택합니다.

동작의 이름은 _Average Value_(평균 값)입니다. 대상 매개 변수는 Average Value(평균 값) 매개 변수를 참조합니다. 원본 필드는 SUM(Values) (Fruit)로 설정됩니다.

집계에 대한 설정은 요약 통계 정보가 작동하는 위치입니다. 평균, 중앙값, 카운트 등을 선택하여 선택한 통계를 업데이트하도록 매개 변수를 설정합니다.

집계는 Average(평균)로 설정됩니다. 또한 뷰의 원본 필드에 대한 집계가 매개 변수 동작에 사용하는 집계와 다를 수 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata_createaction.png)

선택적으로, Options(옵션) 뷰에서 선택한 마크에 대한 하이라이트 동작을 만들 수도 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata_highlightaction.png)

11. 대시보드에서 매개 변수 동작을 테스트합니다. 머리글과 마크를 선택하면 참조선이 동적으로 업데이트되고 값의 평균이 표시됩니다.
    
    ![매개 변수 동작 예](/tableau/current/ko-kr/public/desktop/ko-kr/Img/actions_parameters_summarydata_test.gif)