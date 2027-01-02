---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ace2e4541eaa2b96f4d4ecf18508082ad14e646996a8f4373bad2e4a4b9f0e4
title: 여러 워크시트에 필터 적용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/filtering_global.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/filtering_global.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b1db83c29f7f0ed5ced41089f0cf2aa16393754dab0c7765ff61628c65983a4
description: Apply filters to multiple worksheets that use the same or related data sources.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 여러 워크시트에 필터 적용

워크시트에 필터를 추가할 경우 기본적으로 현재 워크시트에 필터가 적용됩니다. 하지만 통합 문서의 다른 워크시트에도 필터를 적용해야 할 경우가 있습니다.

특정 워크시트를 선택하여 필터를 적용하거나 동일한 데이터 원본이나 관련 데이터 원본을 사용하는 모든 워크시트에 필터를 전역적으로 적용할 수 있습니다. 예를 들어 특정 지역이나 관심 제품만 포함하는 필터가 있을 수 있습니다. 새 워크시트를 만들 때마다 이 필터를 추가하는 대신 필터를 한 번 만든 후 여러 워크시트에 필터를 적용할 수 있습니다.

전역 필터에 대한 예제는 [Ryan Sleeper](https://www.ryansleeper.com/tableau-tips/) 웹 사이트의 [전역 필터 탭(영문)](https://www.ryansleeper.com/dashboard-element-4-the-global-filters-tab/) 및 [Interworks 블로그](https://interworks.com/blog/)의 [대시보드 설계: 상호 작용 추가(영문)](https://interworks.com/blog/rcurtis/2017/05/22/tableau-deep-dive-dashboard-design-adding-interactivity/)를 참조하십시오.

## 관련 주 데이터 원본을 사용하는 모든 워크시트에 필터 적용

이 옵션은 관련 데이터 원본을 주 데이터 원본으로 사용하는 모든 워크시트에 필터를 적용합니다.

**참고:** 웹 작성에서 관련 주 데이터 원본을 사용하는 워크시트에 필터를 적용하려면 Tableau Desktop에서 데이터 원본 간의 관계를 설정한 다음 웹에 게시해야 합니다.  
  
자세한 내용은 [여러 데이터 원본에 걸쳐 데이터 필터링](https://help.tableau.com/current/public/desktop/ko-kr/filter_across_datasources.htm)을 참조하십시오.

관련 주 데이터 원본을 사용하는 모든 워크시트에 필터를 적용하려면 다음을 수행합니다.

- 필터 선반에서 필드를 마우스 오른쪽 단추로 클릭한 다음 워크시트에 적용 > 관련 데이터 원본을 사용하는 모든 항목을 선택합니다.

이 옵션을 사용하는 필터는 통합 문서 전체에 적용됩니다.

모든 관련 데이터 원본에 적용되는 필터는 아이콘으로 표시됩니다. 이제 관련 데이터 원본을 사용하는 모든 기존 워크시트와 새 워크시트에 대해 필터가 자동으로 만들어집니다.

필터 변경 내용이 모든 워크시트에 영향을 줍니다.

## 현재 주 데이터 원본을 사용하는 모든 워크시트에 필터 적용

이 옵션은 현재 워크시트의 주 데이터 원본을 주 데이터 원본으로 사용하는 모든 워크시트에 필터를 적용합니다.

현재 주 데이터 원본을 사용하는 모든 워크시트에 필터를 적용하려면 다음을 수행합니다.

- 필터 선반에서 필드를 마우스 오른쪽 단추로 클릭한 다음 워크시트에 적용 > 이 데이터 원본을 사용하는 모든 항목을 선택합니다.

이 옵션을 사용하는 필터는 통합 문서 전체에 적용됩니다.

모든 워크시트에 적용되는 필터는 데이터 원본 아이콘 ![데이터 원본 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/shared_filters2.png)으로 표시됩니다. 필드를 뷰로 끌어 놓은 이후에 만드는 모든 새 워크시트에 대해 필터가 자동으로 만들어집니다.

필터 변경 내용이 모든 워크시트에 영향을 줍니다.

**참고:** 한 뷰에서 여러 데이터 원본을 통합하는 경우 이 데이터 원본을 사용하는 모든 항목은 현재 시트의 동일한 주 데이터 원본을 사용하는 모든 시트에 필터를 추가합니다. 필터가 적용되는 시트는 필터 필드의 데이터 원본에 따라 결정되지 않습니다.

## 선택적인 워크시트에 필터 적용

이 옵션을 선택하면 동일한 데이터 원본 또는 관련 데이터 원본을 사용하는 워크시트 목록에서 선택할 수 있는 대화 상자가 열립니다.

선택적인 워크시트에 필터를 적용하려면 다음을 수행합니다.

- 필터 선반에서 필드를 마우스 오른쪽 단추로 클릭한 다음 워크시트에 적용 > 선택한 워크시트를 선택합니다.
- 워크시트에 필터 적용 대화 상자에서 필터를 적용하려는 워크시트를 선택합니다. 시트의 동일한 필드에 필터가 이미 포함되어 있는 경우 이 대화 상자에 필터에 대한 세부 정보가 제공됩니다.
    
    시트를 선택하면 현재 필터가 기존 필터 선택을 재정의합니다.
    
    ![워크시트에 필터를 적용하는 프로세스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/shared_filters4.png)

선택한 워크시트에 적용되는 필터는 워크시트 아이콘 ![공유 필터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/shared_filters3.png)으로 표시됩니다. 필터 변경 내용이 모든 선택한 워크시트에 영향을 줍니다.

## 현재 워크시트에만 필터 적용

이 옵션은 현재 워크시트에만 적용됩니다. 이 옵션은 새 필터를 만들 때 기본적으로 선택됩니다. 현재 워크시트에 로컬인 필터는 추가 아이콘 없이 표시됩니다.

현재 워크시트에만 필터를 적용하려면 다음을 수행합니다.

- 필터 선반에서 필드를 마우스 오른쪽 단추로 클릭한 다음 워크시트에 적용 > 이 워크시트만을 선택합니다.

모든 워크시트 또는 선택한 워크시트에 필터를 적용한 후 현재 워크시트에만 필터를 적용하도록 설정을 변경할 경우 필터는 모든 다른 시트에서 제거되지 않습니다. 대신 필터의 연결이 끊어지고 모든 필터가 해당 워크시트에 로컬로 설정됩니다. 각 워크시트로 이동하여 필터를 제거하거나 선택을 수정할 수 있습니다.

## 대시보드의 모든 워크시트 필터링

이 옵션은 동일한 데이터 원본이나 관련 데이터 원본을 주 데이터 원본으로 사용하는 대시보드의 모든 워크시트에 필터를 적용합니다.

대시보드의 모든 워크시트를 필터링하려면:

- 대시보드에서 필터 카드의 드롭다운 메뉴를 클릭하고 워크시트에 적용 > 선택한 워크시트를 선택합니다.
- 워크시트에 필터 적용 대화 상자에서 대시보드의 모든 항목을 클릭한 다음 확인을 클릭합니다.

**참고:** 이전 버전의 Tableau Desktop Public에서는 이 데이터 원본을 사용하는 모든 항목 옵션을 전역으로 만들기라고 하고 이 워크시트만 옵션을 로컬로 만들기라고 합니다.