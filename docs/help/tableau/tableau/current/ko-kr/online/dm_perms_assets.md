---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bda6ba8d440bea6c3bcc398e7b09ed51d9a5ec93e5cc90f2a8af9b7d7881506f
title: 외부 자산의 사용 권한 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dm_perms_assets.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dm_perms_assets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b6b55d23ea1c3a07cdfa0997455fedda48c987388274d528a8b267ead63b03d
description: Manage permissions for external assets indexed by Tableau Catalog.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 외부 자산의 사용 권한 관리

Tableau Cloud 및 Tableau Server는 게시된 콘텐츠를 액세스하고 관리할 수 있는 공간을 제공합니다.Tableau Cloud 또는 Tableau Server에 Data Management 라이선스가 부여된 경우 Tableau Catalog에 액세스할 수 있습니다.Tableau Catalog는 사이트 전체에 걸쳐 보완적인 공간과 기능 집합을 추가하여 사이트에 게시된 콘텐츠에 사용되는 외부 자산의 메타데이터와 계보를 추적하고 관리합니다.

## Tableau Catalog의 콘텐츠 및 자산 인덱싱

Catalog는 Tableau Cloud 또는 Tableau Server에 게시된 콘텐츠의 메타데이터를 검색, 추적 및 저장합니다.

Catalog는 다음과 같은 항목에 대한 메타데이터를 인덱싱합니다.

- **Tableau 콘텐츠:** 통합 문서, 데이터 원본, 흐름, 프로젝트, 메트릭, 가상 연결, 가상 연결 테이블, 사용자 및 사이트.(레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.)
- **외부 자산:** Tableau 콘텐츠와 연관된 데이터베이스(데이터 파일 포함) 및 테이블(테이블 형식 개체 포함).
    
    Catalog는 Tableau 환경 외부에서 제공되는 외부 자산의 메타데이터를 분류합니다.외부 자산은 데이터베이스 서버나 로컬 .json 파일과 같은 매우 다양한 형식으로 저장될 수 있습니다.
    
    Catalog는 외부 데이터의 메타데이터만 추적하며 다른 형식의 기초 데이터(원시 또는 집계 데이터)는 추적하지 않습니다.

Catalog 메타데이터에는 다음이 포함됩니다. 

- 항목 간의 **계보 정보** 또는 관계.예를 들어 Sales 테이블은 Superstore 데이터 원본과 Superstore Sample 통합 문서 모두와 관계가 있습니다.
- **스키마 정보**.몇 가지 예는 다음과 같습니다.
    - 테이블 이름, 열 이름 및 열 유형.예를 들어 Table A에는 열 A, B 및 C가 포함되어 있고 이러한 열의 유형은 각각 INT, VARCHAR 및 VARCHAR입니다.
    - 데이터베이스 이름 및 서버 위치.예를 들어 Database\_1은 http://example.net에 위치한 SQL Server 데이터베이스입니다.
    - 데이터 원본 이름과 데이터 원본에 포함된 필드의 이름 및 유형.예를 들어 Superstore 데이터 원본에는 AA, BB 및 CC 필드가 있습니다.CC 필드는 AA 필드 및 BB 필드를 모두 참조하는 계산된 필드입니다.
- **사용자가 조정**, 추가 또는 관리하는 정보.예를 들어 항목 설명, 인증, 사용자 연락처, 데이터 품질 경고 등이 여기에 포함됩니다.

### Tableau Catalog 작동 방식

Tableau Catalog는 계보 및 스키마 메타데이터를 추적하기 위해 Tableau Cloud 또는 Tableau Server에 게시된 모든 콘텐츠를 인덱싱합니다.예를 들어 메타데이터는 통합 문서, 패키지 통합 문서, 데이터 원본 및 Tableau Server 또는 Tableau Cloud 리포지토리에서 제공됩니다.

인덱싱 프로세스의 일부로, 게시된 콘텐츠에 사용되는 외부 자산(데이터베이스, 테이블 및 기타 개체)에 대한 계보 및 스키마 메타데이터도 인덱싱됩니다.

