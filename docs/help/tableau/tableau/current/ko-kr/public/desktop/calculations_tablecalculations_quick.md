---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f9e6071add2697ae85db54a51d5f2f0ee8ce7f35f6f3ab1717fc2fb52239b94
title: 퀵 테이블 계산
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a83c6cb79ef7c83c39854d8e2c649f1b187772609f254d510090c2d3eae4c9f6
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 퀵 테이블 계산

퀵 테이블 계산을 사용하면 공통적인 테이블 계산을 해당 계산 유형의 가장 일반적인 설정을 사용하여 비주얼리제이션에 빠르게 적용할 수 있습니다. 이 문서에서는 예제를 사용하여 비주얼리제이션에 퀵 테이블 계산을 적용하는 방법을 보여 줍니다.

Tableau에서 다음과 같은 퀵 테이블 계산을 사용할 수 있습니다.

- 누계
- 차이
- 비율 차이
- 구성 비율
- 순위
- 백분위수
- 이동 평균
- YTD 총계
- 통합 성장률
- 전년 대비 성장률
- YTD 성장률

자세한 내용은 [테이블 계산 유형](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm)을 참조하십시오.

## 퀵 테이블 계산은 테이블 계산과 어떻게 다릅니까?

퀵 테이블 계산은 Tableau의 비주얼리제이션에 빠르게 적용할 수 있는 테이블 계산입니다. 퀵 테이블 계산은 선택한 계산 유형에 대한 가장 일반적인 설정을 사용하여 비주얼리제이션에 적용되므로 중단 없이 분석을 계속할 수 있습니다. 기존 테이블 계산을 사용해도 동일한 설정을 적용할 수 있지만 수동으로 적용해야 합니다.

## 비주얼리제이션에 퀵 테이블 계산 적용

아래의 단계를 수행하여 비주얼리제이션에 퀵 테이블 계산을 적용하는 방법을 배워 보십시오.

### 비주얼리제이션 설정

1. Tableau Desktop을 열고 Tableau와 함께 제공된 **샘플 - 슈퍼스토어** 데이터 원본에 연결하고 새 워크시트로 이동합니다.
2. **데이터** 패널에서 Order Date(주문 날짜)를 열 선반으로 끌어옵니다.
3. State(시/도)를 행 선반으로 끌어옵니다.
4. Sales(매출)를 마크 카드의 텍스트로 끌어옵니다.
5. Profit(수익)을 마크 카드의 색상으로 끌어옵니다.
6. 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 사각형을 선택합니다.
    
    ![마크 카드 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/quicktablecalc1.png)

비주얼리제이션이 다음과 같이 업데이트됩니다.

![시/도별 및 연도별 매출 데이터를 보여주는 히트 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/quicktablecalc2.png)

### 퀵 테이블 계산 적용

1. 마크 카드에서 SUM(Profit)을 마우스 오른쪽 단추로 클릭하고 퀵 테이블 계산 > 이동 평균을 선택합니다.
    
    **참고**: 뷰의 측정값에 대해서만 퀵 테이블 계산을 수행할 수 있습니다.
    
    필드에 퀵 테이블 계산이 적용되고 있음을 나타내기 위해 필드에 델타 기호가 나타납니다. 비주얼리제이션의 색상이 업데이트되어 전체 연도 범위의 수익 이동 평균을 보여 줍니다.

![퀵 테이블 계산입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/quicktablecalc3.gif)

### (선택 사항) 퀵 테이블 계산 사용자 지정

1. 마크 카드에서 Sum(Profit)를 마우스 오른쪽 단추로 클릭하고 테이블 계산 편집을 선택합니다.
2. 대화 상자가 열리면 다음 옵션을 구성할 수 있습니다.

- 계산 유형
- 값을 집계하는 방법
- 계산을 수행하는 방법(계산 주소 지정 및 파티션 지정 방법)

이러한 옵션에 대한 자세한 내용은 [테이블 계산 유형](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm) 및 [기본 사항: 주소 지정 및 파티션 지정](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations.htm#Basics)을 참조하십시오.

계산을 변경하면 비주얼리제이션이 업데이트됩니다. 계산이 수행되는 방식을 보여 주기 위해 하이라이트 및 번호 지정이 사용됩니다. 예를 들어 다음 이미지에서 계산은 전체 테이블의 각 주에 대해 수행됩니다.

![테이블 계산 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/quicktablecalc4.png)

이 설정이 변경되면 변경 내용을 나타내기 위해 비주얼리제이션과 하이라이트가 업데이트됩니다.

![테이블 계산 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/quicktablecalc5.png)

## 참고 항목

[계산 이해: 테이블 계산](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand_types.htm#Table)

[테이블 계산으로 값 변환](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations.htm)

[테이블 계산 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations_custom.htm)