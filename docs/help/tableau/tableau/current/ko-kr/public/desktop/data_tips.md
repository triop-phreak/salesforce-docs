---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fb2e3e9683e52314e7a4d9c5e0a121052ed3b1399047dcb412c0b4fdd5d5bb6
title: 데이터 작업을 위한 팁
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0e87737fb0937b0da76f714ae8c02f1192bcb8c3e443f21fe7534010a1134ea
description: Tips for formatting data for analysis, like pivoting crosstabs and removing blank cells.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 작업을 위한 팁

데이터를 다양한 방식으로 구성할 수 있습니다. Tableau Desktop을 활용하려면 분석용으로 형식이 지정된 데이터에 연결하는 것이 좋습니다. 구체적으로, 다음과 같은 데이터여야 합니다.

- 가능한 한 세밀하며 집계되지 않음(예: 날씨 데이터의 경우 월 평균보다 일별 데이터)
- 데이터베이스 테이블처럼 구성됨(크로스탭 같은 열 기반 테이블 아님)
- 관련 없는 정보 제거(데이터 및 해당 머리글이 아닌 모든 정보)

데이터가 분석용으로 구조화되어 있으면 훨씬 쉽게 질문하고 답을 얻을 수 있습니다. Tableau는 데이터에 이미 있는 집계에 의해 제한되지 않고 원시 데이터를 원하는 수준으로 집계할 수 있습니다. 필요에 따라 그룹 및 계층을 만들 수 있으며 분석 흐름에서 계산을 수행할 수 있습니다.

Tableau Desktop에는 기본적인 정리 옵션과 데이터 해석기가 있습니다. 보다 복잡한 서식 지정 문제에는 Tableau Prep이 필요할 수 있습니다.

다음 Tableau Desktop 관련 섹션에서는 데이터를 분석하기 어렵게 만들 수 있는 몇 가지 일반적인 서식 지정이나 문제를 설명하고 해결하는 방법을 제안합니다.

## 크로스탭 형식의 데이터 피벗

데이터의 형식이 크로스탭 형식으로 지정된 경우 테이블은 열 기반입니다. 열 기반 테이블에서 변수는 열 머리글로 저장됩니다. 하지만 Tableau Desktop은 행 기반 데이터용으로 최적화되어 있습니다. 행 기반 테이블에서 변수는 행 값으로 저장됩니다.

예를 들어 초등학교 학생들의 산수, 과학 및 역사 점수를 보여 주는 열 기반 테이블이 있다고 가정합니다.

![3명의 학생에 대한 학생 ID 번호, 성별, 학교 지역, 3개의 학교 과목(수학, 과학, 역사)을 보여주는 크로스탭 테이블입니다. 학교 과목 열은 연한 주황색으로 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_crosstab.png)