Catalog에서 자산 메타데이터를 인덱싱한 후 Tableau Cloud 또는 Tableau Server를 사용하여 해당 메타데이터에 액세스할 수 있습니다.인덱싱된 메타데이터는 Tableau Metadata API 및 Tableau REST API에서도 액세스할 수 있습니다.메타데이터 API 및 REST API 메타데이터 메서드에 대한 자세한 내용은 [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html) 및 [Tableau REST API 메타데이터 메서드](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm)를 참조하십시오.

**참고:** Tableau Cloud에서 Tableau Metadata API에 액세스하려면 Data Management가 필요하지만 Tableau Server에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 Data Management 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.

## 메타데이터에 대한 사용 권한

사용 권한은 외부 자산을 보고 관리할 수 있는 사용자와 계보를 통해 표시되는 메타데이터를 제어합니다.

### 메타데이터 액세스

Catalog(또는 Metadata API)를 통해 메타데이터에 액세스하는 데 사용되는 사용 권한은 외부 자산에 부여되는 계보 및 기능을 통해 노출될 수 있는 민감한 데이터에 대한 몇 가지 추가 고려 사항이 있다는 것을 제외하면 Tableau Cloud 또는 Tableau Server를 통해 콘텐츠에 액세스하기 위한 사용 권한과 유사하게 작동합니다.

#### Tableau 콘텐츠에 대한 사용 권한

Catalog는 기존의 Tableau 콘텐츠에 이미 있는 보기 및 관리 기능을 사용하여 Tableau 콘텐츠에서 사용자가 보고 관리할 수 있는 메타데이터를 제어합니다.이러한 기능에 대한 보다 일반적인 정보는 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#permissioncapabilities)을 참조하십시오.

#### _파생된 사용 권한_을 사용하는 외부 자산에 대한 사용 권한

Tableau Cloud 또는 Tableau Server에 Data Management 라이선스가 부여된 경우 기본적으로 Catalog는 _파생된 사용 권한_을 사용하여 사용자에게 자동으로 외부 자산에 대한 기능을 부여합니다.파생된 사용 권한은 연관된 Tableau 콘텐츠에서 파생된 외부 자산에 대한 사용 권한입니다.

보기 기능:

