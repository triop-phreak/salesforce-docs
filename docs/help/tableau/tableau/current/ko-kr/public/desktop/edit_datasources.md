---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9283052e3a8903d242193fceb20b573b0dc38643f68f1b9a35c9c15816e1949a
title: 게시된 데이터 원본 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16eb930a52a5ba469c39568907c2a7ecb84ba45617d4916455e9f8eab9bf71e9
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 게시된 데이터 원본 편집

데이터 원본을 게시했고 팀에서 다수의 통합 문서에 걸쳐 이 데이터 원본을 사용 중이라고 상상해 보십시오.시작은 잘 되었지만 데이터 원본을 훌륭하게 만들 몇 가지 변경 내용을 생각 중입니다.그리고 이러한 변경을 구현하기 전에 제안된 변경이 Tableau에서 어떻게 보일지 확인하고 싶습니다.가장 중요한 것은 변경 내용을 테스트하여 데이터 원본을 사용하는 기존 통합 문서에 부정적인 영향을 미치지 않는지 확인해야 한다는 것입니다.

게시된 데이터 원본을 편집하면 이 데이터 원본을 데이터의 단일 원본으로 유지하면서 변경 내용을 테스트하고 데이터 원본을 개선할 수 있습니다.

**참고**: Creator의 사이트 역할이 있는 사용자만 브라우저에서 게시 데이터 원본을 편집할 수 있습니다.

또는 새 데이터 원본에서 변경을 수행하여 게시된 데이터 원본을 _확장_할 수 있습니다.확장형 게시된 데이터 원본은 원래 데이터 원본을 변경하지 않고 새로운 데이터 원본에 재정의 설정을 중첩하며, 해당 원래 데이터 원본과의 연결을 유지합니다.자세한 내용은 [게시된 데이터 원본 확장](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_extend_compose.htm)을 참조하십시오.

## 편집 및 변경 내용 테스트

게시된 데이터 원본을 새로 만들든 기존 게시된 데이터 원본을 편집하든 브라우저에서 벗어나지 않고 데이터 원본 페이지에서 관계를 만들고 데이터 모델을 수정할 수 있습니다.그런 다음 데이터 원본을 게시하기 전에 스크래치패드를 사용하여 변경 내용을 테스트하고, 폴더를 만들고, 계층을 구성하고, 필드명 및 별칭 이름을 바꿀 수 있습니다.데이터 원본을 편집하는 동안 Tableau Cloud에서 작성할 때 사용한 것과 동일한 모든 특징 및 기능이 유지됩니다.자세한 내용은 [웹 작성 및 Tableau Desktop 기능 비교](https://help.tableau.com/current/pro/desktop/ko-kr/server_desktop_web_edit_differences.htm)를 참조하십시오.

게시된 데이터 원본을 편집하려면:

1. 시작 또는 탐색 페이지에서 편집하려는 데이터 원본으로 이동합니다.
2. 데이터 원본 편집을 클릭합니다.  
    ![데이터 원본 편집 단추](/tableau/current/ko-kr/public/desktop/ko-kr/Img/edit_published_data_source.png)
3. 데이터 원본 페이지를 클릭하여 조인을 만들고 스키마를 편집합니다.
4. 스크래치패드 시트를 클릭합니다.
5. 데이터 패널에서 폴더를 만들거나, 계층을 구성하거나, 필드명 및 별칭 이름을 바꾸거나, 게시된 데이터 원본과 함께 저장된 메타데이터를 업데이트합니다.
6. 스크래치패드로 필드를 끌어서 놓아 변경 내용이 예상대로 작동하는지 확인합니다.
7. 게시를 클릭합니다.

통합 문서에서와 마찬가지로 데이터 원본의 복사본을 만들려는 경우 다른 이름으로 게시할 수 있습니다.

**참고:** 개인 공간은 게시된 데이터 원본을 지원하지 않습니다.

## 변경 내용 롤백

게시된 데이터 원본의 마지막 버전으로 되돌리려면:

1. 되돌리려는 데이터 원본으로 이동합니다.
2. 파일을 클릭합니다.
3. 게시된 항목으로 되돌리기를 선택합니다.

![파일 드롭다운 메뉴, 게시된 항목으로 되돌리기 옵션](/tableau/current/ko-kr/public/desktop/ko-kr/Img/revert_to_published.png)

데이터 원본의 최신 게시된 버전으로 되돌려집니다.

## 지원되는 연결 이해

게시된 데이터 원본을 편집할 때 Tableau Cloud 및 Tableau Server에서 내장된 비밀번호를 사용하는 데이터 원본은 지원되지 않습니다.

또한 .hyper 파일 유형을 포함하여 지원되지 않는 게시된 데이터 원본 연결 유형에는 데이터 원본 페이지를 사용할 수 없습니다.지원되는 연결 유형을 보려면 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/public/desktop/ko-kr/creator_connect.htm)을 참조하십시오.

## 사용 권한에 대해 알아보기

게시된 데이터 원본을 편집하려면 해당하는 폴더의 데이터 원본에 대한 저장 또는 다른 이름으로 저장 권한이 있는 Creator 라이선스가 필요합니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.

## 흐름으로 게시된 데이터 원본 편집

흐름을 통해 게시된 데이터 원본을 편집하는 경우 변경 내용은 다음 예약 흐름 중에 덮어써집니다.대신, 흐름에서 데이터 원본을 편집할 수 있습니다.자세한 내용은 [Tableau Server 또는 Tableau Cloud에 흐름 게시](https://help.tableau.com/current/prep/ko-kr/prep_conductor_publish_flow.htm)를 참조하십시오.