---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94858f1e5105f8b8d108372a6918ee51b83cbbe4c63407e791ae8a09bb23e48e
title: 데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part3.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c634d7df44b1bb5ecfae9eb8e4ae523c673c4932e5caa31810c789670f8c93e0
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

수동 마이그레이션을 실행하는 많은 조직의 경우 사용자(또는 사용자 하위 집합)가 직접 본인에게 익숙한 콘텐츠를 새 Tableau Cloud 사이트로 마이그레이션하는 것이 합리적일 수 있습니다. 이 항목에 설명된 콘텐츠 마이그레이션 단계는 Creator 역할을 포함하여 조직의 사용자가 완료할 수 있습니다.

## 시작하기 전에

콘텐츠 마이그레이션을 시작하기 전에 전체 콘텐츠 목록을 만들고 기존 Tableau Server 환경을 정리하는 것이 가장 좋습니다. [대대적 정리: 오래된 콘텐츠를 보유하고 계십니까?](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm#Cleaning)를 참조하십시오.

**Tableau Server를 계속 켜두십시오!** 마이그레이션 프로세스 중에 모든 콘텐츠 및 비즈니스 프로세스가 Tableau Server 시스템에서 계속 작동하는지 확인하십시오. 콘텐츠와 절차가 Tableau Cloud로 제대로 마이그레이션되었음을 확인하고 검증할 때까지 Tableau Server 환경을 해제하지 마십시오.

## 1단계: 최소 액세스 정책으로 사이트에 대한 프로젝트 만들기

새 Tableau Cloud 사이트는 최소 액세스 정책으로 설정하는 것이 좋습니다. 사용자가 Tableau Cloud에 추가되면 플랫폼의 콘텐츠에 액세스할 수 있다는 사실을 인지하고 있어야 합니다.

시작하기 전에 Tableau에서 사용 권한의 상호 작용 방식과 상속 방식에 대해 설명하는 [빠른 시작: 사용 권한](https://help.tableau.com/current/online/ko-kr/qs_permissions.htm) 과정을 복습 차원에서 검토하는 것이 좋습니다. Tableau Server의 맥락에서 이러한 개념에 익숙하다면 문제가 없습니다. Tableau Cloud 사용 권한은 Server와 동일한 논리를 사용합니다.

최소 액세스 정책으로 프로젝트를 설정하려면 다음 단계를 따르십시오.

1. 추가 프로젝트를 만들기 전에 기본 프로젝트에서 [템플릿 사용 권한](https://help.tableau.com/current/online/ko-kr/permissions_capabilities.htm)을 구성합니다.
2. 모든 사용자 그룹에 대한 사용 권한을 제거합니다. 모든 사용자를 제거하면 콘텐츠에 액세스해야 하는 사용자에 대한 명시적 사용 권한으로 프로젝트가 구성됩니다.
3. [그룹을 만듭니다](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm). 그룹을 사용하면 대규모 조직 및/또는 콘텐츠의 사용 권한 관리가 단순해집니다.

일반 프로젝트 사용 권한 지침에 대한 자세한 내용은 [프로젝트를 사용하여 콘텐츠 액세스 관리](https://help.tableau.com/current/online/ko-kr/projects.htm)를 참조하십시오.

## 2단계: Creator 역할이 있는 사용자 추가

최소 액세스 정책을 구성한 후에는 이제 콘텐츠를 마이그레이션할 사용자를 추가해야 합니다. 콘텐츠를 마이그레이션하는 데 있어서 사용자가 중요하지 않은 경우 나중에 프로세스에서 추가할 수 있습니다. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)을 참조하십시오.

Creator 사용자를 추가하려면 다음 지침을 따르십시오.

- [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm)에서 사이트 역할을 검토하십시오.
- [사용자를 수동으로 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm)하거나 [CSV 파일을 사용해 가져올](https://help.tableau.com/current/online/ko-kr/users_import.htm) 수 있습니다.
- 사용자를 추가하고 사용자의 역할을 설정한 후 이전 단계에서 설정한 적절한 그룹에 사용자를 추가합니다.

## 3단계: 게시된 데이터 원본 마이그레이션

여러 통합 문서에서 게시된 단일 데이터 원본을 사용하는 경우 게시된 데이터 원본을 한 번만 마이그레이션하면 됩니다.

1. Tableau Desktop에서 Tableau Server 환경에 로그인하고 마이그레이션하려는 통합 문서로 이동한 다음 다운로드를 클릭합니다.
2. Tableau Desktop의 데이터 메뉴에서 데이터 원본을 선택하고 로컬 복사본 만들기를 선택한 다음 데이터 원본의 로컬 복사본을 저장합니다.
3. 시트에서 작업하면서 데이터 > 데이터 원본 바꾸기를 선택합니다. 다음 옵션을 입력합니다.
    
    - 현재: 현재 로컬 복사본 바꾸기: 저장한 로컬 복사본
    - 데이터 패널에서 원래 게시된 데이터 원본을 마우스 오른쪽 단추로 클릭한 다음 닫기를 선택합니다.
4. 서버를 선택한 다음 로그아웃을 클릭합니다.
5. 데이터 메뉴에서 데이터 원본을 선택하고 서버에 게시를 선택합니다.
6. Tableau Desktop에서 Tableau Cloud에 로그인한 다음 데이터 원본을 게시합니다.
7. 필요한 경우 Tableau Cloud에서 해당 데이터 원본의 새로 고침을 예약합니다. 자세한 내용은 [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)을 참조하십시오.

새로 게시된 데이터 원본이 통합 문서의 유일한 데이터 원본인 경우 다음 두 단계에 따라 통합 문서도 게시합니다. 통합 문서에 게시된 데이터 원본이 여러 개인 경우 다음 단계로 건너뜁니다.

1. 데이터 원본을 게시할 때 게시된 데이터 원본을 사용하도록 통합 문서 업데이트가 선택되어 있는지 확인합니다.
2. 서버 > 통합 문서 게시를 선택하고 Tableau Cloud에 통합 문서를 게시합니다.

## 4단계: 게시된 데이터 원본이 여러 개 있는 통합 문서 마이그레이션

Tableau Cloud로 마이그레이션하려는 모든 게시된 데이터 원본에 대해 다음 프로세스를 반복합니다.

1. Tableau Desktop에서 Tableau Server 환경에 로그인하고 마이그레이션하려는 게시된 데이터 원본으로 이동한 다음 다운로드를 클릭합니다.
2. 파일이 Tableau Desktop에서 열립니다. Tableau Desktop의 데이터 메뉴에서 데이터 원본을 선택하고 로컬 복사본 만들기를 선택한 다음 데이터 원본의 로컬 복사본을 저장합니다.
3. 데이터 패널에서 원래 게시된 데이터 원본을 마우스 오른쪽 단추로 클릭한 다음 닫기를 선택합니다.
4. 통합 문서의 모든 게시된 데이터 원본에 대해 2~3단계를 반복합니다.
5. 서버를 선택한 다음 로그아웃을 클릭합니다.
6. 시트에서 작업하면서 데이터 > 데이터 원본 바꾸기를 선택합니다. 다음 옵션을 입력합니다.
    
    - 현재: 현재 로컬 복사본
    - 교체: 저장한 로컬 복사본
7. 모든 게시된 데이터 원본을 바꾼 후 선택 > 통합 문서 게시를 선택하여 통합 문서를 Tableau Cloud에 게시합니다.

통합 문서에 있는 내장된 데이터 원본에 Tableau Bridge가 필요한 경우 해당 데이터 원본은 마이그레이션 중에 별도로 게시해야 합니다. [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)를 참조하십시오.

## 5단계: 내장된 데이터 원본이 여러 개 있는 통합 문서 마이그레이션

1. Tableau Desktop에서 Tableau Server 환경에 로그인하고 마이그레이션하려는 통합 문서로 이동한 다음 **다운로드**를 클릭합니다.
2. **서버**를 선택한 다음 **로그아웃**을 클릭합니다.
3. **서버**를 선택한 다음 **로그인**을 클릭하여 Tableau Cloud에 로그인합니다.
4. 내장된 데이터 원본이 자동 새로 고침을 위해 Tableau Bridge를 필요로 하고 **파일 데이터**(예: .cvs 및 .xlsx)인 경우 [온프레미스 데이터 게시(Tableau Cloud만 해당)](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm#publish-onpremises-data-tableau-cloud-only)의 지침을 따릅니다.
5. 데이터 원본이 Tableau Bridge를 필요로 하지 않는 경우 **또는** 파일 데이터가 아닌 경우 **서버 > 통합 문서 게시**를 선택합니다.

## 6단계: Tableau Prep 흐름 마이그레이션

공개적으로 사용 가능한 모든 클라우드 데이터의 경우 Tableau Cloud를 사용하여 쿼리해야 할 수 있습니다. 연결을 사용하도록 설정하려는 경우 [Tableau Cloud에 게시된 클라우드 데이터에 대한 액세스 권한 부여](https://help.tableau.com/current/pro/desktop/ko-kr/publish_tableau_online_ip_authorization.htm)를 참조하십시오.

Tableau Cloud로 마이그레이션하려는 모든 Tableau Prep 흐름에 대해 다음 절차를 반복합니다. [Tableau Prep Builder](https://www.tableau.com/ko-kr/products/prep/download)를 실행하는 컴퓨터에서 이 절차를 실행합니다.

1. Tableau Server 환경에 로그인하고 마이그레이션하려는 흐름으로 이동한 다음 다운로드를 클릭합니다.
2. Tableau Prep Builder에서 흐름이 열립니다.
    1. 흐름이 하나 이상의 게시된 데이터 원본에 연결되면 서버에 로그인하라는 메시지가 자동으로 표시됩니다. 자동으로 메시지가 표시되지 않으면 상단 메뉴에서 서버 > 로그인을 선택하고 Tableau Server에 로그인합니다.
    2. 상단 메뉴로 이동하여 서버를 선택합니다. 서버 URL에 로그인됨을 클릭하고 로그아웃을 클릭합니다.
    3. 흐름이 하나 이상의 게시된 데이터 원본에 연결되면 다음 경고가 표시됩니다.  
        ![](/tableau/current/ko-kr/guides/migration/ko-kr/Img/prep-migrate_583x269.png)
    4. 로그아웃을 클릭합니다.
3. 상단 메뉴로 이동하여 서버 > 로그인 > Tableau Cloud에 대한 빠른 연결을 선택하고 Tableau Cloud에 로그인합니다.
4. 흐름에 게시된 데이터 원본이 전혀 포함되지 않은 경우 다음 단계로 진행합니다. 흐름이 하나 이상의 게시된 데이터 원본에 연결되는 경우 다음을 수행합니다.
    1. 연결 패널을 열고 Tableau Cloud에서 게시된 데이터 원본의 새 버전에 연결합니다.
    2. 새 연결을 끌어 놓아 기존 Tableau Server의 게시된 데이터 원본 입력 단계를 바꿉니다.
    3. 연결 플라이아웃에서 기존 연결을 마우스 오른쪽 단추로 클릭하고 Tableau Server의 게시된 데이터 원본을 삭제합니다.
    4. 흐름에서 연결된 다른 모든 게시된 데이터 원본에 대해 단계를 반복합니다.
5. 흐름이 게시된 데이터 원본으로 출력되는 경우 출력 단계로 이동하여 Tableau Cloud에 새로 게시된 데이터 원본을 참조하도록 업데이트합니다.
    - 흐름이 출력된 다른 모든 게시된 데이터 원본에 대해 단계를 반복합니다.
6. 게시된 모든 데이터 원본이 교체된 후 서버 > 흐름 게시를 선택하거나 오른쪽 상단에 있는 게시 단추를 클릭하여 Tableau Cloud에 흐름을 게시합니다.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. **현재 위치**: 데이터 원본, 통합 문서 및 흐름을 Tableau Cloud로 마이그레이션
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)