- 통합 문서, 데이터 원본 또는 흐름의 소유자인 경우 해당 통합 문서, 데이터 원본 또는 흐름에 _직접_ 사용된 데이터베이스 및 테이블 메타데이터를 볼 수 있습니다.[계보 관련 추가 참고 사항](#addnotes)을 참조하십시오.
- 프로젝트 소유자 또는 프로젝트 리더인 경우 프로젝트에 게시된 콘텐츠에 사용된 모든 데이터베이스 및 테이블 메타데이터를 볼 수 있습니다.
- 내장된 파일은 외부 자산(데이터베이스 또는 테이블)의 파생된 사용 권한이 아닌 원본 콘텐츠(예: 통합 문서, 데이터 원본 또는 흐름)의 사용 권한을 사용합니다.예를 들어 내장된 파일이 있는 통합 문서를 볼 수 있는 경우 해당 통합 문서에서 사용하는 메타데이터와 내장된 파일을 볼 수 있습니다.

덮어쓰기 및 사용 권한 설정 기능:

- 흐름의 소유자인 경우 흐름 출력에 사용된 데이터베이스 및 테이블 메타데이터에 대한 사용 권한을 편집하고 관리할 수 있습니다.

**참고:** 흐름의 경우, 위에서 언급한 기능은 흐름의 현재 소유자 계정 아래에서 한 번 이상 성공적으로 실행된 후에만 적용됩니다.

**사용 권한 확인**

관리자 또는 자산의 사용 권한을 설정할 수 있는 기능이 지정된 사람은 아래 단계에 따라 파생된 사용 권한을 갖는 사용자를 확인할 수 있습니다.

1. Tableau Cloud 또는 Tableau Server에 로그인합니다.
2. 왼쪽 탐색 패널에서 외부 자산을 클릭합니다.
3. 드롭다운 메뉴에서 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다.  
    **참고:** .json 또는 .csv 파일과 같은 로컬 파일은 데이터베이스 아래에 외부 자산으로 그룹화됩니다.
4. 사용 권한을 수정할 데이터베이스 또는 테이블 옆에 있는 확인란을 선택한 다음 작업 > 사용 권한을 선택합니다.
5. 사용 권한 대화 상자에서 + 그룹/사용자 규칙 추가를 클릭하고 입력을 시작하여 그룹 또는 사용자를 검색합니다.
6. 사용 권한 규칙에서 그룹 이름 또는 사용자 이름을 클릭하고 아래에 표시되는 유효 사용 권한을 확인하여 사용 권한의 유효성을 확인합니다.
    
    ![사용자의 유효 사용 권한을 보여주는 사용 권한 대화 상자](/tableau/current/ko-kr/online/ko-kr/Img/dm_perms_derived.png)

**외부 자산에 대한 파생된 사용 권한의 우선 순위**

Tableau Cloud 사이트 또는 Tableau Server에 파생된 사용 권한이 구성된 경우 외부 자산에 대한 각 사용자의 액세스 수준은 연결된 Tableau 콘텐츠와 Tableau가 콘텐츠에 대해 사용하는 규칙의 우선 순위에 따라 달라집니다.

Tableau는 아래 규칙을 따르며, 현재 규칙이 "거부"로 평가된 경우에만 다음 규칙을 계속 처리합니다."허용"으로 평가되는 규칙이 있으면 해당 기능이 허용되고 평가가 중지됩니다.이 규칙 목록은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#EvaluatePermRules)을 기반으로 합니다.

보기 기능의 경우:

1. 관리 역할
2. 라이선스
3. 프로젝트 리더(Tableau 콘텐츠)
4. 프로젝트 소유자(Tableau 콘텐츠)
5. 콘텐츠 소유자(Tableau 콘텐츠)
6. _파생된 사용 권한_(외부 자산 및 보기 기능에만 적용)
    1. 관리 역할
    2. 라이선스
    3. 프로젝트 리더(외부 자산)
    4. 프로젝트 소유자(외부 자산)
    5. 콘텐츠 소유자(외부 자산)
7. 명시적 사용 권한

덮어쓰기 및 사용 권한 설정 기능의 경우: 

1. 관리 역할
2. 라이선스
3. 프로젝트 리더(Tableau 콘텐츠)
4. 프로젝트 소유자(Tableau 콘텐츠)
5. 콘텐츠 소유자(Tableau 콘텐츠)
6. 명시적 사용 권한(Tableau 콘텐츠)
7. _파생된 사용 권한_(외부 자산과 흐름 출력의 덮어쓰기 및 사용 권한 설정 기능에만 적용)
    1. 관리 역할
    2. 라이선스
    3. 프로젝트 리더(외부 자산)
    4. 프로젝트 소유자(외부 자산)
    5. 콘텐츠 소유자(외부 자산)

**파생된 사용 권한 해제**

관리자는 데이터베이스 및 테이블에 대한 명시적 사용 권한을 수동으로 부여하려는 경우 사이트의 파생된 사용 권한 기본 설정을 해제할 수 있습니다.

1. Tableau Cloud 또는 Tableau Server에 관리자로 로그인합니다.
2. 왼쪽 탐색 패널에서 설정을 클릭합니다.
3. 일반 탭의 데이터베이스 및 테이블 관련 메타데이터에 대한 자동 액세스 아래에서 자동으로 권한이 있는 사용자에게 데이터베이스 및 테이블 관련 메타데이터에 대한 액세스 권한 부여 확인란의 선택을 취소합니다.
    
    **참고:** 파생된 사용 권한을 통해 사용자가 볼 수 있는 데이터베이스 및 테이블에 대한 데이터 품질 경고 메시지는 이 확인란이 선택되지 않은 경우에도 해당 사용자에게 표시됩니다.

### 개별 외부 자산에 대한 사용 권한 설정

추가 사용자에게 외부 자산을 보고, 편집하고(덮어쓰고), 관리할 수 있는 사용 권한을 부여하기 위해 관리자는 사용자 또는 그룹의 개별 데이터베이스 또는 테이블에서 이러한 기능을 명시적으로 부여할 수 있습니다.

Tableau Server 2022.3 및 Tableau Cloud 2022년 9월 버전부터 프로젝트의 외부 자산을 구성할 수 있습니다.외부 자산에 대한 사용 권한 상속은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#permissionfundamentals) 항목에 설명된 대로 Tableau에 콘텐츠에 대한 사용 권한 상속과 동일한 방식으로 작동하므로 사용 권한 관리를 단순화할 수 있습니다.

**사용 권한 기능 요약**

다음 표에서는 외부 자산에 대해 설정할 수 있는 기능을 보여 줍니다.

<table class="table--plain"><colgroup><col style="width: 25%;"><col><col style="width: 25%;"></colgroup><tbody><tr><th>기능</th><th>설명</th><th>템플릿</th></tr><tr><td><p><img src="https://help.tableau.com/current/online/ko-kr/Img/perms_view_icon.png" alt="보기 아이콘입니다.">보기<br></p></td><td><p>데이터베이스 또는 테이블 자산을 봅니다.</p></td><td>보기</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/ko-kr/Img/perms_save_icon.png" alt="저장 아이콘입니다.">덮어쓰기</p></td><td><p>데이터베이스 또는 테이블 자산에 대한 데이터 품질 경고 및 설명을 추가하거나 편집합니다.버전 2020.1 이전에는 덮어쓰기 기능을 저장이라고 했습니다.</p></td><td>게시</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/ko-kr/Img/perms_move_icon.png" alt="이동 아이콘입니다.">이동</p></td><td>데이터베이스 또는 테이블 자산을 이동합니다.</td><td>관리</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/ko-kr/Img/perms_setperms_icon.png" alt="사용 권한 설정 아이콘입니다.">사용 권한 설정</p></td><td><p>데이터베이스 또는 테이블 자산에 대한 사용 권한을 부여하거나 거부합니다.</p></td><td>관리</td></tr></tbody></table>

**데이터베이스 또는 테이블에 대한 사용 권한 설정**

데이터베이스 또는 테이블에 대한 사용 권한을 설정하려면 다음 절차에 따르십시오.

1. Tableau Cloud 또는 Tableau Server에 관리자 또는 “사용 권한 설정” 기능이 부여된 사용자로 로그인합니다.
2. 데이터베이스 또는 테이블을 찾습니다.데이터베이스 또는 테이블의 현재 위치를 알고 있는 경우 탐색(Tableau Server 2022.3 및 Tableau Cloud 2022년 9월)을 통해 이 작업을 수행하거나 외부 자산을 통해 모든 데이터베이스, 테이블 및 파일의 목록을 볼 수 있습니다.
    
    - 탐색 - 왼쪽 탐색 패널에서 탐색을 클릭하고 데이터베이스 또는 테이블이 있는 프로젝트를 찾습니다.
    - 외부 자산 - 왼쪽 탐색 패널에서 외부 자산을 클릭합니다.드롭다운 메뉴에서 데이터베이스 및 파일 또는 테이블 및 개체를 선택합니다. 참고: .json 또는 .csv 파일과 같은 로컬 파일은 데이터베이스 아래에 외부 자산으로 그룹화됩니다.
3. 사용 권한을 수정할 데이터베이스 또는 테이블 옆에 있는 확인란을 선택한 다음 작업 > 사용 권한을 선택합니다.
4. 사용 권한 대화 상자에서 + 그룹/사용자 규칙 추가를 클릭하고 입력을 시작하여 그룹 또는 사용자를 검색합니다.
5. 그룹 또는 사용자의 초기 기능 집합에 적용할 사용 권한 역할 템플릿을 선택한 다음 저장을 클릭합니다.사용 가능한 템플릿은 보기, 게시, 관리, 없음 및 거부됨입니다.
6. 규칙을 추가로 사용자 지정하려면 규칙에서 기능을 클릭하고 허용됨 또는 거부됨으로 설정하거나 지정되지 않음 상태로 둡니다.마쳤으면 저장을 클릭합니다.
7. 다른 그룹 또는 사용자에게 필요한 추가 규칙을 구성합니다.
8. 사용 권한 규칙에서 그룹 이름 또는 사용자 이름을 클릭하고 아래에 표시되는 유효 사용 권한을 확인하여 사용 권한의 유효성을 확인합니다.
    
    ![AdventureWorks 데이터베이스에 대한 사용자 권한](/tableau/current/ko-kr/online/ko-kr/Img/dm_perms_set.png)

**프로젝트에 없는 외부 자산**

몇 가지 시나리오의 경우 외부 자산이 프로젝트에 없습니다.

- 외부 자산 기본 프로젝트가 존재하기 전(Tableau Cloud 2022년 12월/Server 2023.1)에 Catalog에서 검색된 외부 자산은 그 이후에 프로젝트로 이동하지 않는 한 프로젝트에 포함되지 않습니다.
- 외부 자산 기본 프로젝트가 존재하기 전(Tableau Cloud 2022년 12월/Server 2023.1)에 프로젝트가 삭제된 외부 자산은 그 이후에 프로젝트로 이동하지 않는 한 프로젝트에 포함되지 않습니다.
- Tableau Server 2022.1 이하에서는 외부 자산을 프로젝트로 전혀 이동할 수 없습니다.

외부 자산이 프로젝트에 없는 경우 외부 자산에 대한 사용 권한은 Tableau Server 2022.1 및 Tableau Cloud 2022년 6월 이하 버전과 마찬가지로 작동합니다.즉, 데이터베이스 및 테이블 사용 권한은 프로젝트의 콘텐츠와 독립적으로 제어되며 테이블 사용 권한은 데이터베이스 사용 권한을 통해 관리할 수 있습니다.사용 권한이 이런 방식으로 데이터베이스 수준에서 설정된 경우 해당 사용 권한은 해당 데이터베이스에서 새로 검색 및 인덱싱된 모든 하위 테이블에 대한 템플릿 역할을 할 수 있습니다.또한 하위 테이블이 항상 데이터베이스 수준에서 설정된 사용 권한을 사용하도록 데이터베이스 사용 권한을 잠글 수 있습니다.

참고: 데이터베이스가 프로젝트에 있는 경우에는 데이터베이스에 대한 사용 권한을 잠그거나 잠금 해제할 수 없습니다.

데이터베이스에 대한 사용 권한을 잠그거나 잠금 해제하려면 다음 절차를 따르십시오.

1. Tableau Cloud 또는 Tableau Server에 관리자 또는 “사용 권한 설정” 기능이 부여된 사용자로 로그인합니다.
2. 왼쪽 탐색 패널에서 외부 자산을 클릭합니다.기본적으로 외부 자산 페이지에는 데이터베이스 및 파일 목록이 표시됩니다.
3. 사용 권한을 잠그려는 데이터베이스 옆에 있는 확인란을 선택하고 동작 > 사용 권한을 선택한 다음 테이블 사용 권한 편집 링크를 클릭합니다.
4. 데이터베이스의 테이블 사용 권한 대화 상자에서 잠김을 선택하고 저장을 클릭합니다.
5. 사용 권한 잠금을 해제하려면 편집을 다시 클릭하고 사용자 지정을 선택합니다.

### 계보 정보 액세스

Catalog(및 Metadata API)는 Tableau Cloud 또는 Tableau Server의 Tableau 콘텐츠 및 외부 자산에서 _계보_라고도 하는 관계 및 종속 메타데이터를 노출할 수 있습니다.계보는 세 가지 기본 정보를 표시합니다.

- 항목이 직접 또는 간접적으로 서로 연관되는 방식
- 서로 연관되는 항목의 수
- 적절한 사용 권한이 있는 경우 계보의 항목에 대한 민감한 정보 표시

**민감한 계보 데이터**

경우에 따라 계보에는 데이터 품질 경고 메시지, 콘텐츠 또는 자산 이름이나 관련 항목 및 메타데이터와 같은 민감한 데이터가 포함될 수 있습니다.

기본적으로 전체 계보 정보는 모든 사용자에게 표시되지만 포함된 민감한 데이터는 적절한 보기 기능이 없는 특정 사용자에게 차단됩니다.민감한 데이터 차단의 개념을 난독화라고 합니다.

난독화를 사용하면 계보의 모든 메타데이터를 표시하면서 적절한 보기 기능이 없는 특정 사용자로부터 민감한 데이터를 차단할 수 있습니다.이 기본값은 전체 영향 분석에 의존하는 워크플로우를 사용할 수 있게 합니다.

조직이 계보의 민감한 데이터를 난독화하는 것으로 충분하지 않은 경우 민감한 데이터를 포함한 계보의 특정 부분을 필터링할 수 있습니다.

필터링은 민감한 데이터에 대한 적절한 보기 기능이 없는 특정 사용자에게 계보의 특정 부분(및 데이터 세부 정보와 같은 계보 관련 영역)을 생략합니다.필터링은 계보의 일부를 생략하기 때문에 전체 영향 분석에 의존하는 워크플로우를 사용할 수 없게 만듭니다.

민감한 데이터를 처리하는 방식을 변경하려면 다음을 수행합니다.

1. Tableau Cloud 또는 Tableau Server에 관리자로 로그인합니다.
2. 왼쪽 탐색 패널에서 설정을 클릭합니다.
3. 일반 탭의 민감한 계보 정보에서 Tableau Cloud 사이트 또는 Tableau Server의 모든 사용자에 대해 계보 정보를 가장 잘 처리하는 라디오 버튼을 선택합니다.

**계보 관련 추가 참고 사항**

- **사용자에게 관련 자산에 대한 보기 기능이 있는 경우** 자산 및 콘텐츠가 서로 관련된 시기와 대상을 볼 수 있으며 자산 및 콘텐츠의 민감한 메타데이터를 볼 수 있습니다.
    
    예를 들어 평가 중인 자산의 다운스트림 통합 문서 계보에서 1) 관련 업스트림 데이터베이스 및 테이블의 이름, 데이터 품질 경고 및 총 수와 2) 다운스트림 통합 문서의 결합된 시트 수(표시되는 시트 및 숨겨진 시트)를 볼 수 있습니다.
