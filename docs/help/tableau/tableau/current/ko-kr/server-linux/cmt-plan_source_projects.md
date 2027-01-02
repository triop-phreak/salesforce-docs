---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c137dd7d5fe3881090dbaf1e1acba13239fbf8186d878efeb3634aa02529f80
title: "마이그레이션 계획: 원본 프로젝트"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df80f89b1db6aba2a17f001804c7b143d001ec4181ad6e821511e082445291b8
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획: 원본 프로젝트

Tableau Content Migration Tool에서 마이그레이션 계획 작성의 다음 단계는 원본 프로젝트를 선택하는 것입니다. 원본 프로젝트는 마이그레이션될 통합 문서 및 게시된 데이터 원본이 있는 프로젝트입니다. 선택한 프로젝트에 따라 마이그레이션 계획의 다음 단계에서 어떤 통합 문서를 마이그레이션에 사용할 수 있는지가 결정됩니다.

## 1단계: 원본 프로젝트 선택

원본 프로젝트를 선택할 때 두 가지 옵션, 즉 All Projects 및 Specific Projects가 있습니다.

![마이그레이션할 모든 프로젝트를 선택하기 위한 인터페이스이며, 새로 고침 옵션이 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-source-proj-select-all.png)

All Projects 옵션은 서버 단계에서 지정한 원본 사이트의 모든 프로젝트를 선택합니다. Specific Projects 옵션을 사용하면 원본 사이트에서 특정 프로젝트를 선택할 수 있습니다.

**참고:** 원본 프로젝트에는 통합 문서 또는 데이터 원본이 포함되어야 합니다. Content Migration Tool는 빈 프로젝트를 마이그레이션하지 않습니다.

![특정 프로젝트를 마이그레이션할 수 있는 옵션을 제공하는 프로젝트 선택 인터페이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-source-proj-select-specific.png)

각 프로젝트를 개별적으로 선택하거나 Select All 단추를 사용한 후 포함하지 않을 프로젝트를 선택 취소할 수 있습니다. 이 단계 중에 원본 사이트에서 변경을 수행한 경우 Refresh 단추를 사용하여 프로젝트 목록을 업데이트할 수 있습니다.

!['새로 고침'이라는 레이블 지정된 단추입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-source-proj-refresh.png)

## 2단계: 프로젝트 옵션 선택

원본 프로젝트를 선택한 후에는 대상 위치에 대해 적용할 프로젝트 옵션을 선택합니다. 원본 위치에서 프로젝트 사용 권한 및 소유권을 복사하는 옵션에 더해 존재하지 않는 프로젝트를 만드는 옵션을 사용할 수 있습니다. 사용자 매핑을 기반으로 새 콘텐츠 소유권을 할당하려면 사용자 매핑 적용을 선택합니다.

![마이그레이션 프로젝트에서 프로젝트 생성 및 사용자 매핑 적용을 위한 옵션 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-source-proj-options.png)

- 대상 프로젝트 만들기: 대상 위치에 없는 프로젝트를 자동으로 만듭니다. 원본 프로젝트가 비어 있거나 통합 문서 또는 데이터 원본을 선택하지 않으면 Content Migration Tool에서 대상 프로젝트가 만들어지지 않습니다. 기본적으로 존재하지 않는 프로젝트로 마이그레이션하려고 하면 마이그레이션이 실패합니다.
- 프로젝트 사용 권한 복사: 원본 프로젝트 사용 권한을 최대한 가깝게 복사합니다.
- 프로젝트 소유자 복사: 원본 위치에서 프로젝트 소유권 설정을 복사하여 프로젝트 소유자를 할당합니다.
- 사용자 매핑 적용: 사용자 매핑을 적용하여 대상 위치의 프로젝트 콘텐츠 소유권을 할당합니다. 대상 프로젝트가 이미 있으면 콘텐츠 소유권이 적용되지 않습니다. 자세한 내용은 [마이그레이션 계획: 사용 권한 및 소유권](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_users.htm)을 참조하십시오.

## 3단계: 다음 단계로 계속

원본 프로젝트를 선택한 후 Next를 클릭하여 계획 수립 단계의 [마이그레이션 계획: 통합 문서](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_workbooks.htm) 섹션으로 계속합니다. 동일한 Tableau 사이트의 두 프로젝트 간에 통합 문서를 마이그레이션하는 경우 다음 화면에서 대상 프로젝트를 선택하게 됩니다.

## 이 작업을 수행할 수 있는 사용자

Explorer 이상의 역할이 있는 Tableau 사이트 사용자. 콘텐츠를 마이그레이션하려면 통합 문서 및 원본 사이트에 대한 **보기** 및 **복사본 다운로드/저장** 기능과 대상 사이트의 대상 프로젝트에 대한 **보기** 및 **게시** 기능이 있어야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.