---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ace8e3e55e3e83b48c877609fcaab20bc3482253f85c5be4ade4121b015c4466
title: Tableau 웹 환경의 관리 영역 탐색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7932c645b5b1f967f4a1f72cc7edddcdd3e8e5ac13bf07a8628cf19dbdb3ec05
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 웹 환경의 관리 영역 탐색

Tableau Server 또는 Tableau Cloud의 관리자는 다른 사용자가 사용할 수 없는 관리 설정에 액세스하여 사이트, 사용자 및 프로젝트를 구성하고 다른 콘텐츠 관련 작업을 수행할 수 있습니다.

이 문서의 설정에서는 Tableau 웹 환경을 참조합니다. 또한 적절한 자격 증명이 있는 Tableau Server 관리자는 TSM 웹 환경을 사용하여 프로세서, 캐싱, 인증, 분산 배포 및 관련 구성과 같은 서버 설정을 변경할 수 있습니다. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.

게시된 콘텐츠를 관리하기 위한 설정을 찾고 있다면 Tableau 사용자 도움말에서 [웹에서 Tableau 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/navigating.htm) 및 [웹 콘텐츠 관리](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm)를 참조하십시오.

## 사이트 역할 및 사이트 수에 기반한 액세스

Tableau Server 또는 Tableau Cloud에 로그인할 때 표시되는 메뉴는 다음 조건에 따라 달라집니다.

- 사이트 관리자인지, 아니면 서버 관리자인지 여부
    
    사이트 관리자는 Tableau Cloud 및 Tableau Server에서 액세스할 수 있습니다. 서버 관리자는 Tableau Server에만 액세스할 수 있습니다.
- 한 사이트에만 액세스하는지, 아니면 여러 사이트에 액세스하는지 여부

### 서버 관리자

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p><strong>단일 사이트</strong> 서버에서는 사이트 선택기가 나타나지 않고 다른 모든 메뉴는 동일합니다.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p><strong>다중 사이트</strong> 환경에서 왼쪽의 메뉴를 사용하여 특정 사이트 또는 모든 사이트를 수정하고 사용자, 그룹, 일정, 작업 및 서버 설정을 구성할 수 있습니다.</p><p>모든 사이트에 영향을 미치는 서버 관리자 설정에 액세스하려면 현재 사이트 이름 옆에 있는 화살표를 클릭하여 사이트 메뉴를 연 다음 <span class="uicontrol">모든 사이트 관리</span>를 선택합니다.</p><p><span class="uicontrol">콘텐츠</span> 및 <span class="uicontrol">그룹</span> 탭이 사라지고 서버 전체 설정을 관리하고 있다는 것을 알 수 있도록 사이트 메뉴 텍스트가 <span class="uicontrol">모든 사이트</span>로 변경되며 <span class="uicontrol">서버 상태</span>와 같은 옵션이 서버 전체 뷰를 반영합니다.</p><p>사이트 관리 메뉴로 돌아가려면 <span class="uicontrol">모든 사이트</span>를 선택하고 관리하려는 사이트를 선택합니다.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/gs_ms_serveradmin_site.png" alt="사이트 선택기가 없는 단일 사이트 서버 메뉴입니다."> <img src="https://help.tableau.com/current/server-linux/ko-kr/Img/gs_ms_srvadmin_manage.png" alt="모든 사이트 관리에 대해 선택된 옵션을 보여주는 사이트 메뉴입니다."> <img alt="" src="https://help.tableau.com/current/server-linux/ko-kr/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### 사이트 관리자

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Tableau Cloud 또는 Tableau Server의 사이트 관리자이고 여러 사이트에 액세스할 수 있는 경우 관리할 사이트를 선택하고 해당 사이트의 콘텐츠, 사용자, 그룹, 일정 및 작업을 관리하고 사이트 상태를 모니터링할 수 있는 메뉴가 나타납니다.</p><p>사이트 선택기에는 현재 사이트 이름이 표시됩니다. 다른 사이트로 이동하려면 사이트 메뉴를 선택한 다음 사이트 이름을 선택합니다.</p><p>한 사이트에만 액세스할 수 있으면 사이트 선택기가 나타나지 않지만 다른 모든 메뉴는 동일합니다.</p></td><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/gs_ms_siteadmin_contentpage.png" alt="액세스할 수 있는 사이트를 위한 사이트 선택기가 있는 다중 사이트 메뉴입니다."></td></tr></tbody></table>

## 서버 관리자 작업

Tableau Server 엔터프라이즈에서만 사용할 수 있는 서버 관리자는 다음 작업을 수행할 수 있습니다.

- 서버 상태 및 작업 모니터링
- 로그 파일 생성
- 사이트 추가 및 사이트 설정 편집. 서버 관리자만 서버에 사이트를 추가할 수 있습니다.
- 서버에 사용자 추가 및 사이트에 사용자 할당
- 사이트 그룹 추가 및 관리
- [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)에 사용자를 추가하거나 ID 풀에서 제거합니다.

특정 사이트에 대한 설정만 관리하려면 먼저 해당 사이트로 이동해야 합니다. 각 사이트 내에서 다음을 수행할 수 있습니다.

- 콘텐츠 관리: 프로젝트 만들기, 한 프로젝트에서 다른 프로젝트로 콘텐츠 이동, 사용 권한 할당, 콘텐츠 리소스의 소유권 변경 등
- 추출 새로 고침 및 구독에 대한 일정 관리
- 사이트 활동 모니터링 및 통합 문서 성능 메트릭 기록
- 사용자가 게시하는 콘텐츠에 대한 저장소 공간 제한 관리
- 웹 작성 허용
- 수정 버전 기록을 사용하도록 설정
- 사이트 관리자가 사용자를 추가 및 제거하도록 허용
- 각 라이선스 유형(Creator, Explorer, Viewer(뷰어))에 대해 사이트에서 사용할 수 있는 최대 라이선스 수를 설정합니다.
- 사용자가 통합 문서 및 뷰를 구독하도록 허용하고 콘텐츠 소유자가 다른 사용자의 통합 문서 및 뷰 구독을 설정할 수 있도록 허용
- 즐겨찾기에 대한 오프라인 스냅샷 사용(iOS 전용)

## 사이트 관리자 작업

Tableau Cloud 또는 Tableau Server의 사이트 관리자는 다음 작업을 수행할 수 있습니다.

- 콘텐츠 관리: 프로젝트 만들기, 한 프로젝트에서 다른 프로젝트로 콘텐츠 이동, 사용 권한 할당, 콘텐츠 리소스의 소유권 변경 등
- 추출 새로 고침 및 구독의 일정 보기, 관리 및 수동 실행
- 사이트 사용자 추가 및 관리(서버 관리자가 허용한 경우, [사이트 설정 참조](https://help.tableau.com/current/server-linux/ko-kr/sites_add.htm) 참조)
- 사이트 그룹 추가 및 관리
- 사이트 작업 모니터링