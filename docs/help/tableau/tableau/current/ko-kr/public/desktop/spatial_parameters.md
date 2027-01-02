---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 143a3be228842e90f98360854dfb611a18e6a98429b1d7f674aaedc323747250
title: 공간 매개 변수 및 연산자
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4f0bc0a062a06260e253a5d1997b098206aedb0c24c8602b07637c69117b5b4
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 공간 매개 변수 및 연산자

## 공간 매개 변수

공간 데이터로부터 계산에 사용할 공간 매개 변수를 만들 수 있습니다. 데이터 원본에서 공간 매개 변수를 로드하거나 잘 알려진 텍스트(WKT)를 사용하여 Tableau에서 공간 매개 변수를 만들 수 있습니다. 공간 매개 변수는 점, 다각형, 다각형, 라인 또는 이러한 유형의 동질적 집합일 수 있습니다. 공간 매개 변수는 매개 변수 컨트롤, 매개 변수 동작 및 동적 값과 같은 Tableau의 다른 매개 변수를 사용하는 것과 동일한 방식으로 사용하십시오.

Tableau 25.2부터부터 동적 맵 표시 영역 매개 변수를 사용하여 공간 데이터 값 매개 변수를 맵 표시 영역인 사각형으로 설정할 수 있습니다. 이 기능을 사용하면 반응이 빠른 대화식 맵 비주얼리제이션을 만들 수 있습니다. 자세한 내용은 [맵 표시 영역 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/Map_Viewport_Parameters.htm)를 참조하십시오.

**참고:** 공간 매개 변수는 위도 및 경도 좌표와 같은 공간 데이터의 필드만 사용하여 만들 수 있습니다. 텍스트 문자열 필드로는 만들 수 없습니다. 예를 들어 국가 필드는 지리적 역할이 적용된 텍스트 문자열이지만 여전히 텍스트 문자열이긴 합니다.

### 공간 매개 변수 만들기

데이터 패널에서 매개 변수를 만들려면 다음을 수행합니다.

1. 오른쪽 위의 드롭다운 화살표를 클릭하고 매개 변수 만들기를 선택합니다.
    
    또는 필드를 마우스 오른쪽 단추로 클릭하고 매개 변수 만들기를 선택할 수 있습니다.  
      
    ![매개 변수를 만들기 위한 대화 상자.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_create.png)
2. 매개 변수 만들기 대화 상자에서 공간 매개 변수의 이름을 지정합니다.
3. 데이터 유형 드롭다운을 열고 공간을 선택합니다.  
      
    ![매개 변수를 만드는 대화 상자에 있는 데이터 유형 드롭다운 및 하이라이트된 공간 유형.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spatialtype_parameter.png)
4. 허용 가능한 값에서 전체 또는 목록을 선택합니다.  
    목록을 선택하면 WKT를 사용하여 값을 채우거나 필드에서 값을 채울 수 있습니다. 도메인 나열 매개 변수의 경우 매개 변수 이름을 지정할 때 별칭을 사용하는 것이 좋습니다. 예를 들어 공간 매개 변수의 이름을 POINT(-73.9856 40.7484079) 대신 엠파이어 스테이트 빌딩으로 지정합니다. 별칭은 도메인 나열 매개 변수에만 사용할 수 있습니다.
5. 다음에서 값 추가 옆에 있는 드롭다운 메뉴를 열고 필드를 선택합니다. WKT 값을 그리드에 직접 입력할 수도 있습니다.
6. 확인을 선택합니다.

공간 매개 변수가 데이터 패널 하단의 매개 변수 섹션 아래에 나타납니다.

### 공간 매개 변수 시각화

공간 매개 변수를 시각화하려면 계산에 매개 변수를 사용합니다.

1. 분석 > 계산된 필드 만들기를 선택합니다.
2. 계산 에디터가 열리면 계산된 필드의 이름을 지정합니다.
3. 계산 에디터에서 매개 변수를 끌어서 수식에 놓습니다.
4. 확인을 선택합니다.

새 계산된 필드가 데이터 패널에 추가됩니다. 데이터 유형 아이콘 앞에 =가 표시되어 계산된 필드임을 나타냅니다. 이제 맵 레이어에 끌어다 놓거나 알약을 두 번 클릭하여 매개 변수를 시각화할 수 있습니다.

매개 변수 컨트롤, 매개 변수 동작 또는 동적 매개 변수를 사용하여 매개 변수 값을 변경할 수 있습니다.

### 비주얼리제이션에 공간 매개 변수 컨트롤 표시

