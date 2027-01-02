---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f27226a2f00b0fb0e9abfe045982df8faa0d6e0253f1afca28cca713ec910340
title: 임시 계산
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_adhoc.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_adhoc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 651206f66ea37f4d64b9eee477235e9eea3550639992d9f01760a23e8fa3fddc
description: Understand ad-hoc (in-line) calculations you create and update directly on a field in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 임시 계산

임시 계산은 뷰의 선반에서 필드를 사용하여 작업하면서 만들고 업데이트할 수 있는 계산입니다. 임시 계산을 입력 계산이나 인라인 계산이라고도 합니다.

## 임시 계산 만들기

<table class="table--plain"><tbody><tr><td><p>기존 필드를 두 번 클릭하여 편집을 시작합니다.</p></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/calc_adhoc1.png" alt="열 선반에는 YEAR(Order Date)가 있고 행 선반에는 SUM(Profit)가 있습니다."></td></tr><tr><td>빈 선반이나 선반의 빈 부분을 두 번 클릭하여 새 계산을 만들 수도 있습니다.</td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/calc_adhoc2.png" alt="열 선반에는 YEAR(Order Date)가 있고 행 선반은 비어 있습니다."></td></tr><tr><td>입력하여 식을 업데이트하거나, <span class="uicontrol">데이터</span> 패널에서 식으로 또는 뷰의 원하는 위치로 새 필드를 끌어 놓습니다.</td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/calc_adhoc3.png" alt="열 선반에는 MONTH(Order Date)가 있고 행 선반에는 수익 합계를 매출 합계로 나눈 계산이 있습니다."></td></tr><tr><td><p>Enter 또는 Tab 키를 누르거나 식 바깥쪽을 클릭하여 식을 커밋하고 계산을 닫은 다음 뷰를 업데이트합니다.</p><p>계산을 닫지 않고 식을 커밋하고 뷰를 업데이트하려면 Ctrl+Enter(또는 Mac의 경우 Command+Enter)를 누릅니다.</p></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/calc_adhoc4.png" alt="열 선반에는 YEAR(Order Date)가 있고 행 선반에는 매출로 나눈 수익 합계의 집계가 있습니다."></td></tr></tbody></table>

임시 계산은 행, 열, 마크 및 측정값 선반에서 지원되며, 필터 또는 페이지 선반에서는 지원되지 않습니다.

Tableau Desktop에서 작업하는 경우 임시 계산의 오류는 빨간색으로 밑줄이 그어져 표시됩니다. 오류를 마우스오버하면 오류 해결을 위한 제안 사항이 표시됩니다.

**참고**: 데이터 패널에서 임시 계산에는 이름이 지정되지 않지만 통합 문서를 닫을 경우 저장됩니다. 임시 계산을 저장하여 다른 통합 문서 시트에서 사용하려면 임시 계산을 데이터 패널에 복사합니다. 브라우저가 아닌 Tableau Desktop에서는 계산에 이름을 지정할지 묻는 메시지가 나타납니다. 임시 계산에 이름을 지정하면 계산 에디터로 만든 계산과 같아지며 통합 문서의 다른 시트에서 사용할 수 있게 됩니다. [Tableau 계산 시작하기](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_create.htm)을 참조하십시오.

## 여러 줄 임시 계산

임시 계산을 입력할 때 Shift+Enter를 눌러 새 줄을 시작할 수 있습니다. 하지만 임시 계산에는 현재 줄만 표시되므로 임시 계산에 여러 줄이 포함되어 있다는 것을 알 방법이 없는 사용자가 계산을 보거나 편집할 때 혼동을 줄 수 있습니다.

여러 줄 임시 계산의 첫 번째 줄은 계산의 제목 역할을 하는 설명일 수 있습니다. 계산을 커밋한 후 선반에는 이 줄만 표시됩니다.

//City and State

\[City\] + ', ' + \[State\]

## 임시 계산 및 집계

입력한 식이 측정값(숫자를 반환하는 값)으로 확인되면 식을 커밋할 때 Tableau에서 자동으로 식에 집계를 추가합니다. 예를 들어 임시 계산에 `DATEDIFF('day',[Ship Date],[Order Date])`를 입력한 다음 Enter 키를 누르면 다음과 같은 식이 표시됩니다.

SUM(DATEDIFF('day',\[Ship Date\],\[Order Date\]))

임시 계산에서 이미 집계된 필드인 필드(예: SUM(\[Profit\]))를 사용하는 경우 나타나는 결과가 집계 계산입니다. 예를 들어 임시 계산 `SUM([Profit])/SUM([Sales])`를 커밋하면 결과가 다음과 같습니다.

AGG(SUM(\[Profit\])/SUM(\[Sales\]))

집계 계산에 대한 자세한 내용은 [Tableau의 집계 함수](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_aggregate_create.htm)을 참조하십시오.

## 심층 분석과 실험을 위한 임시 계산

일반적으로는 다음과 같은 작업을 수행하여 즉석에서 임시 계산을 만듭니다.

- 추측값 테스트
- 가상 시나리오 시험
- 복잡한 계산 디버그

## 임시 계산 관리

임시 계산을 관리하려면 다음과 같은 키 입력을 사용합니다.

- 행, 열, 마크 또는 측정값 선반에서 기존 필드를 두 번 클릭하여 임시 계산으로 엽니다.
- 임시 계산을 처음부터 만들려면 이러한 선반의 빈 부분을 두 번 클릭합니다.
- 임시 계산을 취소하려면 Esc 키를 누릅니다.
- 임시 계산을 커밋하여 뷰를 업데이트하고 임시 계산을 닫으려면 Enter 키를 누릅니다. 임시 계산을 닫지 않고 변경 내용을 커밋하고 뷰를 업데이트하려면 Ctrl+Enter를 누릅니다.
- Tableau Desktop에서 작업하는 경우 한 선반에서 현재 임시 계산 오른쪽에 필드가 있을 때 Tab 키를 누르면 해당 필드가 임시 계산으로 열립니다. 선반에서 현재 임시 계산 오른쪽에 필드가 없는 경우 Tab 키를 누르면 새 임시 계산이 열립니다. Shift+Tab은 왼쪽으로 이동한다는 것을 제외하면 기능이 동일합니다.
- 선반에서 명명된 필드를 두 번 클릭하여 편집하는 경우 원래 명명된 필드를 변경하는 것이 아닙니다.

또한 임시 계산 사용 시 다음과 같은 규칙이 적용됩니다.

- 임시 계산은 한 번에 하나씩 열 수 있습니다.
- 관련된 지리적 역할이나 회계 연도 설정이 있는 필드를 임시 계산에 추가하면 임시 계산이 해당 역할이나 설정을 상속합니다.
- 임시 계산을 마우스 오른쪽 단추로 클릭하면 표시되는 상황에 맞는 메뉴는 뷰에 있는 같은 유형의 모든 다른 필드에서 사용할 수 있는 옵션과 동일한 옵션을 지원합니다. 여기에는 집계 또는 서식을 변경하는 기능이 포함됩니다.
- 그룹, 집합, 계층 또는 매개 변수를 만들 때에는 임시 계산을 사용할 수 없습니다.
- 추세선, 예측 및 참조선, 구간, 분포를 만들 때에는 임시 계산을 사용할 수 있습니다.