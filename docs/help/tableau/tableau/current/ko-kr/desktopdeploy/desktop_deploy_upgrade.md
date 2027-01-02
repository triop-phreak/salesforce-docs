---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be3a3d38b3a0eebe8fd3903ab6dc2b38aff0a293eec70aaa575449ed06ba7c47
title: Tableau Desktop 및 Tableau Prep Builder 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1eb1882f1d20fbd1a444ccad72d202744bda6bfbdaa011770353312faec2a3d
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 및 Tableau Prep Builder 업그레이드

Tableau는 Tableau Desktop, Tableau Prep Builder 및 Tableau Desktop Public Edition의 새 버전을 주기적으로 릴리스합니다. 새 기능과 다른 개선되고 향상된 기능을 활용하려면 최신 버전으로 업그레이드하십시오.

**참고:** Tableau Desktop, Server 및 Prep의 기능을 검색하거나 전체 기능 목록을 통해 현재 버전의 Tableau를 이후 버전과 비교하려면 [Tableau 릴리스 탐색기](https://public.tableau.com/shared/KXH4TC44Z?:display_count=n&:origin=viz_share_link)를 사용하십시오.

## 업그레이드 전

- **조직에 고급 사용자가 있습니까?** 그렇다면 다른 사용자에게 적용하기 전에 고급 사용자가 새 버전을 설치하고 테스트해야 합니다. Tableau는 모든 새 버전을 철처하게 테스트하지만 모든 환경은 고유하기 때문에 테스트 환경을 운영하는 것이 좋습니다.
- **조직이 Tableau Server도 사용합니까?** 서로 다른 버전의 Tableau Desktop에서 그리고 Tableau Desktop, Tableau Server 및 Tableau Cloud 사이에서 파일을 공유하려고 하면 파일 호환성 문제가 발생할 수 있습니다. 설치하려는 Tableau Desktop 버전이 후속 업데이트가 사용 중인 Tableau Server 버전과 호환되는지 확인해야 합니다. 예를 들어 Tableau Server 버전보다 최신인 Tableau Desktop 버전을 사용하는 경우 Tableau Desktop에서 Tableau Server에 게시할 수 없습니다. 자세한 내용은 [Tableau 버전 호환성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_version_compat_top.htm)을 참조하십시오.
- **조직이 모든 통합 문서를 업그레이드할 준비가 되어 있습니까?** 릴리스 업그레이드를 설치한 후 최신 버전에서 열어서 저장한 모든 기존 통합 문서가 업그레이드됩니다. 다음부터는 통합 문서를 다운그레이드하지 않는 한 해당 통합 문서(및 새 버전을 사용하여 만든 모든 새 통합 문서)를 이전 버전의 Tableau Desktop에서 열 수 없습니다. 버전 호환성 및 통합 문서 다운그레이드에 대한 자세한 내용은 [호환성 문제 찾기 및 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_compatibility.htm)을 참조하십시오.
- **Tableau Desktop이 최신 유지 관리 버전을 설치하도록 구성되어 있습니까?** 기본적으로 Tableau Desktop은 관리자가 기능을 사용하지 않도록 설정하지 않는 한 최신 유지 관리 업그레이드(예: 2025.3.3)를 자동으로 설치하도록 구성됩니다.
- **이전 버전을 유지하려고 합니까?** 여러 버전의 Tableau Desktop과 Tableau Prep Builder를 나란히 설치할 수 있습니다. 설치된 항목 중에서 파일 유형 동작, 레지스트리 항목 및 기타 항목 등 각 버전에서 공유되는 항목은 버전이 지정되지 않으므로 설치된 제품의 마지막 버전에 할당됩니다. 한 번에 1개의 Tableau Desktop Public Edition 버전만 설치할 수 있습니다.
- **최신 유지 관리 릴리스 또는 릴리스 업그레이드를 설치하려고 합니까?** Tableau 제품이 항상 동시에 릴리스되는 것은 아닙니다. 새 버전의 Tableau Desktop을 설치할 때는 Tableau Server와 호환되는지 확인해야 합니다. 자세한 내용은 [Tableau 버전 호환성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_version_compat_top.htm#versionDiff)을 참조하십시오.

업그레이드하려면:

- Tableau Desktop 및 Tableau Prep Builder의 경우 유지 관리 또는 업그레이드 릴리스를 다운로드합니다. [다운로드](http://www.tableau.com/ko-kr/support/esdalt) 페이지로 이동하여 최신 릴리스를 확인합니다.
- Tableau Desktop Public Edition의 경우 [Tableau Public](https://www.tableau.com/ko-kr/products/public/download)으로 이동하여 최신 설치 프로그램을 찾습니다.
- [사용자 인터페이스에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm)와 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm)의 설치 지침을 따릅니다.
- 자동 제품 업그레이드의 경우 설치 프로그램이 `Downloads/TableauAutoUpdate` 폴더에 다운로드됩니다. `Downloads` 폴더가 존재하지 않는 경우에는 `TEMP/TableauAutoUpdate` 폴더에 다운로드됩니다.

## 릴리스 업그레이드와 관련하여 알아야 할 사항

최신 릴리스 업그레이드에 추가된 새로운 기능에 대한 자세한 내용은 [Release Navigator](https://public.tableau.com/ko-kr/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z)를 참조하십시오. 모든 Tableau 제품에 대한 릴리스의 보안 문제 해결, 버그 수정 및 기타 세부 정보에 대한 자세한 내용은 [알려진 문제](https://issues.salesforce.com/) 페이지를 참조하십시오.

### 기존 통합 문서 및 데이터 원본 변경 사항(Tableau Desktop만 해당)

Tableau Desktop을 새 릴리스 버전으로 업그레이드하는 경우 이전 버전에서 작업한 책갈피, 통합 문서 및 데이터 원본(컴퓨터의 로컬 Tableau 리포지토리에 있음)을 새 버전에서 계속 사용할 수 있습니다. Tableau 리포지토리에 대한 자세한 내용은 Tableau Desktop 도움말에서 [파일 및 폴더](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#environ_filesandfolders.htm)를 참조하십시오. Tableau Desktop의 새 버전을 시작하면 모든 최근 통합 문서, 최근 연결 목록 및 더 알아보기 창에서 수행한 모든 사용자 지정을 자동으로 가져옵니다.

업그레이드한 Tableau Desktop 버전에서 통합 문서 또는 데이터 원본을 열고 저장한 후에는 더 이상 이전 버전에서 열 수 없습니다. 통합 문서를 열려면 통합 문서를 다운그레이드해야 합니다.

**참고:** Tableau Software Beta 프로그램에 참여한 경우 Tableau 리포지토리의 베타 버전을 사용할 수도 있습니다. 베타 리포지토리는 새 주 버전을 설치한 후에도 계속 존재하지만 Tableau Desktop은 더 이상 베타 리포지토리를 사용하지 않습니다. 새 릴리스 버전에서 베타 통합 문서에 액세스할 수 있도록 베타 리포지토리의 통합 문서를 새 리포지토리로 복사합니다.

### 샘플 데이터 원본 및 액셀러레이터 통합 문서에 대한 변경

릴리스 업그레이드를 적용하면 수정 후 대체 위치에 저장하지 않은 이전 샘플 데이터 원본 또는 액셀러레이터가 새 샘플 데이터 원본과 액셀러레이터 통합 문서로 바뀝니다. (버전 2022.2 이전에서는 이 액셀러레이터를 샘플 통합 문서라고 했습니다.) 수정된 데이터 원본과 통합 문서는 유지되며 동일한 새 샘플 데이터 원본 또는 액셀러레이터가 설치되지 않습니다. 또한 사례마다 결과가 다릅니다. 예를 들어 샘플 – 슈퍼스토어 데이터 원본을 수정했지만 다른 샘플 데이터 원본 또는 액셀러레이터는 수정하지 않은 경우 설치 프로그램은 다른 모든 샘플 데이터 원본 또는 액셀러레이터를 바꾸지만 샘플 – 슈퍼스토어 데이터 원본은 바꾸지 않습니다.

### 동일한 컴퓨터에 릴리스 버전 업그레이드 설치

일반적으로 이전 릴리스 버전을 실행한 동일한 컴퓨터에서 새 릴리스 버전 번호로 업그레이드합니다. 새 버전을 설치하기 전에 이전 버전을 제거할 필요가 없습니다.

Tableau Desktop과 Tableau Prep Builder의 여러 릴리스 업그레이드 버전을 동일한 컴퓨터에 설치할 수 있습니다. 최신 버전이 포함된 유지 관리 버전을 업그레이드하면 이전 버전을 덮어씁니다.

업그레이드 버전이 현재 버전을 덮어쓸지 여부를 확인하려면 제품의 버전 번호를 살펴보면 됩니다. 다음 예제에서는 업그레이드가 현재 설치된 제품 버전을 덮어쓰는지 여부를 보여 줍니다.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>현재 버전</td><td>업그레이드 버전</td><td>덮어써짐 여부</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>아니요</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>예</td></tr></tbody></table>

한 동안 최신 버전을 사용하여 모든 통합 문서 또는 흐름을 업그레이드한 후에는 혼란을 방지하기 위해 이전 버전을 제거하는 것이 좋습니다.

### 서로 다른 컴퓨터에 릴리스 버전 업그레이드 설치

이전 버전이 설치되어 있는 컴퓨터와 다른 컴퓨터에서 Tableau Desktop 또는 Tableau Prep Builder의 릴리스 버전 업그레이드를 설치하는 경우 먼저 원래 컴퓨터에서 Tableau Desktop 또는 Tableau Prep Builder의 제품 키를 비활성화해야 합니다. 그런 다음 해당 제품 키를 사용하여 새 컴퓨터에서 Tableau Desktop을 활성화할 수 있습니다. 라이선스를 이전하기 전에는 새 버전을 사용할 수 없습니다. 이 작업을 수행하려면 [제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)를 참조하십시오.

Tableau Cloud이 있는 환경 또는 로그인 기반 라이선스 관리가 사용되는 Tableau Server 환경에서 Tableau Desktop 또는 Tableau Prep Builder 릴리스 버전 업그레이드를 설치하는 경우 새로 설치한 Tableau Desktop 또는 Tableau Prep Builder를 활성화하려면 로그인하기만 하면 됩니다. 이전 버전을 비활성화할 필요가 없습니다. 사용되지 않는 이전 버전은 로그인 기반 라이선스 관리에서 자동으로 회수합니다. 자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server/ko-kr/license_lblm.htm)를 참조하십시오.

> [!IMPORTANT]
> 
> **중요**: Tableau Prep Builder는 Tableau Desktop과 함께 작동하도록 설계되었습니다. Tableau Desktop과 동일한 시스템에 Tableau Prep Builder를 설치하는 것이 좋습니다.

### 통합 문서 테마 업데이트(Tableau Desktop만 해당)

이전 버전의 Tableau를 업그레이드하고 기본 테마를 사용하는 통합 문서를 열면 통합 문서에 자동으로 모든 테마 업데이트가 적용됩니다. 통합 문서가 기본값 이외의 테마로 설정되어 있는 경우 해당 설정이 유지됩니다. 반대로, 통합 문서의 테마를 기본값에서 이전 버전의 다른 테마로 변경할 수도 있습니다. 자세한 내용은 Tableau 도움말의 [통합 문서 수준에서 서식 변경](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#formatting_workbook.htm)을 참조하십시오.

### 사용자 지정 지오코딩 업데이트(Tableau Desktop만 해당)

업그레이드한 후 Tableau에서 모든 지오코딩 데이터 수정 사항을 활용할 수 있도록 사용자 지정 지오코딩을 새로 고치는 것이 좋습니다. 자세한 내용은 [데이터 통합 및 사용자 지정 지오코딩](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#maps_customgeocode_datablend.htm)(Tableau 도움말)을 참조하십시오.

## 유지 관리 업그레이드와 관련하여 알아야 할 사항(Tableau Desktop만 해당)

소수점(유지 관리) 릴리스를 통해 최신 기능, 보안 문제 해결 및 수정 사항을 적용하여 Tableau Desktop 복사본을 최신 상태로 유지할 수 있습니다. 기본적으로 Tableau Desktop은 자동 제품 업데이트라는 기능을 사용하여 자동으로 소수점 릴리스를 설치하도록 구성됩니다. 소수점 릴리스를 사용할 수 있게 된 후 처음으로 Tableau Desktop을 시작하면 Tableau Desktop을 종료한 후 소수점 릴리스를 다운로드하는 옵션이 나타납니다. 업데이트를 연기하거나 건너뛰도록 선택할 수 있습니다. (제품 업데이트 기능은 주 업그레이드를 자동으로 설치하지 않습니다.)

또한 언제라도 도움말 메뉴에서 제품 업데이트 확인을 선택하여 제품 업데이트를 확인할 수 있습니다. 새 유지 관리 버전을 사용할 수 있으면 최신 버전을 다운로드하여 설치하는 옵션이 나타납니다.

**참고:** 관리자가 자동 제품 업데이트 및 제품 업데이트 확인 기능을 해제한 경우 이 기능을 사용할 수 없습니다.

### 기존 통합 문서 및 데이터 원본 변경 사항(Tableau Desktop만 해당)

소수점 릴리스에는 통합 문서, 데이터 원본 및 Tableau 리포지토리의 기타 파일에 대한 변경 사항이 없으며 Tableau Desktop의 모든 항목이 이전과 같은 모양으로 유지됩니다. 한 가지 예외는 Tableau가 유지 관리 릴리스에서 새 데이터 원본 커넥터를 사용 가능하게 만들 수 있다는 것입니다.

모든 소수점 릴리스의 개별적인 보안 문제 해결, 버그 픽스 및 기타 변경 사항에 대한 자세한 내용은 [릴리스 정보](http://www.tableau.com/ko-kr/support/releases) 페이지를 참조하십시오. 또 다른 리소스는 제품 유지 관리에 대한 기본적인 정보를 제공하는 [Subscription and Maintenance Policy](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf)(구독 및 유지 관리 정책)입니다.

### 유지 관리 릴리스가 자동으로 설치되지 않는 경우(Tableau Desktop만 해당)

유지 관리 업데이트가 컴퓨터에 설치되지 않는 경우 Tableau 복사본에 자동 업데이트가 구성되어 있지 않거나 업데이트에 문제가 있는 것입니다. 자세한 내용은 이 가이드의 문제 해결 문서에서 [유지 관리 업데이트 문제 해결(Tableau Desktop만 해당)](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot.htm#Maintenance_updates) 섹션을 참조하십시오.

Tableau Desktop에서 제품 업데이트를 설정하거나 해제할 수 있습니다.

- 도움말 > 설정 및 성능 > 자동 제품 업데이트 사용을 선택합니다.

이 옵션은 제품 설치 중에 제품 업데이트를 사용하도록 설정한 경우에만 사용할 수 있습니다. 설치 중에 이 기능을 사용하지 않도록 설정한 경우 이 메뉴 항목도 사용할 수 없습니다.