- **사용자에게 관련 자산에 대한 보기 기능 _없는_ 경우** 항상 자산이 서로 관련된 시기를 볼 수 있습니다.
    
    예를 들어 1) 계보에 관련 업스트림 데이터베이스 및 테이블이 존재하는지 여부와 2) 평가하려는 자산과 관련된 총 데이터베이스 수 또는 총 테이블 수를 확인할 수 있습니다.
    
    그러나 자산에 대한 보기 기능이 없으면 해당 자산과 관련된 메타데이터를 볼 수 없습니다.제한된 사용 권한 또는 개인 공간에 있는 자산으로 인해 메타데이터가 차단되면 필요한 사용 권한이 표시됩니다.
    
    ![사용 권한이 필요한 자산의 예](/tableau/current/ko-kr/online/ko-kr/Img/dm_perms_required_related.png)
- **사용자에게 관련 자산에 대한 보기 기능이 _없는_ 경우** 항상 자산이 인증되었는지 여부를 볼 수 있습니다.
    
    그러나 보기 기능이 없는 경우에는 관련 데이터베이스 및 테이블의 이름과 같이 인증과 관련된 민감한 정보를 볼 수 없습니다.제한된 사용 권한 또는 개인 공간에 있는 자산으로 인해 메타데이터가 차단되면 **필요한 사용 권한**이 표시됩니다.
    
    ![사용 권한이 필요한 자산의 예](/tableau/current/ko-kr/online/ko-kr/Img/dm_perms_required_cert_message.png)
    
    계보에 대한 자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm)을 참조하십시오.

