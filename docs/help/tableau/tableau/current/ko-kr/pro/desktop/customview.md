---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da3c2962cf5497887e475085ef41c6cc66de82e2833c318c0075cc54b8c011d4
title: 사용자 지정 뷰 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/customview.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52e52ece19ace373ea45f88448d4fd57e5bd1b878ca6a4ac2a16090fa3ecccd8
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 뷰 사용

사용자 지정 뷰를 사용하면 필터 선택, 정렬 등 게시된 비주얼리제이션에서 상호 작용한 특정 상태를 바로 표시할 수 있습니다. 사용자 지정 뷰는 기초 콘텐츠에 영향을 주지 않습니다. 비주얼리제이션을 볼 때마다 동일한 필터를 조정하거나 동일한 데이터를 확대해야 하는 경우 사용자 지정 뷰를 사용하는 것이 좋습니다.

사용자 지정 뷰는 기본 게시된 콘텐츠 자체를 변경하는 웹 편집과는 다릅니다. [웹에서 Tableau 뷰 편집](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_build_view.htm)을 참조하십시오.

사용자 지정 뷰가 필터 설정으로만 이루어진 경우 공유된 URL에서 필터 내장 매개 변수를 사용하는 것이 좋습니다. [The Data School](https://www.thedataschool.co.uk/)에서 [URL을 편집하여 게시된 대시보드 필터링(영문)](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url)을 참조하십시오.

## 사용자 지정 뷰에 대한 참고 사항

- 사용자 지정 뷰는 뷰의 기반이 되는 콘텐츠를 수정하지 않습니다.
- 원본 콘텐츠를 삭제하면 해당 사용자 지정 뷰가 삭제됩니다.
- 원본 콘텐츠가 업데이트되거나 다시 게시되면 사용자 지정 뷰도 업데이트됩니다.
    
    > [!TIP]
    > 
    > **팁**: 원본 콘텐츠를 일부 변경하면 사용자 지정 뷰가 손상될 수 있습니다. 사용자 지정 뷰가 있는 콘텐츠를 수정하는 모범 사례는 [사용자 지정 뷰가 있는 콘텐츠 유지 관리](https://help.tableau.com/current/pro/desktop/ko-kr/customview_update.htm)를 참조하십시오.
- 사용자가 사이트에서 제거되면 사용자가 소유한 모든 공유된 사용자 지정 뷰도 손실됩니다.
- 사용자 지정 뷰를 기반으로 하는 구독 및 데이터 기반 알림은 원본 콘텐츠를 기반으로 하는 구독이나 알림보다 더 쉽게 손실될 수 있습니다.

**참고**: Tableau는 2022.3 릴리스부터 사용자 지정 뷰 URL에서 사용자 이름을 ID로 바꿨습니다. 책갈피가 지정된 URL은 계속 작동하지만 새 URL 스키마로 리디렉션됩니다. 이러한 변경은 회사 및 사용자 데이터 보호를 강화하기 위한 것입니다.

## 사용자 지정 뷰 만들기

먼저, 개별 뷰로 이동합니다. 마크 선택, 데이터 필터링 또는 정렬 변경과 같이 사용자 지정 뷰에 지정하려는 모든 변경 사항을 적용합니다.

1. 변경한 내용을 사용자 지정 뷰로 저장할 준비가 되면 툴바에서 사용자 지정 뷰 저장을 선택합니다.
    
    **참고**: 사용자 지정 뷰 저장 단추는 현재 뷰가 변경된 후 툴바에 나타납니다.
2. 사용자 지정 뷰 저장 대화 상자에서 사용자 지정 뷰의 이름을 입력합니다.
3. (선택사항) 내 기본값으로 설정을 선택합니다.
4. (선택사항) 다른 사용자가 볼 수 있도록 설정을 선택합니다. 이렇게 하면 원본 콘텐츠를 볼 수 있는 모든 사람이 사용자 지정 뷰를 사용할 수 있습니다. 단, 다음과 같이 이 옵션을 사용할 수 없는 몇 가지 경우가 있습니다.
    - 사용자가 Viewer(뷰어) 사이트 역할입니다.
    - 사이트의 [사용자 표시 유형 설정](https://help.tableau.com/current/server/ko-kr/user_visibility.htm#limit-user-visibility)이 제한됨으로 설정되어 있습니다.
    - 통합 문서에서 사용 권한 기능인 [사용자 지정 항목 공유](https://help.tableau.com/current/server/ko-kr/permissions_capabilities.htm#workbooks)가 거부되었습니다.
5. 변경 내용을 저장합니다.

## 사용자 지정 뷰 찾기

### 뷰에서 찾기

비주얼리제이션을 보고 있을 때 툴바에서 보기 아이콘을 선택하여 다른 사용자 지정 뷰로 변경할 수 있습니다. 툴바에 공간이 있으면 보고 있는 사용자 지정 뷰의 이름이 표시됩니다.

자신이 만든 모든 사용자 지정 뷰와 볼 수 있도록 다른 사용자가 만든 모든 사용자 지정 뷰가 목록에 나타납니다.

### 통합 문서에서 찾기

통합 문서 수준에서 콘텐츠를 볼 때 사용자 지정 뷰 탭을 사용하면 해당 통합 문서에 대해 사용 가능한 모든 사용자 지정 뷰를 볼 수 있습니다.

![이름, 동작, 원래 뷰 및 소유자 정보가 포함된 사용자 지정 뷰 테이블입니다. 목록에 있는 뷰 중 하나의 상황에 맞는 메뉴가 확장되어 소유자를 변경하거나 삭제하는 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/customviews_tab.png)

## 기본 사용자 지정 뷰 설정

사용자 지정 뷰를 찾거나 만든 후에는 해당 비주얼리제이션을 열 때 표시되는 기본 뷰로 지정할 수 있습니다.

1. 툴바에서 보기 아이콘을 선택합니다.
2. 이 뷰를 기본 뷰로 설정 옵션을 선택합니다.
3. 대화 상자를 닫아 저장합니다.

다음번에 해당 비주얼리제이션을 열면 해당 사용자 지정 뷰가 표시됩니다.

## 사용자 지정 뷰 공유

기본적으로 사용자 지정 뷰는 비공개이며 이를 만든 사용자에게만 나타납니다.

**참고**: Viewer(뷰어) 사이트 역할이 있는 사용자는 사용자 지정 뷰를 다른 사람이 볼 수 있도록 설정할 수 없습니다. 하지만 URL을 복사하고 공유하여 사용자 지정 뷰를 공유할 수 있습니다.

Explorer 이상의 사이트 역할을 가진 사용자는 사용자 지정 뷰를 다른 사람이 볼 수 있도록 설정할 수 있습니다. 이 설정을 사용하면 원본 콘텐츠에 액세스할 수 있는 모든 사용자가 사용자 지정 뷰를 볼 수 있습니다.

기존 비공개 사용자 지정 뷰를 다른 사람이 볼 수 있도록 변경하려면 또는 볼 수 있는 뷰를 비공개로 설정하려면 다음을 수행합니다.

1. 툴바에서 보기 아이콘을 선택합니다.
2. 공유하려는 뷰의 눈 아이콘을 끄거나 켜서 원하는 상태로 전환합니다.
3. 대화 상자를 닫아 저장합니다.

빗금이 있는 눈 ![대각선이 그어진 눈 모양의 사용자 지정 뷰 숨기기 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/customviews_hide.png)은 뷰가 비공개임을 나타냅니다. 그냥 눈 ![눈 모양 기호인 사용자 지정 뷰 아이콘을 표시합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/customviews_show.png)은 뷰가 다른 사용자에게 표시된다는 것을 나타냅니다.

## 사용자 지정 뷰 삭제

사용자 지정 뷰를 삭제하려면 다음을 수행합니다.

1. 툴바에서 보기 아이콘을 선택합니다.
2. 삭제하려는 뷰의 휴지통 아이콘을 선택합니다.
3. 뷰 삭제를 다시 확인합니다.

### 삭제할 때 주의 필요

다른 사람에게 표시되는 사용자 지정 뷰의 소유자인 경우 뷰를 삭제하면 모든 사람에 대해 삭제된다는 점을 기억하십시오.

사용자 지정 뷰를 삭제하면 해당 사용자 지정 뷰를 기반으로 하는 모든 구독 또는 데이터 기반 알림도 삭제됩니다.

## 사용자 지정 뷰 관리

[사용자 표시 유형](https://help.tableau.com/current/server/ko-kr/user_visibility.htm)이 사이트에 대해 제한된 것으로 설정된 경우를 제외하고, 관리자는 사용자 지정 뷰의 소유권을 변경하고 다른 사용자가 만든 사용자 지정 뷰를 삭제할 수 있습니다.

일부 콘텐츠 또는 특정 사용자에 대해 사용자 지정 뷰를 관리할 수 있습니다.

1. 통합 문서 또는 사용자의 사용자 지정 뷰 탭으로 이동합니다.
2. 동작 메뉴를 사용하여 소유자를 변경하거나 사용자 지정 뷰를 삭제합니다.

![이름, 동작, 원래 뷰 및 소유자 정보가 포함된 사용자 지정 뷰 테이블입니다. 목록에 있는 뷰 중 하나의 상황에 맞는 메뉴가 확장되어 소유자를 변경하거나 삭제하는 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/customviews_tab.png)

> [!TIP]
> 
> **팁**: 사이트에서 제거하기 전에 사용자에게 속한 사용자 지정 뷰의 소유권을 변경하는 것이 가장 좋습니다. 사용자를 삭제하면 다른 사람이 사용 중일 수 있는 공개 뷰를 포함하여 사용자 지정 뷰도 삭제됩니다.

### 사용자 지정 뷰가 있는 콘텐츠를 안전하게 변경

사용자 지정 뷰(또는 뷰 작성의 토대가 되는 데이터 원본)가 있는 뷰를 수정하는 경우 특정 변경으로 인해 사용자 지정 뷰가 손상될 수 있습니다. 자세한 내용은 [사용자 지정 뷰가 있는 콘텐츠 유지 관리](https://help.tableau.com/current/pro/desktop/ko-kr/customview_update.htm)를 참조하십시오.

## 이 섹션의 다른 문서