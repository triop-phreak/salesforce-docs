---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a388aa355d4758b9dd2f2af1f20f413bbee22fc1fa24ac678c863eb4a4f442c2
title: "빠른 시작: 사용 권한"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/qs_permissions.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/qs_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 619824ecc394c92c6cd07843356906e45ff16662288807c39749137ae15b9f5f
description: "Quick start: create group permission rules for projects."
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 빠른 시작: 사용 권한

사용 권한 규칙은 통합 문서, 프로젝트 또는 데이터 원본과 같은 콘텐츠 부분에 대한 그룹 또는 사용자의 액세스 권한을 정의하는 기능 집합입니다.

사용 권한을 효율적으로 관리하려면:

- 추가 그룹을 만들기 전에 모든 사용자 그룹에서 사용 권한을 제거
- 추가 프로젝트를 만들기 전에 **기본** 프로젝트에서 템플릿 사용 권한을 구성
- 사용자가 아니라 그룹에 대한 사용 권한을 관리
- 콘텐츠가 아니라 프로젝트에 대한 사용 권한을 관리

## 프로젝트에 대한 그룹 사용 권한 규칙 만들기

다음 단계에 대한 자세한 내용은 [사용 권한에 대한 기본 문서](https://help.tableau.com/current/server/ko-kr/permissions.htm)를 참조하십시오. 이 빠른 시작 가이드는 개요이기 때문에 사용 권한 및 사용 권한 관리에 대한 중요한 세부 정보를 담고 있지 않습니다.

### 1\. 그룹에 사용자 추가

사용 권한을 관리하는 일반적인 방법은 동일한 사용 권한을 가져야 하는 사용자에 대한 그룹을 사용하는 것입니다.

1. 필요한 경우 사이트에 사용자를 추가합니다.
2. 사이트 내에서 **그룹**을 선택합니다.
3. 필요한 경우 **그룹 추가** 옵션을 사용하여 그룹을 만듭니다.
4. 그룹 이름을 클릭하여 연 다음 **사용자 추가** 단추를 사용하여 기존 사용자를 그룹에 추가합니다.

### 2\. 프로젝트 수준 사용 권한 설정에 액세스

탐색 페이지에 사이트 콘텐츠가 표시됩니다. 드롭다운을 사용하여 최상위 프로젝트 또는 모든 프로젝트(중첩된 프로젝트도 보려면)를 표시합니다.

업데이트할 프로젝트로 이동하고 동작(…) 메뉴를 연 다음 사용 권한을 선택합니다.

![공유, 모음에 추가, 이름 바꾸기, 이동, 사용 권한 변경, 소유자 변경, 프로젝트 삭제 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/project_permissions_actionmenu.png)

### 3\. 사용 권한 규칙 만들기

**\+ 그룹/사용자 규칙 추가**를 선택하여 새 사용 권한 규칙을 만듭니다.

템플릿 드롭다운에서 바로 가기를 사용하여 그룹의 초기 기능 집합을 적용할 수 있습니다.

원하는 경우 기능을 클릭하고 **허용됨** 또는 **거부됨**으로 설정하여 사용 권한을 사용자 지정하거나 **지정되지 않음** 상태로 유지합니다.

![프로젝트에 대한 사용 권한 수준입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/permissionrule.jpg)

사용자가 사용 권한을 설정할 수 있는지 여부는 사용자의 사이트 역할, 콘텐츠 소유권과 사용자의 사용 권한 설정 기능이 어떻게 설정되어 있는지에 따라 결정됩니다.

### 4\. 사용자의 유효 사용 권한 보기

그룹의 사용 권한 규칙을 저장한 후 각 사용자에 대한 유효 사용 권한을 확인할 수 있습니다. 그룹 이름을 클릭하여 그룹의 사용자 및 해당 사용 권한을 표시합니다. 기능 상자를 마우스오버하여 기능이 허용되었는지, 아니면 거부되었는지에 대한 자세한 정보가 포함된 도구 설명을 표시합니다.

#### 사이트 역할

사용자의 사이트 역할은 해당 사용자에게 허용되는 최대 사용 권한을 결정합니다.

- 서버 및 사이트 관리자는 모든 사이트 콘텐츠에 액세스하고 동작을 수행할 수 있습니다.
- 소유자는 항상 자신이 게시한 콘텐츠에 대한 전체 액세스 권한을 가집니다. 상위 프로젝트 사용 권한이 잠겨 있지 않으면 소유자가 자신이 게시한 콘텐츠에 대한 사용 권한을 변경할 수 있습니다.

자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/server-linux/ko-kr/users_site_roles.htm) 및 [프로젝트를 사용하여 콘텐츠 액세스 관리](https://help.tableau.com/current/server-linux/ko-kr/projects.htm)를 참조하십시오.

#### 사용 권한 논리

- **거부됨**이 **허용됨**보다 우선합니다.
- 다른 사용 권한이 지정되지 않은 경우 **지정되지 않음**은 **거부됨**이 됩니다.
- 콘텐츠에 대한 특정 사용자 권한이 콘텐츠에 대한 그룹 사용 권한보다 우선합니다. 즉, 사용자의 사용 권한이 그룹의 사용 권한보다 우선합니다.

자세한 내용은 [유효 사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permission_effective.htm)을 참조하십시오.