**계보 데이터를 통해 검색 가능한 태그에 대한 추가 참고 사항**

Tableau 콘텐츠 외에도 외부 자산에 태그를 지정할 수 있습니다.태그는 항상 표시되지만 계보 데이터를 통해 표시되는 태그가 지정된 항목은 이 항목의 앞부분에서 설명한 것처럼 난독화(기본값)되거나 필터링될 수 있습니다.

태그가 지정된 항목이 난독화된 경우:

- **태그가 지정된 항목에 대한 보기 기능이 있는 경우** 태그가 지정된 항목과 관련 태그가 지정된 항목 및 모든 메타데이터를 볼 수 있습니다.
- **태그가 지정된 항목에 대한 보기 기능이 없는 경우**:
    
    - 태그가 지정된 항목과 관련 태그가 지정된 항목의 유형을 볼 수 있지만 항목의 민감한 메타데이터는 볼 수 없습니다.예를 들어 태그 필터를 사용하여 "Noteworthy" 태그가 있는 항목을 확인한다고 가정합니다."Noteworthy" 태그가 지정된 데이터베이스 항목이 있다는 것은 알 수 있지만 태그가 지정된 데이터베이스의 이름은 볼 수 없습니다.
    - 관련 태그가 지정된 항목이 몇 개 있는지 확인할 수 있습니다.예를 들어 "Noteworthy"에 대해 태그 쿼리를 수행한다고 가정합니다.이 쿼리는 태그가 지정된 5개의 데이터베이스를 반환합니다.

