---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aeb9503eb8fa34f56e5468398025f8c001b50101a050c53068d3cd8c798a80fb
title: 요약 데이터 혼합
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/multipleconnections_summarydata.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/multipleconnections_summarydata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d3f25d4a023a42331aec11efcf8aa13a3f364251083125b2bf0db7823ecb11f
description: Use data blending to combine primary data with summary data from a large source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 요약 데이터 혼합

데이터 혼합은 데이터를 결합하는 한 가지 방법입니다. 데이터 혼합은 주 데이터 원본의 데이터를 보조 데이터 원본의 데이터로 보완하는 방식으로 작동합니다.

작업하는 데이터 원본 중 하나가 큰 경우 주 데이터 원본의 데이터를 보조 데이터 원본(큰 데이터 원본)의 요약 데이터와 혼합하는 데이터 혼합 기능을 사용하여 쿼리 시간을 줄일 수 있습니다.

예를 들어 Population과 Superstore라는 두 개의예를 들어 Store - North와 Store - South라는 두 개의 데이터 원본이 있다고 가정합니다. Store - North는 주 데이터 원본이고 Store - South는 대규모 보조 데이터 원본입니다. Store - South 같은 대규모 데이터 원본으로 작업할 때 쿼리 시간을 줄이려면 데이터 혼합을 사용하여 대규모 보조 데이터 원본(Store - South)의 요약 데이터와 크기가 작고 속도가 빠른 주 데이터 원본(Store - North)의 데이터를 혼합할 수 있습니다.

요약 데이터를 기반으로 혼합하려면 다음을 수행합니다.

1. 데이터 원본 간의 관계를 만듭니다.
2. 보조 데이터 원본의 요약 데이터를 주 데이터 원본으로 가져옵니다.
3. 주 데이터 원본의 데이터와 보조 데이터 원본의 요약 데이터를 비교합니다.

## 1단계: 주 데이터 원본과 보조 데이터 원본 간의 관계 만들기

1. Tableau Public에서 다음 통합 문서를 다운로드하여 엽니다.
    
    1. [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BlendonSummaryData/Sheet1)로 이동합니다.
    2. 오른쪽 위에서 통합 문서 다운로드를 클릭합니다.
    
    통합 문서에서 Order Date 차원이 이미 열 선반에 위치하므로 해당 필드가 뷰의 첫 번째 필드가 되고 _Store - North_가 시트의 주 데이터 원본으로 설정됩니다. 통합 문서와 함수에 _Store - South_ 데이터 원본도 대규모 보조 데이터 원본으로 포함됩니다.
2. 데이터 > 관계 편집을 선택합니다.
3. 관계 대화 상자에서 사용자 지정을 선택한 다음 추가를 클릭합니다.
4. 필드 매핑 추가/편집 대화 상자의 양쪽 목록에서 Order Date 옆에 있는 화살표를 클릭하고 **Year(Order Data)**를 선택한 다음 확인을 클릭합니다.
5. 관계 대화 상자에서 추가를 다시 클릭합니다.
6. 필드 매핑 추가/편집 대화 상자의 양쪽 목록에서 **Prod Type 1**을 클릭한 다음 확인을 클릭합니다.
    
    ![사용자 지정이 선택된 관계 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_summary_relationship.png)

## 2단계: 보조 데이터 원본의 요약 데이터를 주 데이터 원본으로 가져오기

1. 데이터 패널에서 Store - North 데이터 원본을 선택합니다.
2. 분석 > 계산된 필드 만들기를 선택합니다.
3. 계산 대화 상자에서 다음 작업을 수행합니다.
    
    1. 이름 텍스트 상자에 **Sales for Store - South**를 입력합니다.
    2. 수식 텍스트 상자에 ZN 함수, SUM 함수 및 Store - South 데이터 원본의 Sales Totals 필드를 입력합니다.
        
        수식은 다음과 같이 표시됩니다. `ZN(SUM([Store - South].[Sales Total]))`
        
        이 수식은 대규모 보조 데이터 원본에서 판매 데이터만 가져옵니다.
        
        ![매장의 총 매출을 계산하는 수식입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_summary_secondarycalc.png)
4. 분석 > 계산된 필드 만들기를 선택합니다.
5. 계산 대화 상자에서 다음 작업을 수행합니다.
    
    1. 이름 텍스트 상자에 **Total Sales (North and South)**를 입력합니다.
    2. 수식 텍스트 상자에 다음을 입력합니다.
        
        `IF ISNULL([Sales for Store - South]) THEN 0 ELSE [Sales for Store - South]END`
        
        `+`
        
        `IF ISNULL (SUM([Sales Total])) THEN 0 ELSE SUM([Sales Total]) END`
        
        이 수식은 대규모 보조 데이터 원본의 판매 데이터를 주 데이터 원본의 판매 데이터에 추가해 Store - South 및 Store - North의 결합된 매출을 얻습니다.
        
        ![총 매출을 계산하는 수식에 대한 코드를 표시하는 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_summary_combinedcalc.png)

## 3단계:주 데이터 원본의 데이터와 보조 데이터 원본의 요약 데이터 비교

1. 데이터 패널에서 **Order Date**를 열 선반으로 끌어오고 **Prod 1**을 행 선반으로 끌어옵니다.
2. **Measure Names**를 행 선반으로 끌어온 다음 필터 선반으로 끌어옵니다.
3. 필터 대화 상자에서 없음을 클릭한 다음 **Sales Total**, **Sales for Store - South**, **Total Sales (North and South)** 확인란을 선택합니다.
    
    ![총 매출, 남부 매장 매출, 총 매출(북부 및 남부) 값이 선택되어 하이라이트된 필터 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_summary_filter.png)
4. 데이터 패널에서 **측정값**을 텍스트로 끌어옵니다.

최종 결과는 주문 연도와 제품 범주에 대해 주 데이터 원본과 보조 데이터 원본 데이터를 요약하는 뷰입니다.

![제품 유형 및 연도별 매출을 표시하는 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_summary_final.png)

**참고:** Store - North와 Store - South의 예제 판매 데이터가 동일하기 때문에 **Sales Total** 필드와 **Sales for Store - South** 필드의 결과가 동일합니다.