---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d1ff60a50729fd7dd0444971d12714b8f1defe184b9fa5e74cf65bd5dd231f9
title: 동적 색상 범위
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adb1b07d5aa4f12ce3ef4a9fd213e6e12662ac8d55be270765ff70d560f56b3b
description: 동적 색상 범위를 사용하면 색상 범위를 매개 변수 값에 연결하여 데이터 추세를 더 효과적으로 시각화할 수 있습니다
products:
  - Tableau Desktop
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동적 색상 범위

동적 색상 범위를 사용하면 색상 범위를 매개 변수 값에 연결하여 데이터 추세를 더 효과적으로 시각화할 수 있습니다. 매개 변수 동작을 사용하면 선택 내용이나 마크 마우스오버에 따라 색상 범위를 동적으로 업데이트하고 색상 범위의 시작점, 중심점 및 끝점을 매개 변수에 연결할 수 있습니다. 이를 통해 사용자 지정이 가능할 뿐만 아니라 색상표를 왜곡할 수 있는 이상값 데이터를 무시할 수 있습니다. 또한 대시보드의 모든 비주얼리제이션 간에 범위 값을 동기화하여 더 빠른 인사이트를 얻을 수 있습니다.

## 지원되는 필드 및 색상표 유형 사용

연속형 필드(일반적으로 측정값)에서 동적 색상 범위를 사용할 수 있습니다. 단일 색상표 및 다중 색상표를 포함하여 Tableau의 수량 색상표에 동적 색상 범위를 적용할 수 있습니다.

### 단일 색상표

일반적으로 순차형 색상표에는 단일 색상이 다양한 색도로 표시됩니다. 연속적인 색상 범위에서 최소한 두 개의 끝 색상을 지정해야 합니다.  
  
![주황색 단일 색상표 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dcr_sequential.png)

### 다중 색상표

다중 색상표는 중간 색상을 공유하지만 양 끝의 색상이 서로 다른 두 개의 단일 색상표와 같습니다. 이 유형의 색상표는 색상 강도(얼마나 어둡거나 밝은지)를 사용하여 숫자의 크기를 표시하고 실제 색상(주황색 또는 파란색)을 사용하여 숫자가 어느 범위에 속하는지 표시하는 두 가지 값 범위를 표시합니다. 다중 색상표는 양수와 음수의 차이를 표시하는 데 주로 사용됩니다.  
  
![Tableau의 빨간색과 파란색 다중 색상표 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dcr_divergeng.png)

## 마크 선택에 따라 동적 색상 범위 구성

Tableau 25.3부터 선택한 마크를 기반으로 색상 범위를 자동으로 업데이트할 수 있으므로 별도의 매개 변수 및 매개 변수 동작 워크플로우가 필요하지 않습니다.

색상 범위의 시작, 가운데 또는 끝 지점을 구성하려면:

1. 마크 카드에서 색상을 클릭하고 색상 편집…을 선택합니다.
2. 원하는 범위 지점(시작, 가운데 또는 끝)의 드롭다운 메뉴에서 상호 작용 시 업데이트를 선택합니다.
3. 비주얼리제이션으로 돌아가서 마크를 클릭하여 선택한 범위 지점에 해당하는 값을 설정합니다.

동적으로 업데이트하려는 다른 범위 지점에 대해 이 프로세스를 반복합니다.  
  
![상호 작용 시 업데이트의 시작, 가운데 및 끝을 설정하는 옵션이 있는 색상 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dynamic_color_selection.png)

## 기존 매개 변수를 사용하여 동적 색상 범위 구성

기존 매개 변수에 사용된 모든 정량적　연속형 필드에 동적 색상 범위를 구성할 수도 있습니다.

1. 매개 변수를 설정한 후 마크 카드에서 색상을 선택합니다.
2. 색상 편집…을 선택합니다.
3. 색상 편집 대화 상자에서 시작점과 끝점 옆에 있는 드롭다운을 확장합니다. 자동 또는 사용자 지정을 선택하거나 매개 변수를 사용하여 매개 변수 동작으로 색상 범위가 동적으로 업데이트되도록 설정할 수 있습니다.  
      
    ![색상 편집 대화 상자를 사용하여 동적 색상 범위를 구성할 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dcr_edit_colors.png)

## 매개 변수 동작에 동적 색상 범위 연결

더 효율적인 색상 대비를 위해 매개 변수 컨트롤에 원하는 값을 입력할 수 있습니다. 좀 더 대화형의 솔루션을 원한다면 색상 범위 지점이 매개 변수 동작에 연결되도록 매개 변수를 구성하면 됩니다.

1. 그러려면 다음 속성을 사용하여 [매개 변수 동작을 만듭니다](https://help.tableau.com/current/pro/desktop/ko-kr/actions_parameters.htm#Create).
2. 원본 시트를 워크시트 또는 대시보드의 시트로 설정합니다.
3. 대상 매개 변수를 동적 색상 범위에 연결할 매개 변수로 설정합니다.
4. 원본 필드를 색상 인코딩에 사용되는 연속형 측정값으로 설정합니다.
5. 집계를 설정합니다.
    
    - 색상 범위의 시작에는 최소값 또는 1사분위를 사용합니다.
    - 색상 범위의 끝에는 최대값 또는 3사분위를 사용합니다.
6. 선택을 해제할 경우의 결과가 현재 값 유지로 설정되어 있는지 확인합니다. 그래야 상호 작용 간에 색상표 변경 내용이 유지됩니다.  
      
    ![동적 색상 범위가 연속형 필드로 설정된 매개 변수 동작 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dcr_parameteraction.png)

이 매개 변수 동작을 사용하면 비주얼리제이션의 마크와 상호 작용할 때 색상 범위가 동적으로 업데이트됩니다.

## 제한 사항 및 드문 사례 이해

동적 색상 범위는 [스토리](https://help.tableau.com/current/pro/desktop/ko-kr/stories.htm) 내에서 업데이트되지 않습니다.

동적 색상 범위에 사용된 매개 변수를 삭제하면 범위 값이 가장 최근 매개 변수 값으로 설정됩니다. 다음번에 색상을 편집할 때 동적 색상 범위에 대한 새 매개 변수를 선택하라는 메시지가 표시됩니다.