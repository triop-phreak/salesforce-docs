---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1c037d4d38884f42dfdb57cf4822069bd0510ccdcddab0f611e1a9380ca23d9
title: "6단계: 심층 정보를 표시하는 대시보드 작성"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c0e5cd63e86333d82d9d8812196ca0fe22f366d1e349125f62661e432ed7eb9
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 6단계: 심층 정보를 표시하는 대시보드 작성

상관이 알아야 할 중요한 정보가 포함된 4개의 워크시트가 만들어졌습니다.이제 Tennessee(테네시주), North Carolina(노스캐롤라이나주), Florida(플로리다주)의 마이너스 수익을 보여주고 수익이 낮은 이유를 설명할 수 있는 방법이 필요합니다.

이를 위해 대시보드를 사용하면 여러 워크시트를 한 번에 표시하고 원할 경우 서로 상호 작용하도록 만들 수 있습니다.

관련 리소스와 동영상은 [Tableau Desktop에서 대시보드 작성(영문)](https://www.tableau.com/ko-kr/node/106947?playlist=509089)을 참조하십시오.

## 대시보드 설정

특정 장소에서 특정 품목의 판매가 저조하다는 것을 강조하고 싶을 경우 수익에 대한.막대 그래프 뷰와 맵 뷰를 사용할 수 있습니다.

1. **새 대시보드** 단추를 클릭합니다.
    
    ![새 대시보드 아이콘](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_Build1.png)
2. 왼쪽의 **대시보드** 패널에 만든 시트가 표시됩니다.**Sales in the South(남부 매출)**를 빈 대시보드로 끌어다 놓습니다.
3. **Profit Map**을 대시보드로 끌어 Sales in the South 뷰 위에 놓습니다.

대시보드가 다음과 같이 업데이트됩니다.

![Profit Map(수익 맵)과 Sales in the South(남부 매출) 시트가 있는 대시보드](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_Build2.png)

이제 두 개의 뷰를 한 번에 볼 수 있습니다!

하지만 문제는 막대 차트가 가려져서 상관에게 데이터의 의미를 전달하는 데 도움이 되지 않는다는 것입니다.

## 대시보드 정렬

Sales in the South(남부 매출) 막대 차트에서 **Sub-Category(하위 범주)**의 각 항목에 대한 세부 정보가 잘 보이지 않습니다.

이 문제를 해결하면 필요한 정보를 전달할 공간을 더 많이 확보할 수 있습니다.

1. Sales in the South에서 **Category** 열 머리글의 값을 마우스 오른쪽 단추로 클릭하고 **머리글 표시**의 선택을 취소합니다.
    
    ![머리글 표시가 선택된 메뉴](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_Build3.png)
2. Sales in the South에서 Order Date / Sub-Category 머리글을 마우스 오른쪽 단추로 클릭하고 '열에 대한 필드 레이블 숨기기'를 선택합니다.
    
    ![열 필드 레이블에 대한 메뉴](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_build4.png)
    
    이제 데이터 분석을 유지하면서 대시보드에서 불필요한 정보를 숨겼습니다.추가 공간을 사용하면 대시보드에서 데이터를 쉽게 볼 수 있지만 좀 더 새로운 방식을 시도해보겠습니다.
3. **Profit Map** 제목을 마우스 오른쪽 단추로 클릭하고 **제목 숨기기**를 선택합니다.
    
    Profit Map 제목이 대시보드에서 숨겨지고 더 많은 공간이 확보됩니다.
4. **Sales in the South** 뷰 제목에도 이 단계를 반복합니다.
5. 시트를 가져올 때마다 필터도 함께 왔습니다.따라서 중복 필터가 표시됩니다.뷰의 오른쪽에서 첫 번째 **Sub-Category** 필터 카드를 선택하고 카드 맨 위의 **제거** 아이콘 ![대시보드에서 제거 아이콘](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_build5.png)을 클릭합니다.
6. 두 번째 **Sub-Category** 필터 카드와 **Year of Order Date** 필터 카드 중 하나에 대해 이 단계를 반복합니다.
7. **Profit 색상 범례**를 클릭하고 오른쪽에서 Sales in the South 아래로 끌어옵니다.
8. 마지막으로, 남은 **Order Date 연도** 필터를 선택하고 드롭다운 화살표를 클릭한 다음 **부동**을 선택합니다.필터를 맵 뷰의 흰색 공간으로 이동합니다.이 예에서는 대서양의 동부 해안 외곽에 배치합니다.

Order Date 연도 필터에서 다른 연도를 선택해 보십시오.데이터가 바로 필터링되고 연도별로 다른 해당 주의 실적이 표시됩니다.지금도 좋지만 더 쉽게 비교할 수 있도록 만들 수 있습니다.

10. **Order Date 연도** 필터의 맨 위에 있는 드롭다운 화살표를 클릭하고 **단일 값(슬라이더)**을 선택합니다.

뷰가 다음과 같이 업데이트됩니다.

![열 머리글 및 필터 수가 더 적으면서 Profit Map(수익 맵)과 Sales in the South(남부 매출) 시트가 있는 대시보드](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_build6.png)

자세히 알아보기: 대시보드의 부동형 개체와 바둑판식 개체 구분

대시보드의 개체를 **바둑판식** 또는 **부동형**으로 설정할 수 있습니다.

바둑판식 항목은 항목을 배치하는 영역에 맞게 자동으로 크기가 조정됩니다. 부동형 항목은 대시보드의 다른 개체에서 자유롭게 이동하고 크기를 조정할 수 있습니다.원하는 경우 부동형 항목과 바둑판식 항목을 동일한 대시보드에 배치할 수 있습니다.

학습 라이브러리(최상위 메뉴)에서 **대시보드 정렬에 대한 자세한 내용**을 확인하십시오.

이제 대시보드가 모양이 보기 좋습니다!이제 연도별 수익과 매출을 쉽게 비교할 수 있습니다.그러나 Tableau를 사용하고 있는데 아직은 프레젠테이션에서 보는 사진과 크게 다르지 않습니다!대시보드를 더욱 흥미롭게 만들어 보겠습니다.

작업 확인!"대시보드 정렬" 작동 방식 보기

_이미지를 클릭하면 재생됩니다._  

**참고**: 이 이미지의 세부 정보는 화면에 표시된 내용과 정확히 일치하지 않을 수 있습니다.

## 상호 작용 추가

특정 주에서 수익성이 높은 하위 범주를 볼 수 있다면 좋을 것 같지 않습니까?

1. 대시보드에서 **Profit Map**을 선택하고 오른쪽 위의 **필터로 사용** 아이콘 ![필터로 사용 아이콘](/tableau/current/ko-kr/guides/get-started-tutorial/ko-kr/Img/gs_build7.png)을 클릭합니다.
2. 맵에서 남부 지역 내에 있는 주를 선택합니다.
    
    Sales in the South 막대 차트가 자동으로 업데이트되어 선택한 주의 하위 범주 매출만 표시합니다.어떤 하위 범주가 수익성이 높은지 빠르게 확인할 수 있습니다.
3. 선택 내용을 지우려면 색상별 남부 주가 아닌 맵 영역을 클릭합니다.

Viewer(뷰어)가 주문 날짜를 기준으로 변경 사항을 확인할 수 있게 만들 수도 있습니다.

5. **Order Date 연도** 필터를 선택하고 드롭다운 화살표를 클릭한 다음 **워크시트에 적용** > **이 데이터 원본을 사용하는 모든 항목**을 선택합니다.

새로운 대화형 대시보드에서 연도별 주 실적을 탐색하십시오!

작업 확인!"상호 작용 추가" 작동 방식 보기

여기서는 노스캐롤라이나에서 판매된 항목만 표시하도록 Sales in the South를 필터링한 다음 연도별 수익을 탐색합니다.

_이미지를 클릭하면 재생됩니다._  

**참고**: 이 이미지의 세부 정보는 화면에 표시된 내용과 정확히 일치하지 않을 수 있습니다.

## 이름을 바꾼 후 계속

상관은 여러분이 보여 준 대시보드를 보고 흡족해 합니다.상관이 대시보드의 이름을 "Regional Sales and Profit"으로 바꾸자, 여러분도 **대시보드 1** 탭을 두 번 클릭하고 **Regional Sales and Profit**을 입력하여 이름을 동일하게 바꿉니다.

상관은 조사를 통해 2025년에 노스캐롤라이나주 시장에 Machines 품목을 출시하기로 한 결정이 _잘못된 생각_이었다는 것을 알게 됩니다.

이 대시보드를 탐색하여 유용한 정보를 얻은 여러분의 상관은 더 큰 규모의 팀을 대상으로 확실한 사업 계획을 프레젠테이션해 줄 것을 요청합니다.상관은 조사 결과가 포함된 프레젠테이션을 만들도록 요청합니다.

Tableau의 스토리를 알고 있는 여러분에게는 다행입니다.

[7단계: 프레젠테이션 스토리 작성](https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-story.htm)을 계속 진행합니다.