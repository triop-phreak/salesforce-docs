---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d56cbbf91668ce62c1d50811980eb35c08f05466e78bad3b37bc876ec5d3ad57
title: 인구 피라미드 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6239bcc61c32be4caf1b06d28561e7bb20ab498b688d1302f5e2b8f4754cd2c9
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 인구 피라미드 만들기

연령 구성 다이어그램이라고도 하는 인구 피라미드는 인구를 구성하는 다양한 연령 그룹의 분포를 보여 줍니다.

이 유형의 비주얼리제이션에는 주로 연령별 여성 및 남성 인구 분포도가 사용됩니다. Tableau를 사용하여 인구 피라미드를 만들려면 먼저 인구(측정값)를 여성과 남성의 두 그룹으로 나눈 다음 인구 피라미드에 표시할 연령 구간에 대한 "구간차원"을 만듭니다.

예를 들어 인구, 성별 및 연령 데이터가 포함된 United States Census Bureau의 테이블을 사용하여 작업한다고 가정하겠습니다.

구간차원을 만들고 측정값을 두 그룹으로 나누려면

1. Tableau Public에서 다음 통합 문서를 다운로드하고 엽니다.
    1. [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1)로 이동합니다.
    2. 오른쪽 위에서 통합 문서 다운로드를 클릭하고 통합 문서를 엽니다.
2. 워크시트 > 지우기 > 시트를 선택합니다.
3. 데이터 패널에서 **Age** 필드를 마우스 오른쪽 단추로 클릭하고 만들기 > 구간차원을 선택합니다.
4. 구간차원 만들기 대화 상자에서 나누려는 연령 그룹을 기준으로 구간차원 크기를 입력한 후 확인을 클릭합니다.
    
    이 예에서 구간차원 크기는 10입니다. 즉, 연령 구간이 10년 증분으로 정의되었습니다.
    
    ![새로운 필드 이름을 추가하고 구간차원 크기를 지정하기 위한 구간차원 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pop_pyra_bin.png)
5. 방금 만든 구간차원을 행 선반으로 끌어옵니다.
    
    ![0~80세까지의 연령 구간차원이 있는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pop_pyra_initial.png)
6. 분석 > 계산된 필드 만들기를 선택한 후 다음을 수행합니다.
    
    - 계산의 이름을 입력합니다. 이 예에서는 **Male Population**을 입력합니다.
    - 다음과 유사한 수식을 입력하여 인구에서 남성 부분을 분리합니다.
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        이 예에서 인구 통계 데이터에는 남성에 대한 성별 값이 "1"로 정의되어 있습니다. 필드 "ESTBASE2010"에는 예상 인구 값이 포함됩니다.
7. 5단계와 비슷하게, 분석 > 계산된 필드 만들기를 선택한 후 다음을 수행합니다.
    
    - 계산의 이름을 입력합니다. 이 예에서는 **Female Population**을 입력합니다.
    - 다음과 유사한 수식을 입력하여 인구에서 여성 부분을 분리합니다.
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        이 예에서 인구 통계 데이터에는 여성에 대한 성별 값이 "2"로 정의되어 있습니다. 필드 "ESTBASE2010"에는 예상 인구 값이 포함됩니다.
8. 방금 만든 계산된 필드를 열 선반으로 끌고 **Gender** 필드를 색상 선반으로 끌어옵니다.
    
    **참고:** 색상 할당을 변경하려면 색상 선반을 클릭한 다음 색상 편집을 클릭합니다.
9. Male Population의 축을 마우스 오른쪽 단추로 클릭하고 축 편집을 선택한 다음 반전에 대한 확인란을 선택하여 축에 표시되는 값의 순서를 반전하고 확인을 클릭합니다.
    
    ![범위, 눈금, 제목에 대한 옵션이 있는 축을 편집하기 위한 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pop_pyra_axis.png)

구간차원의 정렬 순서를 변경한 후 인구 피라미드의 모양은 다음과 같습니다.

![연령대별 남성과 여성 인구를 비교한 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pop_pyra_final.png)