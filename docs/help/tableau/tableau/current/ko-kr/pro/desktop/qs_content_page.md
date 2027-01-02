---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbd270f813d63b11a60048d1383a112794c6c4ccd520f099e9a99943004e705f
title: 웹 콘텐츠 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd581a8cdd8dc728431f351bd79ec32803cb0a61bb7c755b2e7096801e8bc0e1
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 콘텐츠 관리

이 항목에 설명된 옵션을 사용하여 항목 설명을 편집하거나 Tableau 사이트에서 항목을 이동하거나 이름을 바꾸는 등의 작업을 수행하십시오. 사용 가능한 옵션은 사이트 역할 및 사용 권한에 따라 결정됩니다.

**참고:** 사이트에서 Tableau Catalog를 사용하도록 설정한 경우 게시된 데이터 원본 페이지의 필드에 설명을 추가할 수 있습니다. 또한 외부 자산(데이터베이스 및 테이블)에 액세스할 수도 있습니다. 외부 자산에 대한 일부 옵션은 Tableau 콘텐츠(프로젝트, 통합 문서, 뷰, 데이터 원본, 데이터 역할 및 흐름)에 대한 옵션과 다릅니다.

Tableau Server 및 Tableau Cloud용 Data Management에서 Tableau Catalog를 사용할 수 있습니다. 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

## 옵션 액세스

각 항목 페이지의 상단에는 항목 이름과 소유자 또는 연락처가 표시됩니다. 일부 페이지에는 항목 설명 또는 항목이 마지막으로 수정한 날짜와 같은 추가 정보가 표시될 수 있습니다.

![콘텐츠 옵션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/mycontent_menus.png)

항목 이름 옆의 아이콘을 사용하여 다음을 수행할 수 있습니다.