태그가 지정된 항목이 필터링될 때 표시되는 태그가 지정된 항목과 관련 태그가 지정된 항목은 보기 기능이 있는 항목으로만 제한됩니다.

태그에 대한 자세한 내용은 Tableau 사용자 도움말에서 [태그가 지정된 항목](https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm)을 참조하십시오.

자산 결과와 콘텐츠 결과 사이의 잠재적 불일치

Catalog는 계보 정보를 표시할 때 Tableau 콘텐츠와 외부 자산에 대한 정보를 제공합니다.Catalog 계보는 항상 연결된 항목의 정확한 수 또는 결과를 보여 줍니다.그러나 사이트의 다른 영역에서는 표시되는 항목 수가 더 적을 수 있습니다.이는 보기 기능 때문일 수 있습니다.Catalog 외부에는 사용 권한이 허용하는 콘텐츠만 표시됩니다.

예를 들어 Superstore 데이터 원본을 보고 있다고 가정합니다.Superstore 데이터 원본의 계보는 데이터 원본이 연결되는 업스트림 기초 테이블 수와 데이터 원본에 의존하는 다운스트림 통합 문서 수를 보여 줍니다.그러나 이러한 모든 다운스트림 통합 문서를 볼 수 있는 사용 권한이 없을 수도 있으므로 Catalog 계보의 관련 통합 문서 수(실제 총계)가 연결된 통합 문서 탭의 통합 문서 수(보기 권한이 있는 항목)보다 클 수 있습니다.

