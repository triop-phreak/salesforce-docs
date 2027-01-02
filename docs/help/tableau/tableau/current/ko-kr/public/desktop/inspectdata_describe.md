---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fac64cb34f1ff0f2d02ddd29e125fc3c4fcbc6186ce54c9d1663ce1ce551fa6
title: 통합 문서의 필드 및 시트 관련 세부 정보 얻기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09efd2fe382fc21dad653839f5921f52c8776459a7a4ebf175f6d5bf479599c4
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서의 필드 및 시트 관련 세부 정보 얻기

비주얼리제이션에서 사용되고 있는 요소에 대한 세부 정보를 보려면 **워크시트** 메뉴를 선택하고 **시트 설명**을 클릭합니다.

필드에 대한 세부 정보(예: 데이터 역할, 데이터 유형, 도메인, 집계, 계산 수식)를 보려면 **데이터** 패널에서 필드의 상황에 맞는 메뉴에서 **설명**을 클릭합니다. 이제 요약 텍스트를 복사하여 다른 사람과 이러한 세부 정보를 공유할 수 있습니다.

**참고**: 관련 정보는 Tableau Visionary인 Ryan Sleeper(PlayfairData)와 Bridget Cogley(TableauFit)가 작성한 블로그 게시물 [Tableau에서 설명 기능을 유용하게 사용할 수 있는 3가지 방법(영문)](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) 및 [Tableau에서 다른 사람의 통합 문서를 처리할 때 유용한 10가지 팁 소개(영문)](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/)를 참조하십시오.

## 시트 세부 정보 표시

비주얼리제이션을 편집할 때 워크시트 > 시트 설명을 클릭하면 현재 워크시트의 통합 문서, 데이터 원본, 필드 및 레이아웃에 대한 설명을 볼 수 있습니다. 이 요약의 첫 번째 라인에는 캡션이 포함되고, 다른 중요한 요약 정보가 제공됩니다. 이제 이 정보를 복사하여 다른 응용 프로그램에 붙여 넣을 수 있습니다.

![워크시트 탭을 통해 워크시트를 설명합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/describesheet.gif)

**참고:** 추세선이 설정되어 있으면 시트 설명 대화 상자에 추세선 모델 정보가 포함됩니다. 자세한 내용은 [추세선 유의 평가](https://help.tableau.com/current/public/desktop/ko-kr/trendlines_add.htm#significance)를 참조하십시오. 예측이 설정되어 있으면 시트 설명 대화 상자에 예측된 데이터 정보가 포함됩니다. 자세한 내용은 [예측 설명](https://help.tableau.com/current/public/desktop/ko-kr/forecast_describe.htm)을 참조하십시오.

## 필드 세부 정보 표시

데이터 패널에서 필드의 상황에 맞는 메뉴의 설명을 클릭하면 현재 워크시트의 통합 문서, 데이터 원본, 필드 및 레이아웃에 대한 설명을 볼 수 있습니다. 이 요약의 첫 번째 라인에는 캡션이 포함되고, 다른 중요한 요약 정보가 제공됩니다. 이제 이 정보를 복사하여 다른 응용 프로그램에 붙여 넣을 수 있습니다.

![데이터 패널의 필드를 설명합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/describefield.gif)

## 데이터 패널에서 필드 찾기

뷰의 필드에서 데이터 패널에 있는 것과 동일한 필드를 쉽게 찾을 수 있습니다. 이 기능은 긴 필드 목록에서 특정 필드를 작업해야 하거나 필드의 이름이 비슷한 경우에 유용합니다.

데이터 패널에서 필드를 찾으려면:

1. 뷰에서 알약 모양 필드를 마우스 오른쪽 단추로 클릭하여 드롭다운 메뉴 열기
2. **데이터 패널에서 찾기** 선택

필드는 클릭할 때와 마찬가지로 데이터 패널에서 하이라이트됩니다.

![Genre(장르) 필드의 드롭다운 메뉴와 데이터 패널에서 하이라이트된 동일 필드](/tableau/current/ko-kr/public/desktop/ko-kr/Img/inspectdata_find-in-data-pane.png)