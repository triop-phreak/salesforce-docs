---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f64ea0e8761f2d00174d7439d09f1ebec35bb610f9ea30fe74a5fe1bbab02f7
title: 사용 권한 기능 및 템플릿
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ebc28894fca5f42d966b6a4a489c44005317518d63323e210eac73be91eb015
description: Understand permission capabilities and templates for assigning content access.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용 권한 기능 및 템플릿

사용 권한은 콘텐츠에 대해 지정된 동작(예: 보기, 필터, 다운로드 또는 삭제)을 수행할 수 있는 능력, 즉 기능으로 구성됩니다. 대화 상자의 사용 권한 규칙에 있는 각 행은 _사용 권한 규칙_입니다. 사용 권한 규칙은 해당 행에 있는 그룹 또는 사용자에 대한 각 기능의 설정(허용됨, 거부됨 또는 지정되지 않음)입니다. 사용 권한 규칙에는 기능을 빠르게 할당할 수 있게 해 주는 _템플릿_이 있습니다. 사용 권한 규칙을 복사하여 붙여 넣을 수도 있습니다.

**참고**: 프로젝트의 사용 권한 대화 상자에는 프로젝트, 통합 문서, 데이터 원본 등 각 콘텐츠 유형에 대한 탭이 있습니다. 사용 권한 규칙이 추가되면 모든 콘텐츠 유형의 모든 기능에 대한 기본값은 '지정되지 않음'입니다. 각 콘텐츠 유형의 기능을 허용하거나 거부하려면 사용 권한 대화 상자의 각 탭을 차례로 이동해야 합니다. 이렇게 하면 프로젝트 내 해당 유형의 모든 콘텐츠(예: 모든 통합 문서)에 대해 이 설정이 적용됩니다. 특정 콘텐츠의 사용 권한 대화 상자에는 탭이 없으며 사용 권한 규칙이 해당 콘텐츠에만 적용됩니다.

## 템플릿

템플릿은 공통적인 사용자 시나리오를 기반으로 함께 할당되는 경우가 많은 기능 집합을 그룹화합니다(보기, 탐색, 게시 및 관리). 템플릿을 할당하는 경우 템플릿에 포함된 기능은 허용됨으로 설정되고 나머지 기능은 지정되지 않음으로 유지됩니다. 템플릿은 누적됩니다. 즉, 탐색 템플릿은 보기 템플릿의 모든 기능과 추가 기능을 포함합니다. 또한 모든 콘텐츠에는 **없음**(모든 기능을 지정되지 않음으로 설정) 및 **거부됨**(모든 기능을 거부됨으로 설정)에 대한 템플릿이 있습니다.

템플릿은 시작 위치로 만들어졌으며 적용한 후 조정할 수 있습니다. 템플릿을 전혀 사용하지 않고도 기능을 허용하거나 거부할 수 있습니다. 두 경우 모두 템플릿 열에 사용자 지정이 표시됩니다.

## 사용 권한 복사 및 붙여넣기

여러 그룹 또는 사용자에게 할당해야 하는 사용 권한 규칙이 있는 경우 한 규칙에서 복사하여 다른 규칙으로 붙여 넣을 수 있습니다. 프로젝트 리더 상태를 포함하는 규칙은 복사하거나 붙여 넣을 수 없습니다.

1. 복사하려는 기존 규칙의 동작 메뉴(...)를 열고 사용 권한 복사를 선택합니다. 이는 규칙이 편집 모드가 아닌 경우에만 사용할 수 있습니다.
2. 사용 권한을 붙여 넣을 기존 규칙을 선택합니다. + 그룹/사용자 규칙 추가를 클릭하고 그룹 또는 사용자를 선택하여 새 규칙을 만들 수도 있습니다.
3. 동작 메뉴(...)를 열고 사용 권한 붙여넣기를 선택합니다.

## 유효 사용 권한

