---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ce0a631f55202a97054489626b2a85f2f67def25627ed408b6fcd2e6fb7d131
title: Null 및 기타 특수 값 처리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_specialvalues.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_specialvalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b472ff741e1ca21e07c92e850a03bb8830be58ececcba6aed0d994453072cdb1
description: Handle null and other special values that Tableau cannot plot, using the special values indicator.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Null 및 기타 특수 값 처리

일부 데이터는 Tableau에서 특수 처리가 필요합니다. 이러한 데이터에는 다음이 포함됩니다.

- Null 값
- 인식되지 않거나 모호한 지리적 위치
- 로그 배율로 작업할 경우 음수 또는 0 값
- 트리맵으로 작업할 경우 음수 또는 0 값

## 특수 값 표시기

데이터에 이러한 특수 값이 포함되어 있으면 Tableau에서 해당 값을 뷰에 그릴 수 없습니다. 대신 뷰의 오른쪽 아래에 표시기가 표시됩니다. 이러한 값을 처리하는 방법에 대한 옵션을 보려면 표시기를 클릭합니다.

![위치를 편집하거나, 데이터를 필터링하거나, 기본 위치에 데이터를 표시하는 옵션이 있는 특수 값 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datafields_specialvalues1.png)

값 처리 방법을 알 수 없는 경우에는 특수 값 표시기를 유지하도록 선택할 수 있습니다. 일반적으로 뷰에 표시되지 않은 데이터가 있음을 알 수 있도록 이 표시기를 계속 표시해야 합니다. 그러나 숨기도록 선택할 수도 있습니다. 숨기기는 데이터를 변경하는 것이 아니라 표시기를 숨기는 것입니다.

### 표시기 표시 및 숨기기

표시기를 숨기려면 표시기를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 표시기 숨기기를 선택합니다. 또는 분석 메뉴를 열고 특수 값 > 숨기기를 선택합니다.

특수 값 표시기를 숨겼다가 다시 표시하려면 분석 메뉴를 열고 특수 값 > 표시를 선택합니다.

## 로그 축의 Null 숫자와 날짜 및 음수 값

Null 값은 비어 있는 필드이며 누락되거나 알 수 없는 값을 나타냅니다.

측정값이나 연속형 날짜를 뷰로 끌면 해당 값이 연속형 축에 표시됩니다. 필드에 Null 값이 포함되어 있거나 로그 축에 0 또는 음수 값이 있으면 Tableau에서 필드를 그릴 수 없습니다. 이러한 값이 존재하는 경우 뷰 오른쪽 아래에 알 수 없는 값이 존재함을 알리는 표시기가 나타납니다. 표시기를 클릭하고 다음 옵션 중 하나를 선택할 수 있습니다.

- 데이터 필터링 - 필터를 사용하여 널 값을 뷰에서 제외합니다. 데이터를 필터링하면 뷰에 사용되는 모든 계산에서도 널 값이 제외됩니다.
- 기본 위치에 데이터 표시 - 데이터를 축의 기본 위치에 표시합니다. 이 경우 널 값이 계산에도 포함됩니다. 기본 위치는 데이터 유형에 따라 달라집니다. 아래 표에서는 기본값을 정의합니다.
    
    | 데이터 유형 | 기본 위치 |
    | --- | --- |
    | 숫자 | 0 |
    | 날짜 | 12/31/1899 |
    | 로그 축의 음수 값 | 1 |
    | 알 수 없는 지리적 위치 | (0,0) |

### Null 값 제거

- Null 차원 또는 불연속형 측정값을 필터링하려면 알약 모양을 필터 선반으로 끌어오고 **Null**을 선택 취소합니다. Null 값은 불연속형 값과 함께 목록에 나타나며 제거할 수 있습니다.
- 측정값에 Null 값이 포함되어 있으면 일반적으로 뷰에 0으로 그려집니다. 이러한 Null 값을 모두 억제하는 방법을 포함한 다른 옵션을 보려면 [Null 값 서식](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_numbers.htm#Format_null_values)을 참조하십시오.

**참고**: 계산된 필드에서 Null 값을 처리하는 데 사용할 수 있는 ISNULL() 및 IFNULL() 함수에 대한 자세한 내용은 [논리 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_logical.htm)를 참조하십시오.

## 알 수 없는 지리적 위치

맵과 지리적 필드로 작업할 경우 알 수 없거나 모호한 위치는 뷰의 오른쪽 아래에 표시기로 식별됩니다. 표시기를 클릭하고 다음 옵션 중 하나를 선택할 수 있습니다.

- 위치 편집 - 데이터를 알려진 위치에 매핑하여 위치를 수정합니다.
- 데이터 필터링 - 필터를 사용하여 알 수 없는 위치를 뷰에서 제외합니다. 이 경우 해당 위치는 계산에 포함되지 않습니다.
- 기본 위치에 데이터 표시 - 값을 맵의 기본 위치인 (0, 0)에 표시합니다.

## 트리맵의 0 및 음수 값

트리맵으로 작업할 경우 null 또는 0 값은 뷰의 오른쪽 아래에 표시기로 표시됩니다. 표시기를 클릭하고 다음 옵션 중 하나를 선택할 수 있습니다.

- 데이터 필터링 - 필터를 사용하여 알 수 없는 위치를 뷰에서 제외합니다. 이 경우 해당 위치는 계산에 포함되지 않습니다.
- 절대값 사용 - 절대값을 사용하여 뷰의 해당 영역에 대한 크기를 결정합니다. 예를 들어 값 5와 -5는 동일한 크기로 표시됩니다.