사용 권한과 관련이 없는 다른 이유로 인해 자산 수와 콘텐츠 수 간의 불일치가 발생할 수 있습니다.자세한 내용은 [계보를 사용한 영향 분석](https://help.tableau.com/current/online/ko-kr/dm_lineage.htm)을 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

다음 정보는 이 항목에 설명되어 있는 작업을 수행할 수 있는 사용자의 유형을 요약하여 보여 줍니다.

Tableau Cloud 사이트 또는 Tableau Server 관리자

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th>기능</th><th>요구 사항</th></tr></thead><tbody><tr><td rowspan="6"><b>라이선스</b></td><td>자산 및 해당 메타데이터 보기</td><td>없음</td></tr><tr><td>자산 및 해당 메타데이터 편집</td><td>없음</td></tr><tr><td>자산 및 해당 메타데이터에 대한 사용 권한 변경</td><td>없음</td></tr><tr><td>사용자에게 자산 및 해당 메타데이터 보기 기능 부여</td><td><p><b>기본값:</b>&nbsp;"파생된 사용 권한"이 설정되어 있는 경우 사용자는 자신이 소유한 콘텐츠 또는 사용자가 프로젝트 리더이거나 프로젝트 소유자인 프로젝트에 게시된 콘텐츠에 대한 외부 자산의 메타데이터를 볼 수 있습니다.</p><p><b>임시:</b>&nbsp;특정 외부 자산에 대한 명시적 <span class="uicontrol">보기</span> 사용 권한을 구성할 수 있습니다.</p></td></tr><tr><td>사용자에게 자산 및 해당 메타데이터 편집 기능 부여</td><td>특정 외부 자산 (사용자가 흐름 소유자이기 때문에 자동으로 부여되지 않은 경우)에 대한 명시적 '쓰기' 또는 <span class="uicontrol">덮어쓰기</span> 권한을 구성할 수 있습니다.</td></tr><tr><td>사용자에게 자산 및 해당 메타데이터에 대한 사용 권한 변경 기능 부여</td><td>특정 외부 자산 (사용자가 흐름 소유자이기 때문에 자동으로 부여되지 않은 경우)에 대한 명시적 '편집' 또는 <span class="uicontrol">사용 권한 설정</span>을 구성할 수 있습니다.</td></tr><tr><td rowspan="6"><b>라이선스 없음</b></td><td>모든 자산 및 해당 메타데이터 보기</td><td><p><span class="mc-variable Variables.DM_sku variable">Data Management</span> 필요</p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에서 메타데이터 API에 액세스하려면 <span class="mc-variable Variables.DM_sku variable">Data Management</span>가 필요하지만 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.</p></td></tr><tr><td>자산 및 해당 메타데이터 편집</td><td rowspan="5" style="vertical-align: middle;"><p><span class="mc-variable Variables.DM_sku variable">Data Management</span> 필요</p></td></tr><tr><td>자산 및 해당 메타데이터에 대한 사용 권한 변경</td></tr><tr><td>사용자에게 자산 및 해당 메타데이터 보기 기능 부여</td></tr><tr><td>사용자에게 자산 및 해당 메타데이터 편집 기능 부여</td></tr><tr><td>사용자에게 자산 및 해당 메타데이터에 대한 사용 권한 변경 기능 부여</td></tr></tbody></table>

Creator 또는 Explorer 라이선스가 있는 사용자

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th>기능</th><th>요구 사항</th></tr></thead><tbody><tr><td rowspan="4"><b>라이선스</b></td><td>자산 및 해당 메타데이터 보기</td><td><p><b>기본값:</b>&nbsp;Tableau Cloud 사이트 관리자나 Tableau Server 관리자가 "파생된 사용 권한"을 사용하도록 설정한 경우 사용자는 자신이 소유한 콘텐츠 또는 사용자가 프로젝트 리더이거나 프로젝트 소유자인 프로젝트에 게시된 콘텐츠에 대한 외부 자산의 메타데이터를 볼 수 있습니다.</p><p><b>임시:</b> 사용자는 자신에게 명시적인 <span class="uicontrol">보기</span> 사용 권한이 부여된 외부 자산의 메타데이터를 볼 수 있습니다.</p></td></tr><tr><td>자산 및 해당 메타데이터 편집</td><td>(사용자가 흐름 소유자이기 때문에 자동으로 부여되지 않은 경우)에 대해 명시적인 '쓰기' 또는 <span class="uicontrol">덮어쓰기</span> 권한이 부여된 외부 자산의 메타데이터를 편집할 수 있습니다.</td></tr><tr><td>자산 및 해당 메타데이터에 대한 사용 권한 변경</td><td>(사용자가 흐름 소유자이기 때문에 자동으로 부여되지 않은 경우)에 대해 명시적 '편집' 또는 <span class="uicontrol">사용 권한 설정</span>이 부여된 외부 자산의 사용 권한을 변경할 수 있습니다.</td></tr><tr><td>다른 사용자에게 자산 및 해당 메타데이터를 볼 수 있는 사용 권한 부여</td><td>(사용자가 흐름 소유자이기 때문에 자동으로 부여되지 않은 경우)에 대해 명시적 '편집' 또는 <span class="uicontrol">사용 권한 설정</span>이 부여된 외부 자산의 사용 권한을 변경할 수 있습니다.</td></tr><tr><td rowspan="4"><b>라이선스 없음</b></td><td>자산 및 해당 메타데이터 보기</td><td><p><span class="mc-variable Variables.DM_sku variable">Data Management</span> 필요</p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에서 메타데이터 API에 액세스하려면 <span class="mc-variable Variables.DM_sku variable">Data Management</span>가 필요하지만 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.</p></td></tr><tr><td>자산 및 해당 메타데이터 편집</td><td rowspan="3" style="vertical-align: middle;"><p><span class="mc-variable Variables.DM_sku variable">Data Management</span> 필요</p></td></tr><tr><td>자산 및 해당 메타데이터에 대한 사용 권한 변경</td></tr><tr><td>다른 사용자에게 자산 및 해당 메타데이터를 볼 수 있는 사용 권한 부여</td></tr></tbody></table>