지정된 규칙에서 사용자에게 기능이 부여되었다고 해서 해당 동작을 수행할 수 있는 기능이 있다는 의미는 아닙니다. 사용자가 수행할 수 있는 작업에는 사이트 역할별 제한이 적용되며([사용 권한, 사이트 역할 및 라이선스](https://help.tableau.com/current/server-linux/ko-kr/permission_license_siterole.htm) 참조), 특정 사용자의 최종 기능을 확인하기 위해서는 여러 사용 권한 규칙을 비교해야 할 수도 있습니다([유효 사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permission_effective.htm) 참조).

## 기능

각 콘텐츠 유형에는 특정 기능이 있습니다.

### 프로젝트

프로젝트에는 두 개의 기능과 두 개의 템플릿만 있습니다. 프로젝트 리더 관련 정보와 리더를 할당하는 방법에 대해서는 [프로젝트 관리](https://help.tableau.com/current/server-linux/ko-kr/permissions_projects.htm#projectpermissions)를 참조하십시오.

#### 보기 템플릿

![보기 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_view_icon.png)**보기**는 사용자가 프로젝트를 볼 수 있도록 합니다. 사용자에게 보기 기능이 부여되지 않은 경우 프로젝트가 보이지 않습니다. 프로젝트에 대한 보기 기능을 부여하는 것이 사용자가 프로젝트의 콘텐츠를 볼 수 있다는 의미는 아닙니다. 단지 프로젝트 자체의 존재를 알 수 있을 뿐입니다.

#### 게시 템플릿

![저장 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_save_icon.png)**게시** 템플릿은 사용자가 Tableau Desktop 또는 Tableau Prep Builder에서 프로젝트에 콘텐츠를 게시할 수 있도록 합니다. 게시 기능은 프로젝트로 콘텐츠를 이동하거나 웹 작성에서 프로젝트에 콘텐츠를 저장하기 위해서도 필요합니다.

### 통합 문서

#### 보기 템플릿

![보기 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_view_icon.png)**보기**는 사용자가 통합 문서 또는 뷰를 볼 수 있도록 합니다. 사용자에게 보기 기능이 부여되지 않은 경우 통합 문서가 보이지 않습니다.

![필터 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_filter_icon.png)**필터**는 사용자가 뷰에서 이 항목만 유지 및 제외 필터를 포함하여 필터와 상호 작용할 수 있도록 합니다. 이 기능이 없는 사용자는 뷰에서 필터 컨트롤을 볼 수 없습니다.

![댓글 보기 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_viewcomments_icon.png)**댓글 보기**는 사용자가 통합 문서의 뷰에 연결된 댓글을 볼 수 있도록 합니다.

![댓글 추가 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_addcomments_icon.png)**댓글 추가**는 사용자가 통합 문서의 뷰에 댓글을 추가할 수 있도록 허용합니다.

![전체 데이터 다운로드 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_downloadimage_icon.png)**이미지/PDF 다운로드**는 사용자가 각 뷰를 PNG, PDF 또는 PowerPoint로 다운로드할 수 있도록 합니다.

![요약 데이터 다운로드 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_downloadsumdata_icon.png)**요약 데이터 다운로드**는 사용자가 집계된 데이터를 뷰 또는 선택한 마크에서 보고 해당 데이터를 CSV로 다운로드할 수 있도록 합니다.

#### 탐색 템플릿

![사용자 지정 항목 공유 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_sharecustomized_icon.png)**사용자 지정 항목 공유**는 사용자가 통합 문서에 표시되는 “기타 뷰” 목록에 사용자 지정 뷰를 추가할 수 있도록 합니다.

- 이 기능이 거부되면 사용자 지정 뷰를 만들 때 "다른 사용자가 볼 수 있도록 설정" 옵션이 표시되지 않습니다. 자세한 내용은 [사용자 지정 뷰 사용](https://help.tableau.com/current/pro/desktop/ko-kr/customview.htm)을 참조하십시오. 이 기능은 공유 대화 상자를 사용하거나 링크를 복사하여 사용자 지정 뷰를 공유하는 기능에 영향을 주지 않습니다.

![전체 데이터 다운로드 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_downloadfulldata_icon.png)**전체 데이터 다운로드**는 사용자가 기초 데이터를 뷰 또는 선택한 마크에서 보고 해당 데이터를 CSV로 다운로드할 수 있도록 합니다.

- '전체 데이터 다운로드'는 사용자를 대신하여 API가 사용하는 '전체 데이터 쿼리'와는 다릅니다.

![웹 편집 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_webedit_icon.png)**웹 편집**은 사용자가 브라우저에 기반한 작성 환경에서 뷰를 편집할 수 있도록 합니다.

- 브라우저에서 새 콘텐츠를 만들거나 웹 편집 인터페이스에서 뷰를 저장하려면 특정 기능 조합이 필요합니다. 자세한 내용은 [웹 편집 및 웹 작성](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#webauthor)을 참조하십시오.
- 웹 편집 기능은 전체 사이트에서 사용하도록 설정해야 하며, 그렇지 않으면 이 기능이 허가된 사용자도 웹 편집을 수행할 수 없습니다. 자세한 내용은 [사이트의 웹 작성 액세스 설정](https://help.tableau.com/current/server/ko-kr/web_author_enable.htm)을 참조하십시오.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_explain_data_icon.png)**데이터 설명 실행**은 사용자가 편집 모드 및 보기 모드에서 마크의 데이터 설명을 실행할 수 있도록 합니다.

- 사용자가 통합 문서에서 마크를 선택할 때 데이터 설명이 옵션으로 표시되려면 이 기능을 사이트 설정으로 사용하도록 설정해야 합니다. 보기 모드에서 데이터 설명을 사용할 수 있도록 하려면 작성자가 통합 문서 내의 데이터 설명 설정에서 이 기능을 허용해야 합니다. 자세한 내용은 [데이터 설명에 대한 액세스 제어](https://help.tableau.com/current/pro/desktop/ko-kr/explain_data_control_access.htm)를 참조하십시오.

![전체 데이터 쿼리](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_full_data_query.png) **전체 데이터 쿼리**를 사용하면 API 또는 에이전트가 통합 문서 데이터 원본의 기초 데이터에 액세스할 수 있습니다.

- FDQ(전체 데이터 쿼리)는 '전체 데이터 다운로드'와 같지 않습니다. FDQ는 API 액세스 또는 AI 액세스와 연동되어 작동하는 전달형 사용 권한 기능으로, API 또는 에이전트가 사용자를 대신하여 통합 문서의 데이터를 쿼리할 수 있도록 합니다.
- FDQ는 사용자 필터가 데이터 원본 필터인 경우에만 적용되도록 보장하며, 통합 문서 또는 시트 수준의 필터에는 적용되지 않습니다. 사용자 필터가 있는 행 수준 보안은 데이터 원본 필터로 설정해야 합니다.
- VizQL 데이터 서비스가 통합 문서의 데이터와 상호 작용하려면 FDQ 및 API 액세스 사용 권한 기능이 모두 필요합니다.
- FDQ가 허용되지 않는 경우, 대시보드의 Tableau Agent는 요약 데이터에만 액세스할 수 있으므로, 더 심층적인 통찰력과 분석을 도출하는 데 한계가 있습니다. FDQ는 Tableau Agent의 전체 기능을 사용하는 데 필수입니다.

#### 게시 템플릿

![통합 문서 다운로드/복사본 저장 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_downloadwkbksaveas_icon.png)**통합 문서 다운로드/복사본 저장**은 사용자가 패키지 통합 문서를 TWBX로 다운로드할 수 있도록 합니다. 사용자가 웹 편집 인터페이스에서 복사본을 새 통합 문서로 저장(게시)할 수 있도록 허용합니다.

![저장 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_save_icon.png)**덮어쓰기**는 사용자가 서버에서 콘텐츠 또는 자산을 덮어쓰도록(저장하도록) 합니다.

- 허용된 경우 사용자는 통합 문서, 데이터 원본 또는 흐름을 다시 게시하거나 웹 작성에서 통합 문서 또는 흐름을 저장할 수 있으므로 소유자가 되어 모든 사용 권한을 가질 수 있습니다. 이러한 소유권 변경 후 통합 문서에 대한 원래 소유자의 액세스 권한은 다른 사용자와 마찬가지로 해당 사용자의 사용 권한에 의해 결정됩니다.

![API 액세스 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_api_access_icon.png)**API 액세스**를 사용하면 사용자가 VizQL 데이터 서비스를 통해 통합 문서의 데이터 원본을 쿼리할 수 있습니다. 자세한 내용은 [VizQL 데이터 서비스](https://help.tableau.com/current/api/vizql-data-service/ko-kr/index.html)를 참조하십시오.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_ai_access.png)**AI 액세스**를 사용하면 사용자가 대시보드 개요, 대시보드 인사이트 및 대시보드 Q&A를 포함하여 대시보드의 Tableau Agent를 사용할 수 있습니다.

- 또한 전체 데이터 쿼리 권한을 부여하면 AI 도구가 비주얼리제이션의 요약 데이터 이상에 액세스할 수 있습니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_metrics_icon.png)**메트릭 만들기/새로 고침**은 사용자가 통합 문서의 뷰에 메트릭을 만들고 사용자가 이러한 뷰에서 만드는 모든 메트릭을 새로 고칠 수 있도록 합니다. 레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.

#### 템플릿 관리

![이동 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_move_icon.png)**이동**은 사용자가 통합 문서를 프로젝트 간에 이동할 수 있도록 합니다. 자세한 내용은 [콘텐츠 이동](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#MoveContent)을 참조하십시오.

![삭제 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_delete_icon.png)**삭제**는 사용자가 통합 문서를 삭제할 수 있도록 합니다.

![사용 권한 설정 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_setperms_icon.png)**사용 권한 설정**은 사용자가 통합 문서에 대한 사용 권한 규칙을 만들 수 있도록 합니다.

![추출 새로 고침 사용 권한 기능의 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_extract_refresh.jpg)**추출 새로 고침**은 사용자가 해당 통합 문서에 대한 추출 새로 고침을 트리거할 수 있도록 합니다.

### 뷰

잠긴 프로젝트에 속하지 않고 시트를 탐색용 탭으로 표시하지 않는 통합 문서에서 뷰(시트, 대시보드, 스토리)는 게시할 때 통합 문서 사용 권한을 상속하지만 사용 권한 규칙 변경은 개별 뷰에서 수행해야 합니다. 보기 기능은 통합 문서 수준에서만 사용할 수 있는 **덮어쓰기**, **통합 문서 다운로드/복사본 저장** 및 **이동**을 제외하고 통합 문서에 대한 기능과 동일합니다.

뷰가 계속 통합 문서에서 사용 권한을 상속하도록 가능한 경우 항상 탐색 시트 탭을 표시하는 것이 좋습니다.

### 데이터 원본

#### 보기 템플릿

![보기 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_view_icon.png)**보기**는 사용자가 서버의 데이터 원본을 볼 수 있도록 합니다.

![연결 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_connect_icon.png)**연결**은 사용자가 Tableau Desktop, Tableau Prep Builder, 데이터에 질문 또는 웹 편집에서 데이터 원본에 연결할 수 있도록 합니다.

- 통합 문서 작성자가 게시된 통합 문서의 게시된 데이터 원본에 자신의 자격 증명을 내장한 경우 기본적으로 **연결** 기능이 포함됩니다. 따라서 사용자는 해당 데이터 원본에 대해 가진 **연결** 기능에 관계없이 통합 문서의 데이터를 볼 수 있습니다. 통합 문서 작성자가 게시된 데이터 원본에 자신의 자격 증명을 내장하지 않은 경우 사용자가 통합 문서를 사용하려면 데이터 원본에 대해 **연결** 기능을 가지고 있어야 합니다. 자세한 내용은 [게시된 Tableau 데이터 원본에 대한 데이터 액세스](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#PublishedData)를 참조하십시오.
- 데이터에 질문을 사용하고 데이터에 질문 렌즈를 만들려면 데이터 원본에 대한 **연결** 기능이 있어야 합니다. 자세한 내용은 [사이트 및 데이터 원본에 대한 데이터에 질문(Ask Data) 사용](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_enable.htm#ensure-that-users-can-access-a-data-source)을 참조하십시오.

#### 탐색 템플릿

![데이터 원본 다운로드 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_downloaddatasource_icon.png)**데이터 원본 다운로드**는 사용자가 서버에서 데이터 원본을 TDSX로 다운로드할 수 있도록 합니다.

- Microsoft Analysis Services 또는 Oracle Essbase 연결과 같은 큐브 데이터 원본은 로컬로 사용해야 합니다. 게시된 데이터 원본을 Tableau Desktop으로 다운로드하려면 다운로드 기능이 있어야 합니다. 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/server-linux/ko-kr/datasource_cube.htm)을 참조하십시오.

#### 게시 템플릿

![저장 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_save_icon.png)**덮어쓰기**는 사용자가 서버에 데이터 원본을 게시하고 서버의 데이터 원본을 덮어쓸 수 있도록 합니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_api_access_icon.png)**API 액세스**는 사용자가 VizQL 데이터 서비스를 사용하여 데이터 원본을 쿼리할 수 있도록 합니다. 자세한 내용은 [VizQL 데이터 서비스](https://help.tableau.com/current/api/vizql-data-service/ko-kr/index.html)를 참조하십시오.

![메트릭 정의 만들기 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_pulse_metric_icon.png) **메트릭 정의 만들기**를 사용하면 사용자가 데이터 원본에 연결하여 Tableau Pulse 메트릭 정의를 만들 수 있습니다. 자세한 내용은 [Tableau Pulse에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하십시오.

#### 템플릿 관리

![삭제 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_delete_icon.png)**삭제**는 사용자가 데이터 원본을 삭제할 수 있도록 합니다.

![사용 권한 설정 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_setperms_icon.png)**사용 권한 설정**은 사용자가 데이터 원본에 대한 사용 권한 규칙을 만들고 편집할 수 있도록 합니다.

![추출 새로 고침 사용 권한 기능의 아이콘](/tableau/current/ko-kr/server-linux/ko-kr/Img/perms_extract_refresh.jpg)**추출 새로 고침**은 사용자가 데이터 원본에 대한 추출 새로 고침을 트리거할 수 있도록 합니다.

### 다른 유형의 자산

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>보기 템플릿</td><td>탐색 템플릿</td><td>게시 템플릿</td><td>템플릿 관리</td></tr><tr><td>흐름</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 흐름을 볼 수 있도록 합니다.</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_downloaddatasource_icon.png" alt="데이터 원본 다운로드 아이콘입니다."><b>흐름 다운로드</b>는 사용자가 흐름을 TFLX로 다운로드할 수 있도록 합니다.</td><td><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_connect_icon.png" alt="연결 아이콘입니다."><b>실행</b>은 사용자가 흐름을 실행할 수 있도록 합니다.</p><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 흐름을 게시하고 게시된 흐름을 덮어쓸 수 있도록 합니다.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_move_icon.png" alt="이동 아이콘입니다."><b>이동</b>은 사용자가 자산을 프로젝트 간에 이동할 수 있도록 합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#MoveContent" class="xref">콘텐츠 이동</a>을 참조하십시오.</p><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_delete_icon.png" alt="삭제 아이콘입니다."><b>삭제</b>는 사용자가 자산을 삭제할 수 있도록 합니다.</p><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_setperms_icon.png" alt="사용 권한 설정 아이콘입니다."><b>사용 권한 설정</b>은 사용자가 자산에 대한 사용 권한 규칙을 만들 수 있도록 합니다.</p><p>&nbsp;</p></td></tr><tr><td>데이터 역할</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 데이터 역할을 볼 수 있도록 합니다.</td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 데이터 역할을 게시하고 게시된 데이터 역할을 덮어쓰고 게시된 데이터 역할의 동의어를 편집할 수 있도록 합니다.</td></tr><tr><td>메트릭(사용 중지됨)</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 메트릭을 볼 수 있도록 합니다.</td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 <span>메트릭을 덮어쓰고 메트릭 세부 정보를 편집</span>할 수 있도록 합니다.<span> </span></td></tr><tr><td>데이터에 질문(Ask Data) 렌즈</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 렌즈를 볼 수 있도록 합니다.</td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 렌즈를 편집할 수 있도록 합니다.</td></tr><tr><td>가상 연결</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 가상 연결을 볼 수 있도록 합니다. <p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_connect_icon.png" alt="연결 아이콘입니다."><b>연결</b>*은 사용자가 가상 연결을 사용하여 데이터에 연결할 수 있도록 합니다.</p></td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 가상 연결을 편집할 수 있도록 합니다.</td></tr><tr><td>데이터베이스</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 데이터베이스를 볼 수 있도록 합니다.</td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 데이터베이스의 메타데이터를 편집할 수 있도록 합니다.</td></tr><tr><td>테이블</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 테이블을 볼 수 있도록 합니다.</td><td>해당 없음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다."><b>덮어쓰기</b>는 사용자가 테이블의 메타데이터를 편집할 수 있도록 합니다.</td></tr><tr><td>모음</td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다."><b>보기</b>는 사용자가 모음을 볼 수 있도록 합니다.</td><td>해당 없음</td><td>해당 없음</td><td>해당 없음</td></tr></tbody></table>

\*기본적으로 가상 연결에는 보기 기능을 허용됨으로 설정하고 연결 기능은 허용하지 않는 사용자 지정 템플릿이 있습니다. 사용자가 가상 연결을 사용하여 연결할 수 있도록 하려면 연결 기능을 허용됨으로 설정해야 합니다.