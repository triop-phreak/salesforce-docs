---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b78d03c86bdc6699da7aa6e6258c237ee1d1e83751b346184906b3e41fe90c7
title: "빠른 시작: 혼합형 차트"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e678678cc662075d6d9decac5a257b70f8c4e239462e3c719d0a0073ee700f4
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 혼합형 차트 작성

혼합형 차트는 한 비주얼리제이션에서 여러 마크 유형을 사용하는 뷰입니다. 예를 들어 수익 합계를 막대로 표시하고 막대를 가로지르는 라인으로 매출 합계를 표시할 수 있습니다. 혼합형 차트를 사용하여 한 뷰에서 다양한 상세 수준을 표시할 수도 있습니다. 예를 들어 한 라인 차트에서 개별 라인으로 각 고객 세그먼트의 시간별 평균 매출을 표시한 다음 또 다른 라인 차트로 모든 고객 세그먼트의 통합 평균을 표시할 수 있습니다.

혼합형 차트를 만들려면 아래 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 Tableau Public 샘플 데이터 페이지에서 다운로드 가능).
2. 새 워크시트로 이동합니다.
3. **데이터** 패널에서 Order Date(주문 날짜)를 열 선반으로 끌어옵니다.
4. 열 선반에서 YEAR(Order Date)를 다시 마우스 오른쪽 단추로 클릭하고 월을 선택합니다.
    
    ![월 옵션이 선택되어 하이라이트된 필터 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/area_charts1.2.png)
5. **데이터** 패널에서 Sales(매출)를 행 선반으로 끌어 놓습니다.
6. **데이터** 패널에서 Profit(수익)를 행 선반으로 끌어 SUM(Sales) 오른쪽에 놓습니다.
7. 행 선반에서 SUM(Profit)를 마우스 오른쪽 단추로 클릭하고 이중 축을 선택합니다.
    
    ![상황에 맞는 메뉴가 확장되어 이중 축 옵션이 선택된 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combo_chart3.png)
    
    뷰가 업데이트됩니다. 라인을 구분할 수 있도록 측정값 이름이 마크 카드의 색상에 추가됩니다.
    
    ![월별 수익과 매출을 표시하는 라인 차트 비주얼리제이션이며,. 수익은 파란색으로 표시되고 매출은 주황색으로 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combo_chart2.png)
    
    **참고**: 일부 마크가 다른 마크 뒤에 숨겨질 수 있습니다. 마크를 앞이나 뒤로 이동하려면 비주얼리제이션에서 축 중 하나를 마우스 오른쪽 단추로 클릭하고 맨 뒤로 마크 이동 또는 맨 앞으로 마크 이동을 선택합니다.
8. SUM(Profit) 마크 카드에서 마크 유형 드롭다운 목록을 클릭한 다음 막대를 선택합니다.
    
    ![수익 합계 마크가 선택된 마크 카드와 막대 차트 옵션이 선택된 상태로 드롭다운 메뉴가 확장된 모습입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combo_chart4.png)
9. 비주얼리제이션에서 Profit 축을 마우스 오른쪽 단추로 클릭하고 축 동기화를 선택합니다.
    
    ![상황에 맞는 메뉴가 확장되어 축 동기화 옵션이 선택된 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combo_chart5.png)
    
    뷰가 다음과 같이 업데이트됩니다.
    
    ![월별 수익과 매출을 표시하는 비주얼리제이션이며, 수익은 파란색 막대로 표시되고 매출은 주황색 라인으로 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combo_chart6.png)