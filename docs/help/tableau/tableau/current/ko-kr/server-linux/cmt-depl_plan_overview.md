---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bdb37c786d80ec9420e7bbc65968d28de2d107d7db8d6effe29b2a724a89b88
title: 마이그레이션 계획 개요
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afa5bbae5e38cf5a12632ce4bb94362b30a1764f16287522e13c38093c617d6e
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획 개요

Tableau Content Migration Tool을 사용하면 사이트와 프로젝트 간에 Tableau 콘텐츠를 마이그레이션하는 프로세스가 간소화됩니다. 쉽게 따라할 수 있는 계획은 감사할 수 있고 반복 가능하며 배치 프로세스를 통해 작동하므로 원하는 수의 통합 문서 및 데이터 원본을 간단하고 효율적인 프로세스를 통해 마이그레이션할 수 있습니다.

Content Migration Tool에는 마이그레이션 계획의 작성 또는 편집을 안내하는 상황에 따른 팁이 표시됩니다. 원본 및 대상 사이트를 선택하면 화면 상단에 다음과 같은 마이그레이션 요약이 표시됩니다.

![한 웹 사이트에서 다른 웹 사이트로 마이그레이션하고 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-summary.png)

## 콘텐츠 마이그레이션 시 제한

시작하기 전에 Content Migration Tool를 사용하는 콘텐츠 마이그레이션 시의 제한 사항을 이해했는지 확인하십시오. 자세한 내용은 [마이그레이션 제한](https://help.tableau.com/current/server-linux/ko-kr/cmt-migration_limitations.htm)을 참조하십시오.

## 암호화 키

각 마이그레이션 계획 파일과 함께 암호화 키가 생성되며, 이 키는 계획을 만든 응용 프로그램에 대해 고유합니다. 원래 마이그레이션 계획 파일을 생성하지 않은 응용 프로그램에서 마이그레이션 계획을 실행해야 할 경우 암호화 키를 공유할 수 있습니다. 암호화 키를 공유한 경우 마이그레이션 계획을 실행하려면 응용 프로그램의 기존 키를 덮어써야 합니다. 암호화 키를 보려면 Help > Settings을 선택합니다.

![레거시 라이선스 키, 진단 및 보안 암호화 키에 대한 옵션이 있는 설정 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-encryption.png)

마이그레이션 계획에 Content Migration Tool 콘솔 실행기를 사용하는 경우 계획을 실행하기 전에 `tabcmt-runner encryption` 명령을 사용하여 암호화 키를 지정해야 합니다. 자세한 내용은 [Tableau Content Migration Tool 콘솔 실행기 사용](https://help.tableau.com/current/server-linux/ko-kr/cmt-deployment_console_runner.htm)을 참조하십시오.

## 마이그레이션 프로세스

### 1단계: 시작

마이그레이션 프로세스의 핵심은 저장하여 장래 마이그레이션에서 재사용하거나, 필요에 따라 수정하고 업데이트할 수 있는 계획을 만드는 것입니다. 첫 번째 단계는 새 계획을 만들지, 아니면 이전에 저장한 계획을 사용할지를 선택하는 것입니다.

새 계획을 만들려면 Create New Plan을 클릭합니다. 이미 마이그레이션 계획을 만들었으며 해당 계획을 사용하려는 경우 Browse for a Plan을 클릭합니다.

!['Create New Plan(새 계획 만들기)' 및 'Browse for a Plan(계획 찾아보기)'으로 레이블 지정된 단추입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-start.jpg)

기본적으로 모든 저장된 마이그레이션 계획은 내 문서 폴더의 `Tableau Content Migration Tool Plans` 폴더에 저장됩니다. 모든 마이그레이션 계획은 `.tcmx` 확장자로 저장되며 최근에 액세스한 계획은 쉽게 선택할 수 있도록 별도로 나열됩니다.

![새로운 계획을 만들고, 계획을 찾아보고, 최근 계획을 확인하는 경로입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-recent.png)

최근에 액세스한 계획을 선택하여 복제합니다. 이 계획을 수정하여 새로운 계획으로 저장할 것입니다. 복사하려는 계획을 선택하고 Duplicate를 클릭합니다.

![복제 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-icon-duplicate.png)

### 2단계: 계획 수립

Content Migration Tool는 다음과 같은 여섯 단계로 마이그레이션 계획 작성 또는 편집 프로세스를 안내합니다.

자세한 지침을 보려면 각 단계를 클릭하십시오.

- [마이그레이션 계획: 사이트](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_servers.htm)
- [마이그레이션 계획: 원본 프로젝트](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_source_projects.htm)
- [마이그레이션 계획: 통합 문서](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_workbooks.htm)
- [마이그레이션 계획: 게시된 데이터 원본](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_datasources.htm)
- [마이그레이션 계획: 사용 권한 및 소유권](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_users.htm)
- [마이그레이션 계획: 마이그레이션 스크립트](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_scripts.htm)
- [마이그레이션 계획: 계획 옵션](https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_options.htm)

### 3단계: 마이그레이션

계획을 완성하면 마이그레이션을 위해 배치 프로세스를 실행할 준비가 된 것입니다. 마이그레이션의 마지막 단계에 도달하면 확인을 위해 계획 요약이 표시됩니다.

![검토의 원본, 대상, 프로젝트, 통합 문서, 게시된 데이터 원본 및 자동 보관이 자세히 설명된 데이터 원본 목록이 포함된 검토 계획 요약입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-summary-verification.png)

계획의 일부를 변경하려면 왼쪽 사이드바에 있는 섹션을 클릭하여 해당 단계로 바로 이동할 수 있습니다. 준비가 되었으면 Run 단추를 클릭하여 마이그레이션을 시작합니다.

Run을 클릭하면 계획의 저장되지 않은 요소와 관련된 메시지가 표시됩니다. 기본적으로 모든 저장되지 않은 요소는 Yes를 클릭할 때 저장됩니다. 마이그레이션 프로세스의 시작 단계에서 계획을 복제하면 이전 계획을 변경되지 않은 상태로 항상 유지할 수 있습니다.

![계획 저장을 확인하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-save-confirm.png)

마이그레이션 계획이 실행되고 상태 표시줄에 전체 계획의 진행 상황과 대상 서버로 전송되는 각 통합 문서가 표시됩니다.

![2019년 원본 통합 문서와 테스트 데이터의 다운로드를 나타내는 진행률 표시줄입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-status.png)

계획 실행이 완료되면 화면 하단에 있는 탭을 클릭하여 마이그레이션에 대한 자세한 정보를 얻을 수 있습니다.

#### 게시된 통합 문서

Published Workbooks 탭에는 새로 게시된 통합 문서와 해당 통합 문서가 마이그레이션된 프로젝트에 대한 세부 정보가 표시됩니다.

![게시된 통합 문서, 프로젝트 및 Tableau Server에서 데이터를 볼 수 있는 링크를 표시하는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-pub-workbooks.png)

#### 게시된 데이터 원본

Published Data Sources 탭에는 새로 게시된 데이터 원본과 해당 데이터 원본이 마이그레이션된 프로젝트에 대한 세부 정보가 표시됩니다.

#### 출력

Output 탭에는 계획의 마이그레이션 로그에 대한 세부 정보가 표시됩니다.

![Tableau Content Migration Tool 실행에 대한 정보입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-output.png)

Save Log를 클릭하여 이 로그를 저장할 수 있습니다.

![로그 저장 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-icon-save-log.png)

#### 오류 및 경고

Errors and Warnings 탭에는 마이그레이션 중에서 발생한 모든 문제가 강조하여 표시됩니다.

![메시지, 통합 문서 또는 데이터 원본, 프로젝트 등을 포함한 오류 및 경고 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ptd-plan-errors.png)

이러한 문제를 해결하고 계획을 다시 실행할 수 있습니다. 마이그레이션을 완료하고 계획을 저장했으면 Done 단추를 클릭하여 마칩니다.

![완료 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-icon-done.png)

## 이 작업을 수행할 수 있는 사용자

Explorer 이상의 역할이 있는 Tableau 사이트 사용자. 콘텐츠를 마이그레이션하려면 통합 문서 및 원본 사이트에 대한 **보기** 및 **복사본 다운로드/저장** 기능과 대상 사이트의 대상 프로젝트에 대한 **보기** 및 **게시** 기능이 있어야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.

## 이 섹션의 다른 문서