Tableau Desktop은 행 기반 테이블에 연결하도록 최적화되어 있지만 산수, 과학 및 역사 값은 "Subject"라는 열로 구성되어 있고 각 학생의 점수는 "Score"라는 열로 구성되어 있습니다. 이 경우 수동으로 Excel 데이터를 편집하여 열을 행으로 피벗할 수 있습니다. 다른 방법은 Desktop에서 Excel 데이터에 연결한 다음 피벗 옵션을 사용하는 것입니다. 피벗 옵션에 대한 자세한 내용은 [데이터 피벗(열을 행으로)](https://help.tableau.com/current/public/desktop/ko-kr/pivot.htm)을 참조하십시오.

![학생 ID 번호, 성별, 학교 지역, 수업 과목 및 성적 점수를 보여주는 크로스탭 피벗 테이블 예시입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_crosstab_pivot.png)

## 사전 집계된 데이터 제거

데이터가 사전 집계된 형태로 제공되는 경우가 많습니다. 즉, 데이터가 합계, 평균, 중앙값 등을 포함할 수 있습니다. 사전 집계된 데이터의 일반적인 예는 소계 및 총합계의 형태로 제공됩니다. 소계 및 총합계 데이터는 원시 데이터에서 계산되지만 원시 데이터 자체에는 포함되지 않습니다.

예를 들어 소계 정보의 행을 포함하는 테이블이 있다고 가정합니다.

![5명의 학생에 대한 학생 ID 번호, 성별, 학교 지역, 3개의 학교 과목(수학, 과학, 역사)을 보여주는 크로스탭 테이블입니다. 테이블의 하단에는 연한 주황색으로 하이라이트된 소계 행이 있으며, 여기에는 각 과목별 학생 점수의 합계가 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_preagg.png)

이 경우 사전 집계된 데이터를 제거해야 합니다. 분석에서 소계 및 총합계를 사용할 수 있도록 테이블에서 이 유형의 정보를 수동으로 제거합니다. 그런 다음 Desktop에서 Excel 데이터에 연결하고 총계 옵션을 사용하여 소계 및 총계를 계산합니다. 자세한 내용은 [비주얼리제이션에서 총계 표시](https://help.tableau.com/current/public/desktop/ko-kr/calculations_totals_grandtotal_turnon.htm)를 참조하십시오. 다른 방법은 Desktop에서 Excel 데이터에 연결하고 데이터 해석기를 설정한 다음 총계 옵션을 사용하는 것입니다. 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/public/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

![5명의 학생에 대한 학생 ID 번호, 성별, 학교 지역, 3개의 학교 과목(수학, 과학, 역사)을 보여주는 크로스탭 테이블입니다. 테이블의 하단에는 연한 주황색으로 하이라이트된 소계 행이 있으며, 여기에는 각 과목별 학생 점수의 합계가 표시되며, 해당 행은 빨간색으로 취소선이 그어져 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_preagg_remove.png)

## 머리말 텍스트 제거 또는 제외

보고서로 제공되는 Excel 데이터에 제목이나 머리말 텍스트 블록이 포함되어 있을 수 있습니다. Desktop에서는 테이블의 첫 번째 행에서 열 머리글이나 행 값을 예상하기 때문에 이 정보가 분석 중에 문제를 일으킬 수 있습니다.

예를 들어 보고서 제목 및 날짜를 포함하는 테이블이 있다고 가정합니다.

![왼쪽 맨 위에 'Excel 보고서, 2017년 1월'이라고 써진 부분이 연한 주황색으로 하이라이트되어 있고 세부 정보가 있는 크로스탭 테이블 예시입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_introstuff.png)

이 경우 제목 및 날짜 정보를 제거해야 합니다. 보고서에 제목 및 날짜를 사용하려면 다음 작업 중 하나를 수행합니다.

- Excel 데이터에서 이 정보를 수동으로 제거합니다. 그런 다음 Desktop에서 Excel 데이터에 연결하고 제목 옵션을 사용하여 보고서 제목을 추가합니다. 자세한 내용은 [뷰의 개별 부분에 대한 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_titlecaption.htm)을 참조하십시오.
- Desktop에서 Excel 데이터에 연결하고 데이터 해석기를 설정한 다음 제목 옵션을 사용합니다. 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/public/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.
- Excel 데이터에서 이 정보를 제거할 수 없는 경우 명명된 범위를 만들고 Desktop에서 명명된 범위에 연결합니다. 자세한 내용은 [Excel](https://help.tableau.com/current/public/desktop/ko-kr/examples_excel.htm)을 참조하십시오.

![왼쪽 맨 위에 불필요한 세부 정보가 빨간색 취소선으로 표시된 크로스탭 테이블 예시입니다. 'Excel 보고서, 2017년 1월'이라는 세부 정보입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_introstuff_remove.png)

## 계층적 머리글을 단일 행으로 평활화

일반적으로 Tableau Desktop에서는 Excel 데이터의 첫 번째 행만 열 머리글을 포함한다고 가정합니다. 따라서 열 머리글 여러 개가 중첩된 데이터는 분석 중에 문제를 일으킬 수 있습니다.

예를 들어 주 머리글 하나와 여러 개의 하위 머리글을 포함하는 테이블이 있다고 가정합니다.

![4명의 학생에 대한 학생 ID 번호, 성별, 학교 지역, 3개의 학교 과목(수학, 과학, 역사)을 보여주는 크로스탭 테이블입니다. 테이블의 맨 위에는 연한 주황색으로 하이라이트된 '캘리포니아'라는 테이블 머리글이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_hierheaders.png)

이 경우 머리글 계층 구조를 평활화하거나 제거해야 합니다. 이 작업을 수행하려면 Excel 데이터에서 직접 계층 구조의 각 머리글에 대해 새 열을 수동으로 만들 수 있습니다. 다른 방법은 Tableau Desktop에서 Excel 데이터에 연결한 다음 데이터 해석기를 설정하는 것입니다. 머리글이 올바르게 평활화되었는지 확인합니다. 데이터 해석기에 대한 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/public/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

![학생 ID, 시/도, 성별, 학교 및 시험 점수를 표시하는 크로스탭 테이블입니다. State(시/도) 열은 연한 녹색으로 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_hierheaders_flat.png)

### 빈 셀이 있지 않은지 확인

계층적 머리글에 대해 새 열을 만드는 경우 새 열의 각 셀에 값이 포함되어 있는지 확인합니다.

![학생 ID 번호, 성별, 학교 지역, 수업 과목 및 성적 점수를 보여주는 크로스탭 피벗 테이블 예시입니다. State(시/도) 열은 연한 주황색으로 하이라이트되어 있으며, 열의 총 10개 행 중 8개에만 텍스트가 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_blankcells.png)

각 행에 대해 동일한 값을 반복해서 사용할 수 있지만 각 행에 계층적 머리글에 저장된 데이터와 행을 연결하는 데이터가 포함되어 있어야 합니다. Excel 데이터에서 빈 셀을 수동으로 제거해야 합니다.

![학생 ID 번호, 성별, 학교 지역, 수업 과목 및 성적 점수를 보여주는 크로스탭 피벗 테이블 예시입니다. State(시/도) 열은 연한 녹색으로 하이라이트되어 있으며, 10개의 행 각각에 시/도가 채워져 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_blankcells_none.png)

## 빈 행 제거

데이터에 빈 행이 있지 않은지 확인합니다. 빈 행을 수정하려면 Excel 데이터에서 빈 행을 제거해야 합니다.

![학생 ID 번호, 성별, 학교 지역, 수업 과목 및 성적 점수를 보여주는 크로스탭 피벗 테이블 예시입니다. 두 개의 빈 줄이 연한 주황색으로 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_blankrows.png)

## 누락된 머리글 추가

누락된 열 머리글이 있지 않은지 확인합니다. 누락된 머리글을 수정하려면 수동으로 누락된 머리글을 Excel 데이터에 직접 추가해야 합니다.

![학생 ID 번호, 성별, 학교 지역, 수업 과목 및 성적 점수를 보여주는 크로스탭 피벗 테이블 예시입니다. 비어 있는 두 개의 열 머리글이 연한 주황색으로 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/excel_tips_blankheaders.png)