- **A** - 항목을 [즐겨찾기](https://help.tableau.com/current/pro/desktop/ko-kr/favorites.htm)에 추가합니다.
- **B** - 항목 세부 정보를 봅니다.
- **C** - 항목에 대한 [작업을 수행](#ContentActions)합니다.

## 설명 추가 또는 편집

설명이 있으면 조직의 모든 사용자가 올바른 항목을 쉽게 찾을 수 있습니다. 항목을 소유하거나 적절한 사용 권한이 있는 경우 항목의 설명을 편집할 수 있습니다.

### 프로젝트, 통합 문서 및 데이터 원본 설명

1. 탐색 패널에서 탐색을 선택합니다.
2. 설명하려는 프로젝트, 통합 문서 또는 데이터 원본으로 이동합니다.
3. 세부 정보 아이콘 ![i 아이콘](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/i_icon.png)을 클릭합니다.
4. 정보 오른쪽에 있는 편집을 클릭합니다.
5. 정보 필드에 설명을 입력합니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 힌트 표시를 클릭합니다.
6. 저장을 클릭합니다.

![프로젝트 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/description_project.png)

2024년 6월 Tableau Cloud부터 Tableau Catalog와 Tableau의 AI가 모두 설정되어 있는 경우 생성형 AI로 통합 문서 및 데이터 원본 설명의 초안을 작성할 수 있습니다. 자세한 내용은 [AI를 사용하여 통합 문서, 데이터 원본 및 테이블 설명 초안 작성](#gen-ai-description)을 참조하십시오.

### 메트릭, 데이터 역할, 데이터에 질문 렌즈 및 모음에 대해 설명 입력

1. 탐색 패널에서 탐색을 선택합니다.
2. 설명하려는 콘텐츠로 이동합니다.
3. 메트릭 및 데이터 역할의 경우 설명 머리글을 마우스오버하고 나타나는 회색 배경을 클릭합니다. (레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.)
    
    ![메트릭 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/description_metric.png)
    
    렌즈 및 모음의 경우 설명 텍스트를 마우스오버하고 나타나는 회색 배경을 클릭합니다.
    
    ![모음 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/collections_description.png)
4. 설명을 입력한 다음 저장을 클릭합니다.

### 흐름 설명

1. 탐색 패널에서 탐색을 선택합니다.
2. 드롭다운 메뉴에서 모든 흐름을 선택합니다.
3. 이름 열에서 설명하려는 흐름을 선택합니다.
4. 개요 탭에서 설명 옆에 있는 편집 아이콘을 클릭합니다.
5. 설명을 입력합니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 힌트 표시를 클릭합니다.
6. 저장을 클릭합니다.

![흐름 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/description_flow.png)

### 데이터베이스 및 테이블 설명(Tableau Catalog가 사용되는 경우 사용 가능)

1. 탐색 패널에서 외부 자산을 선택합니다.
2. 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
3. 이름 열에서 설명하려는 자산을 선택합니다.
4. 동작(…) 드롭다운 메뉴에서 자산 이름 오른쪽에 있는 설명 편집을 선택합니다.
    
    ![설명 편집 대화 상자를 여는 방법](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/description_database.png)
5. 설명 편집 대화 상자에서 설명을 입력합니다. 굵게, 밑줄, 기울임꼴 등 텍스트에 서식을 지정하고 링크나 이미지를 포함합니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 가이드를 클릭합니다.
6. 저장을 클릭합니다. 해당 변경 내용이 적용될 때까지 시간이 걸릴 수 있습니다.

2024년 6월 Tableau Cloud부터 Tableau Catalog와 Tableau의 AI가 모두 설정되어 있는 경우 생성형 AI로 테이블 설명의 초안을 작성할 수 있습니다. 자세한 내용은 [AI를 사용하여 통합 문서, 데이터 원본 및 테이블 설명 초안 작성](#gen-ai-description)을 참조하십시오.

### 테이블 열 설명(Tableau Catalog가 사용되는 경우 사용 가능)

1. 탐색 패널에서 외부 자산을 선택합니다.
2. 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
3. 목록에서 설명하려는 열이 있는 자산의 이름을 선택합니다.
4. 테이블 페이지의 열에서 열 이름을 선택합니다.
5. 열 세부 정보 대화 상자에서 설명 오른쪽에 있는 편집 아이콘을 선택합니다.
    
    ![열 설명 대화 상자를 여는 방법](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cat_col_description.png)
6. 설명 필드에 설명을 입력합니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 가이드를 클릭합니다.
7. 저장을 클릭합니다.

설명을 추가한 후 해당 변경 내용이 적용될 때까지 시간 지연이 있을 수 있습니다. 설명을 적용한 후에는 테이블 페이지 계보 탭의 설명 열에서 해당 설명을 볼 수 있습니다.

### 게시된 데이터 원본의 필드 설명(Tableau Catalog가 사용되는 경우 사용 가능)

1. 탐색 패널에서 탐색을 선택합니다.
2. 드롭다운 메뉴에서 모든 데이터 원본을 선택합니다.
3. 데이터 원본 이름을 클릭하여 데이터 원본 페이지를 엽니다.
4. 계보 탭에서 설명하려는 필드를 선택합니다.
5. 필드 세부 정보 대화 상자에서 설명 오른쪽에 있는 편집 아이콘을 선택합니다.
6. 설명 필드에 설명을 입력합니다. 굵게, 밑줄, 기울임꼴 등 메시지의 텍스트에 서식을 지정할 수 있으며 링크나 이미지를 포함할 수 있습니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 가이드를 클릭합니다.
7. 저장을 클릭합니다.

![필드 설명을 입력하는 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_writable_descrip_col.png)

설명을 추가한 후 해당 변경 내용이 적용될 때까지 시간 지연이 있을 수 있습니다. 설명을 적용한 후에는 데이터 원본 페이지 계보 탭의 설명 열에서 해당 설명을 볼 수 있습니다. 비주얼리제이션을 만들 때 필드명을 마우스오버하면 데이터 탭에서 설명을 볼 수 있습니다.

### 필드 설명의 상속 방식(Tableau Catalog가 사용되는 경우 사용 가능)

로컬 설명이 없는 필드의 업스트림에 설명이 있는 경우 해당 필드는 가장 가까운 업스트림 설명을 상속합니다. 설명이 상속되는 위치에 대한 정보도 나타납니다.

Tableau Server 또는 Tableau Cloud의 웹 작성에서는 상속된 설명이 항상 나타납니다. Tableau Desktop에서 상속된 설명은 Tableau Server 또는 Tableau Cloud에 연결할 때만 나타납니다.

참고: Tableau Desktop 또는 웹 작성에서 가상 연결을 사용할 때는 상속된 설명이 나타나지 않습니다.

![Tableau Desktop 및 웹 작성의 설명 상속 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_descrip_inherit_webauthoring.png)

Tableau Server 및 Tableau Cloud에서 상속된 설명은 계보 페이지와 데이터 세부 정보 패널에도 나타납니다.

![계보 페이지의 설명 상속 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_descrip_inherit_lineage.png)

![데이터 세부 정보 패널의 설명 상속 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_descrip_inherit.png)

상속된 설명에는 다음과 같은 주의 사항이 있습니다. 상속된 설명은

- 계산된 필드에는 나타나지 않습니다.
- 데이터 원본 또는 통합 문서의 필드가 500개를 초과하는 경우 지원되지 않습니다.
- 데이터 원본 또는 통합 문서가 너무 커서 상속 쿼리가 시간 초과되는 경우 지원되지 않습니다.

### AI를 사용하여 통합 문서, 데이터 원본 및 테이블 설명 초안 작성

2024년 6월 Tableau Cloud부터 Tableau Catalog와 Tableau의 AI가 모두 설정되어 있는 경우 생성형 AI로 통합 문서, 데이터 원본 및 테이블 설명의 초안을 작성할 수 있습니다. 이 기능은 Tableau Cloud에서만 사용할 수 있습니다. Tableau의 AI 사용에 대한 자세한 내용은 Tableau Cloud 제품 도움말에서 [사이트에 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.

**참고:** 이 기능은 Einstein 트러스트 레이어를 기반으로 구축된 생성형 AI를 사용합니다. 데이터는 사용자 환경에 원활하게 통합되는 데이터 및 개인 정보 보호 제어를 통해 안전하게 유지됩니다. 자세한 내용은 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 참조하십시오.

**AI를 사용하여 통합 문서 또는 데이터 원본 설명 초안 작성**

1. 자산에 대한 동작(…) 메뉴를 선택한 다음 설명 편집...을 선택합니다.
2. 설명 편집 대화 상자에서 AI로 초안 작성 단추를 사용하여 필드명과 같은 메타데이터를 기반으로 제안을 생성합니다. AI로 초안 작성 단추를 두 번 이상 클릭하여 다른 제안도 봅니다.
3. 필요한 경우 초안을 조정합니다. 텍스트를 변경하거나 굵게, 밑줄, 기울임꼴로 서식을 지정할 수 있습니다. 링크나 이미지를 포함할 수도 있습니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 가이드를 선택합니다.
4. 저장을 선택합니다.

![Einstein으로 초안 작성 단추가 포함된 설명 편집 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/catalog-description-draft-with-genai.png)

**AI를 사용하여 테이블 설명 초안 작성**

1. 탐색 패널에서 외부 자산을 선택합니다.
2. 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.
3. 이름 열에서 설명하려는 테이블을 선택합니다.
4. 동작(…) 드롭다운 메뉴에서 테이블 이름 오른쪽에 있는 설명 편집을 선택합니다.
5. AI로 초안 작성 단추를 선택하여 테이블 및 열 이름과 같은 메타데이터를 기반으로 제안을 생성합니다. AI로 초안 작성 단추를 두 번 이상 클릭하여 다른 제안도 봅니다.
6. 필요한 경우 초안을 조정합니다. 굵게, 밑줄, 기울임꼴 등 텍스트에 서식을 지정하고 링크나 이미지를 포함합니다. 텍스트 서식 지정 팁을 보려면 텍스트 상자 아래에서 서식 지정 가이드를 클릭합니다.
7. 저장을 클릭합니다.

## 콘텐츠 액세스

소유한 콘텐츠를 보려면 페이지 위쪽에서 프로필 이미지 또는 이니셜을 클릭한 다음 내 콘텐츠를 클릭합니다.

![사용자 옵션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/useracct_menus_content.png)

콘텐츠 페이지에는 사용자 정보와 사용자가 소유한 콘텐츠가 표시됩니다. 이 페이지에서 알림, 구독 및 계정 설정에 액세스할 수도 있습니다. 자세히 알아보려면 [계정 설정 관리](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm)를 참조하십시오.

![콘텐츠 페이지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/mycontent_mypage.png)

뷰의 소유자인 경우 **이 뷰를 본 사용자**를 선택하면 해당 뷰를 본 사용자를 확인할 수 있습니다.

![동작 메뉴에서 이 뷰를 본 사용자가 선택되어 있는 그림](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/mycontent_actions_who.png)

## 작업 수행

확인란을 클릭하고 항목을 선택한 다음 작업 드롭다운 메뉴를 클릭하여 해당 항목에 사용할 수 있는 명령에 액세스합니다.

선택한 항목에서 동작을 수행하는 데 필요한 사용 권한이 없는 경우 동작이 사용되지 않도록 설정됩니다. 여러 항목을 선택하는 경우 선택한 항목 중 하나에서 작업을 수행할 수 있는 사용 권한이 없으면 해당 항목에서 작업을 수행하려고 할 때 오류가 발생합니다.

![동작 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/navigate_select_content.png)

**참고:** 항목 유형에 따라 수행할 수 있는 작업이 다릅니다. 둘 이상의 유형(예: 통합 문서와 데이터 원본)을 선택하는 경우 표시되는 작업은 두 유형에 공통된 작업으로 제한됩니다.

페이지 맨 위에서 ...을 클릭하여 현재 열려 있는 항목에 대한 작업 메뉴에 액세스합니다. 페이지에서 다른 항목의 확인란을 선택한 경우 이 작업 메뉴를 사용할 수 없게 됩니다. 대신 위에 표시된 작업 메뉴를 사용하여 선택된 항목을 수정합니다.

![현재 열려 있는 콘텐츠에 대한 동작에 액세스](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/mycontent_wkbk_actions.png)

그리드 뷰에서 축소판의 오른쪽 아래에 있는 작업 메뉴에 액세스합니다.

![축소판에서 동작에 액세스](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/actions_content_ellipse_thumb.png)

목록 뷰에서 항목 이름의 오른쪽에 있는 작업 메뉴에 액세스합니다.

![목록에서 동작에 액세스](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/actions_content_ellipse_list.png)

### 콘텐츠 삭제

콘텐츠를 삭제하려면 다음 조건 중 하나를 충족해야 합니다.

- Explorer(게시 가능) 또는 Creator의 사이트 역할이 있으며 콘텐츠에 대한 삭제 기능이 있어야 함
- 콘텐츠 소유자여야 함
- 항목이 프로젝트에 있고 개인 공간에 없는 경우: 콘텐츠가 있는 위치의 프로젝트 소유자 또는 프로젝트 리더여야 함

사용 권한 및 사이트 역할이 상호 작용하는 방식에 대한 자세한 내용은 [유효 사용 권한](https://help.tableau.com/current/server/ko-kr/permission_effective.htm)을 참조하십시오.

> [!TIP]
> 
> **팁:** 사이트에서 콘텐츠를 삭제할 때는 주의해야 합니다. 삭제는 뷰를 제외한 모든 유형의 콘텐츠에 대한 영구적인 동작입니다.

콘텐츠 삭제:

1. 탐색 패널에서 탐색을 선택합니다.
2. 삭제하려는 콘텐츠로 이동합니다.
3. 동작(…) 드롭다운 메뉴에서 삭제를 선택합니다.

모음, 추천, 외부 자산과 같은 사이트의 일부 영역에서는 항목에 대한 링크나 참조를 제공합니다. 이러한 링크나 참조는 항목 자체에 영향을 주지 않습니다. 원본 항목을 삭제할 염려 없이 모음에서 항목을 제거하거나 추천 항목을 숨길 수 있습니다.

#### 콘텐츠 삭제의 결과

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>콘텐츠 유형</th><th>결과</th></tr></thead><tbody><tr><td>통합 문서, 메트릭, 흐름 및 데이터 역할</td><td>콘텐츠가 영구적으로 삭제됩니다. 이 동작은 실행 취소할 수 없습니다.</td></tr><tr><td>뷰</td><td>뷰는 사이트에서 제거되지만 통합 문서를 편집하거나 다운로드하면 뷰에 계속 액세스할 수 있습니다. 게시하자마자 뷰가 숨겨지는 효과와 같습니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm#show-hide" class="xref">시트 표시 또는 숨기기</a>를 참조하십시오.</td></tr><tr><td>프로젝트</td><td><p>프로젝트와 프로젝트 내의 모든 Tableau 콘텐츠가 영구적으로 삭제됩니다.</p><p>외부 자산은 <span class="uicontrol">외부 자산 기본 프로젝트</span>로 이동됩니다. (Tableau Server 2022.3 이하에서는 외부 자산이 처음부터 폴더에 있을 수 없으므로 이와 관련이 없습니다.)</p></td></tr><tr><td>모음</td><td>모음이 영구적으로 삭제되지만 모음에 추가된 항목은 삭제되지 않습니다.</td></tr></tbody></table>