---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f10404a1f1532efa7cf10b9cbb316d25e6024aabcd353254e3977a08ff9ac82
title: 그룹 집합 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 195904962f58f610dafbb6abbdce84cf9d2c42f304da14a61b2821bd20d45c2c
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 그룹 집합 작업

Tableau Server 2024.2부터 그룹 집합을 사용하여 그룹에 대한 컨테이너를 생성할 수 있습니다. 그룹 집합은 하나 이상의 그룹을 포함할 수 있으며 그룹 집합에 종속되는 콘텐츠 사용 권한에 대해 보다 세부적인 규칙을 적용하는 데 사용될 수 있습니다. 그룹 집합을 기반으로 기능을 사용하도록 설정하는 경우, 그룹 집합에 속한 그룹의 사용자는 모든 그룹의 멤버여야지 기능을 평가할 수 있습니다. 이러한 방식으로 그룹 집합은 AND 논리를 적용합니다.

**그룹 집합의 이점:**

- 보다 동적인 액세스 제어 시나리오가 가능하도록 동기화된 그룹을 사용 권한 규칙의 로컬 그룹과 혼합하고 일치시킬 수 있습니다.
- 사용 권한 규칙의 그룹에 AND 논리를 사용하면 일부 시나리오에서 액세스 제어를 단순화할 수 있습니다.

**참고:**

- 그룹 집합 사용 권한 규칙은 사용자 및 그룹 규칙 다음에 평가됩니다. 이들 규칙에 대한 자세한 내용은 [사용 권한 규칙 평가](https://help.tableau.com/current/server-linux/ko-kr/permission_effective.htm#EvaluatePermRules)을 참조하십시오.
- 그룹 집합은 서버 관리자만 만들 수 있습니다.
- 그룹 집합을 그룹 내의 한 그룹으로 사용해서는 안 됩니다.

## 그룹 집합 설정

사용 권한에 그룹 집합을 사용하려면 먼저 그룹 집합 설정을 사용하도록 설정해야 합니다.

1. 서버 관리자로 Tableau Server에 로그인합니다.
2. 설정 페이지로 이동합니다.
3. 그룹 집합 섹션에서 그룹 집합 허용 확인란을 선택합니다.
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/abac_groupset_setting.png)

그룹 집합을 사용하도록 설정하면 전용 그룹 집합 페이지가 탐색 패널에 표시됩니다.

## 그룹 집합 만들기

그룹 집합을 만들려면 그룹 집합 페이지로 이동하여 그룹을 만드는 것과 동일한 방식으로 그룹 집합을 만듭니다.

1. 서버 관리자로 Tableau Server에 로그인합니다.
2. 그룹 집합 페이지로 이동하여 새 그룹 집합 단추를 클릭합니다.
3. 그룹 집합의 이름을 입력하고 만들기를 클릭합니다.
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/abac_groupset_create.png)
4. 그룹 집합 테이블에서 방금 생성한 그룹 집합의 이름을 클릭하고 그룹 추가 단추를 클릭합니다.
5. 사용 가능한 그룹 목록에서 그룹 집합에 추가하려는 그룹을 선택하고 추가 단추를 클릭합니다.
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/abac_groupset_add_groups.png)

## 그룹 집합에 대한 사용 권한 설정

그룹 집합을 사용하려면 사이트 관리자, 프로젝트 리더 또는 콘텐츠 소유자가 그룹 집합을 사용할 콘텐츠의 사용 권한을 추가하거나 편집해야 합니다.

예를 들어, 'Batters(타자)'라는 통합 문서의 소유자라고 가정하겠습니다. 그룹 집합을 기반으로 사용 권한을 적용하려면 다음을 수행합니다.

1. 통합 문서로 이동하여 동작 메뉴에서 사용 권한을 선택합니다.
2. 사용 권한 대화 상자에서 그룹/사용자 규칙 추가 단추를 클릭하고 다음을 수행합니다.
    1. 텍스트 상자에 'All Contractors(모든 계약자)'와 같은 그룹 집합 이름을 입력합니다.
    2. 템플릿에서 원하는 기능을 선택합니다.
    3. 저장을 클릭합니다.
        
        ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/abac_groupset_permissions.png)

그룹 집합 모델을 사용하여 사용 권한이 적용된 경우, 그룹 집합 내의 _모든_ 그룹에서 멤버십이 있는 사용자에게 영향을 주는 사용 권한이 만들어집니다.

예를 들어 사용자의 지역 그룹 소속에 따라 다양한 통합 문서 뷰에 대한 액세스를 제한할 수 있습니다. 계약자, 계약직 관리자, 정규직 직원, 정규직 관리자 등의 사용자가 이러한 통합 문서 뷰에 액세스한다고 가정해 보겠습니다.

통합 문서를 볼 수 있는 기본 사용 권한이 있는 그룹은 All(전체), North(북부), South(남부), East(동부), West(서부), Full Time(정규직) 및 Manager(관리자)입니다.

- North(북부) 지역 세부 뷰의 경우:
    
    - 사용 권한은 그룹 집합인 North Region(북부 지역)을 기반으로 합니다.
    - 그룹 집합에 있는 그룹: Full Time(정규직), North(북부)
    
    결과: 북부 지역의 정규직 직원과 정규직 관리자만 North Region(북부 지역) 세부 뷰에서 데이터를 볼 수 있습니다.
- All Region(전체 지역) 세부 뷰의 경우:
    
    - 그룹 집합 명칭: Manager(관리자)
    - 그룹 집합에 있는 그룹: All(전체), 관Manager(관리자)
    
    결과: 계약직 관리자와 정규직 관리자만 All Region(전체 지역) 세부 뷰에서 데이터를 볼 수 있습니다.

사용 권한에 대한 자세한 내용은 [관리되는 셀프 서비스에 대해 프로젝트, 그룹, 그룹 집합 및 사용 권한 구성](https://help.tableau.com/current/server-linux/ko-kr/projects_data_gov.htm)을 참조하십시오.