매개 변수 컨트롤은 매개 변수 값을 수정하는 워크시트 카드입니다. 이는 뷰를 수정하는 컨트롤을 포함한다는 점에서 필터 카드와 유사합니다.

공간 매개 변수 컨트롤을 표시하려면 데이터 패널에서 매개 변수를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 매개 변수 표시를 선택합니다.  
  
![매개 변수 표시 옵션이 하이라이트된 매개 변수의 상황에 맞는 메뉴.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/parameter_save.png)  

공간 매개 변수 컨트롤은 여러 가지 방법으로 사용할 수 있습니다. 입력 컨트롤로 WKT를 입력하여 매개 변수 값을 설정하거나 매개 변수의 별칭을 입력할 수 있습니다. 목록 또는 드롭다운 컨트롤을 사용하여 공간 매개 변수를 볼 수도 있습니다.

매개 변수와 매개 변수 사용 방법에 대해 자세히 알아보려면 [매개 변수 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm)를 참조하십시오.

## 공간 연산자

Tableau 버전 24.3부터 계산에 공간 연산자를 사용할 수 있습니다.

계산된 필드에 대한 자세한 내용과 이를 사용하는 방법에 대해서는 [Tableau에서 간단한 계산된 필드 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_formulas.htm)를 참조하십시오.

### 공간 연산자를 사용하여 계산된 필드 만들기

1. Tableau의 워크시트에서 분석 > 계산된 필드 만들기를 선택합니다.
2. 계산 에디터가 열리면 계산된 필드의 이름을 지정합니다.
3. 계산 에디터에서 수식에 공간 연산자를 사용합니다.
    
    예: UNION(\[기하 도형\])
4. 확인을 선택합니다.

계산된 필드임을 나타내기 위해 데이터 유형 아이콘 앞에 ![공간 계산된 필드를 나타내는　등호 기호 및 지구본 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spatialcalculatedfieldlogo_28x15.png) 아이콘이 표시된 상태로 새로운 계산된 필드가 공간 연산자와 함께 데이터 패널에 추가됩니다.

### Tableau에서 사용할 수 있는 공간 연산자

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">연산자</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정의</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">겹치는 구역에서는 두 번째 인수의 모든 영역을 첫 번째 인수에서 제거하고 남은 영역의 부분을 계산합니다. 겹치지 않는 구역에서는 두 번째 인수의 영역을 삭제합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spatialoperator_difference.png" alt="가운데가 채워지지 않고 왼쪽만 채워진 벤 다이어그램으로, 그 옆에 두 개의 지리적 구역은 둘 사이의 차이만 표시합니다."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">연산자</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정의</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">두 번째 인수의 영역에서 첫 번째 인수의 영역과 겹치는 부분을 계산하여 반환합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">연산자</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정의</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">두 번째 인수의 영역에서 첫 번째 인수의 영역과 겹치는 부분을 계산하고 두 부분 모두에서 삭제합니다. 두 인수 모두에서 영역의 나머지 부분을 반환합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spatialoperator_symdifference.png" alt="두 공간 데이터 집합의 맵 옆에 가운데 부분이 삭제된 벤 다이어그램으로, 겹치는 구역이 삭제되어 있습니다."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">연산자</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">정의</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>단항 유니온(하나의 매개 변수) </strong></p><p>구문: <code>Union (Spatial)</code></p><ul><li><p>요소 및 LineString: 원래 입력을 반환합니다.</p></li><li><p>다각형: 다중 다각형 내의 모든 개별 다각형을 겹치는 곳마다 더 큰 다각형으로 분해하여 공간적 유니온을 계산합니다. 경우에 따라 다각형 하나로 구성될 수 있는 다중 다각형을 반환합니다.</p></li></ul><p><strong>이항 유니온(두 개의 매개 변수) </strong></p><p>구문: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>요소 및 LineString: 두 매개 변수에서 각 유형의 모든 요소를 결합합니다.</p></li><li><p>다각형: 두 매개 변수 사이의 모든 다각형을 겹치는 곳마다 더 큰 다각형으로 분해하여 공간적 유니온을 계산합니다. 경우에 따라 다각형 하나로 구성될 수 있는 다중 다각형을 반환합니다.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spatialoperator_union.png" alt="계산된 필드에서 Union 공간 연산자를 사용한 후 Washington(워싱턴) 주의 윤곽선 옆에 모든 도시가 자체 다각형으로 표시된 워싱턴 주의 맵입니다."></p></td></tr></tbody></table>