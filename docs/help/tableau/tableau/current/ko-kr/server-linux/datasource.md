---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bea83d3bdb4a1f3e8372a6526a59efdc7c1f1e790dc1892ddd55f0ef7eee2bd
title: Tableau Server 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb3f2c2a2ab178ffb948c92be6d6f8d38342ba5dd56174f771b9f8feea566823
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 데이터 원본

정의한 데이터 연결을 공유하려는 Tableau 사용자는 데이터 원본을 Tableau Server에 게시할 수 있습니다. 데이터 원본이 서버에 게시되면 다른 사용자들이 자신의 통합 문서에서 게시된 데이터 원본에 연결할 수 있습니다. Tableau 데이터 원본의 데이터가 업데이트되면 해당 데이터 원본에 연결된 모든 통합 문서에 변경 내용이 적용됩니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [Tableau Server 데이터 원본](https://help.tableau.com/current/server/ko-kr/datasource.htm "새 브라우저 탭에서 항목이 열림")을 참조하십시오.

Tableau Server 데이터 원본은 다음에 설명된 메타데이터로 구성됩니다.

- **연결 정보**: 데이터가 라이브 데이터베이스에 있는지, 아니면 추출에 있는지 여부와 어떤 데이터를 Tableau에 가져오는지를 정의합니다.
- **사용자 지정 및 정리**: 데이터의 효율적인 사용을 촉진하는 정보를 포함합니다. 예를 들어 계산, 집합, 그룹, 구간차원, 매개 변수, 사용자 지정 필드 서식 등이 포함됩니다.
- **데이터 액세스 및 새로 고침 지침**: 기초 데이터베이스 서버의 위치(온-프레미스인지, 아니면 클라우드에 있는지 여부), 파일 기반 데이터의 네트워크 경로, 자격 증명 또는 액세스 토큰 같은 보안 정보 및 관련 정보를 포함합니다.

Tableau 데이터 원본을 사용하면 사용자가 데이터 일관성 및 안정성을 유지하는 데 도움이 될 뿐 아니라 관리자도 이점을 얻을 수 있습니다. 데이터 원본 하나에 여러 통합 문서를 연결할 수 있으므로 데이터 원본 중복을 최소화할 수 있고 저장 공간과 처리 시간을 절약할 수 있습니다. Tableau 데이터 원본에 연결하는 통합 문서가 있고 이 데이터 원본에 추출 연결이 있는 경우 데이터 원본을 다운로드할 때 추출은 서버에 유지되므로 네트워크 트래픽이 감소합니다. 마지막으로 연결에 데이터베이스 드라이버가 필요한 경우 드라이버를 각 사용자의 컴퓨터에 설치하는 대신 서버에 한 번만 설치하고 유지 관리하면 됩니다. Tableau Cloud를 사용하는 경우 사이트에 게시된 데이터 원본에 대해 지원되는 모든 드라이버를 사용할 수 있습니다.

## 데이터 원본 관리

액세스 수준이 다음 중 하나인 경우 데이터 원본에서 일부 또는 모든 관리 작업을 수행할 수 있습니다.

- 사이트 또는 서버 관리자
- 데이터 원본이 게시된 프로젝트의 소유자 또는 프로젝트 리더
    
    전체 프로젝트 리더 액세스 권한은 일부 사이트 역할에서만 사용할 수 있습니다. 자세한 내용은 [프로젝트 수준 관리](https://help.tableau.com/current/server-linux/ko-kr/projects.htm#project-admin)를 참조하십시오.
- 데이터 원본 소유자

사이트 또는 서버 관리자가 아닌 경우 일부 관리 작업에 액세스하지 못할 수도 있습니다. 예를 들어 사용 권한 메뉴를 사용할 수 없는 경우 프로젝트 사용 권한이 잠기기 때문에 개별 통합 문서 및 데이터 원본에 대한 사용 권한을 설정하지 못하게 됩니다.

**팁:** 모범 사례는 프로젝트 또는 전체 사이트에 게시된 모든 데이터 원본을 관리할 수 있는 사용자 또는 팀을 지정하여 모든 데이터 원본이 동일한 지침에 따라 유지 관리되게 하는 것입니다.

액세스 권한이 있는 관리 작업을 수행하려면 다음을 수행합니다.

1. 사이트에 로그인하고 콘텐츠 탭에서 탐색 > 데이터 원본을 선택합니다.
2. 데이터 원본에서 동작(…) 메뉴를 선택합니다.
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/data_source_actions_server.png)

- 새 통합 문서 또는 다운로드: 브라우저 환경에서 이 데이터 원본에 연결하는 새 통합 문서를 만듭니다. 또는 로컬에서 사용할 데이터 원본을 다운로드할 수 있습니다.
- **태그:** 키워드 태그를 추가하거나 제거합니다. 태그는 한 단어이거나 쉼표로 구분된 여러 단어일 수 있습니다.
- 이동: 데이터 원본을 한 프로젝트에서 다른 프로젝트로 이동합니다. 이동하려면 각 프로젝트에 특정 설정이 필요합니다. 자세한 내용은 [자산 이동에 필요한 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/projects_add.htm#move-perms)을 참조하십시오.
- **사용 권한:** 데이터 원본에 연결하거나, 데이터 원본을 수정하거나, 다운로드할 수 있는 사용자 또는 그룹을 지정하는 사용 권한을 보거나 업데이트합니다. 이 동작을 사용할 수 없다면 프로젝트 사용 권한이 잠겨 있을 수 있으며 프로젝트 리더 또는 관리자만 사용 권한을 변경할 수 있습니다.
- **소유자 변경:** 다른 사용자를 소유자로 만들면 해당 사용자에게 항목에 대한 전체 액세스 권한이 제공됩니다.
- **추출 새로 고침:** 데이터 원본에 추출 항목이 포함된 경우 해당 추출 항목의 새로 고침 일정을 지정할 수 있습니다.
    
    자세한 내용은 [일정에 따른 데이터 새로 고침](https://help.tableau.com/current/server-linux/ko-kr/schedule_add.htm)를 참조하십시오.
- **데이터 원본 수정 버전 기록 보기**
- **삭제:** 데이터 원본을 삭제하면 해당 데이터 원본에 연결하는 통합 문서가 영향을 받습니다. 데이터 원본을 삭제하기 전에 해당 데이터 원본에 연결하는 통합 문서가 없는지 확인하고, 있는 경우 다른 데이터 원본을 사용하도록 관련 통합 문서를 편집하십시오.

데이터 원본이 프록시 연결인 경우 관리자는 사용자가 데이터베이스에 인증하는 방식과 적절한 드라이버가 설치되어 있는지를 확인해야 합니다. 자세한 내용은 [데이터베이스 드라이버](https://help.tableau.com/current/server-linux/ko-kr/dbdriver.htm) 및 [데이터 보안](https://help.tableau.com/current/server-linux/ko-kr/security_data.htm)을 참조하십시오.

## 제한

게시된 데이터 원본은 조정되고 신뢰할 수 있는 데이터 원본으로 작동하는 경우가 많습니다. 그리하여 수정 및 사용 방법에 제한이 있습니다.

별칭 및 계산을 편집할 수 없습니다.

- 새 별칭도 만들 수 없습니다. 필드를 복제하고 복사본에 별칭을 지정할 수 있습니다.
- 새 계산을 만들 수 있습니다. 기존 계산을 복사하고 복사본을 편집할 수 있습니다.

관계 및 조인을 편집할 수 없습니다.

게시된 데이터 원본을 조인 또는 관계에 사용할 수 없습니다.

- 게시된 데이터 원본을 결합하려면 혼합을 사용합니다.