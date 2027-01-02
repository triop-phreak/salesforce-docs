---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0096cae975ce95460fe03f534bce1d169e58357c26c3b31591966a9345e9b03
title: 측정을 위한 관리 뷰
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e86c186ab02d3ff3f5347ab43a0a42dcdff6a64440e256236264e3ae0398bb77
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 측정을 위한 관리 뷰

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

Tableau Server 리포지토리 또는 Tableau Cloud 관리자 인사이트의 데이터는 기본 관리 뷰 및 사용자 지정 관리 뷰를 사용하여 분석합니다. 관리 뷰는 Tableau Server 또는 Tableau Cloud에 포함된 대시보드이며, 사용자가 콘텐츠와 상호 작용하는 방식을 이해하는 데 도움이 됩니다. 사이트 관리자는 기본 [관리 뷰](https://help.tableau.com/current/server/ko-kr/adminview.htm)에 액세스할 수 있습니다. 아래에서 보는 것처럼 서버 상태 또는 사이트 상태 페이지에서 관리 뷰로 이동합니다.

<table style="width: 100%;"><tbody><tr><td>서버 상태</td><td>사이트 상태</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/ko-kr/Img/nav_status_multi_site_serveradmin.png" alt="홈, 탐색, 즐겨찾기, 최근 항목, 사용자, 그룹, 일정, 작업, 서버 상태 및 설정에 대한 옵션이 있는 메뉴입니다."></td><td><img src="https://help.tableau.com/current/blueprint/ko-kr/Img/nav_status_multi_site_serveradmin01.png" alt="홈, 탐색, 즐겨찾기, 최근 항목, 사용자, 그룹, 일정, 작업, 서버 상태 및 설정에 대한 옵션이 있는 메뉴입니다."></td></tr></tbody></table>

다음은 사이트 기본 관리 뷰에 대한 간략한 설명입니다. 사이트 관리자는 사용자의 행동을 이해하기 위해 매주 이 내용을 확인해야 합니다.

- 뷰에 대한 트래픽 — 게시된 뷰에 대한 사용량 및 사용자입니다. 트래픽을 예상 대상 사용자 규모와 비교합니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_serveract.htm))
- 데이터 원본에 대한 트래픽 — 게시된 데이터 원본에 대한 사용량 및 사용자입니다. 트래픽을 예상 대상 사용자 규모와 비교합니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_datasources.htm))
- Bridge와 연결된 데이터 원본에 대한 트래픽 — ([Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview_bridge_datasources.htm))
- 모든 사용자의 작업 — 사이트에서의 활동을 확인하기 위한 모든 사용자에 대한 작업입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_users_all.htm))
- 특정 사용자의 작업 — 사용된 항목을 포함한 특정 사용자에 대한 작업입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_user.htm))
- 최근 사용자의 동작 — 사용자의 최근 동작입니다(마지막 동작 시간 및 유휴 시간 포함). ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_users_recent.htm))
- 추출용 백그라운드 작업 — 왜 오류가 발생했는지에 대한 자세한 내용을 포함하는 완료, 보류 중, 실패 상태의 추출 작업 세부 정보입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview_backgrnd.htm))
- Bridge 추출 — ([Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview_bridge_extract.htm))
- 비추출용 백그라운드 작업 — 왜 오류가 발생했는지에 대한 자세한 내용을 포함하는 완료, 보류 중, 실패 상태의 비추출 백그라운드 작업 세부 정보입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview_backgrnd_nonextract.htm))
- 로드 시간 통계 — 뷰 로드 시간 및 성능 기록입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_stats_load_time.htm))
- 공간 사용량 통계 — 추출 및 라이브 연결을 포함하여 게시된 통합 문서 및 데이터 원본의 공간 사용량입니다. ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview_space.htm))
- 오래된 콘텐츠 — ([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview-stale-content.htm))

사용자 지정 관리 뷰는 식별된 사용자 행동 및 조직별 KPI에 대한 심층 분석에 유용합니다. Tableau Server 관리자는 기본 관리 뷰 통합 문서와 그 데이터 원본을 추출하고 게시하여 다른 사용자가 데이터, 콘텐츠 및 사용자 행동을 더 잘 이해할 수 있도록 합니다.

콘텐츠를 관리하지만 전체 권한을 가진 관리자는 아닌 사용자와 프로젝트 리더는 소비량을 보고 측정할 수 있어야 합니다. Tableau Server와 사이트 관리자의 경우, 게시된 기본 관리 뷰 통합 문서를 사용하여 오래 걸리는 뷰 로드 시간과 같은 [데이터 기반 알림](https://help.tableau.com/current/pro/desktop/ko-kr/data_alerts.htm)을 설정하거나 어떤 통합 문서와 데이터 원본이 예상 크기 제한을 초과하는지 식별할 수 있습니다. 이는 추출 크기가 1GB 미만일 것을 표준으로 설정한 경우 공간 사용량 통계 뷰에 1GB 이상인 모든 추출에 대해 알림이 설정된다는 의미입니다. 그 밖에도 [Tableau Server 인사이트](https://github.com/tableau/community-tableau-server-insights)로 알려진, 커뮤니티에서 지원되는 데이터 원본을 GitHub에서 다운로드할 수 있습니다.

Tableau Server 인사이트 데이터 원본은 다음과 같습니다.

- TS 백그라운드 작업 — 주로 백그라운더 프로세스에서 실행되는 추출 새로 고침 및 구독 작업을 분석합니다.
- TS 콘텐츠 — Tableau Server의 각 뷰, 통합 문서 및 게시된 데이터 원본에 대한 대략적인 수준의 요약 데이터입니다.
- TS 데이터 연결 — 통합 문서와 게시된 데이터 원본을 모두 기초 데이터 연결에 매핑합니다. 어떤 통합 문서가 어떤 데이터 원본에 연결되고, 그다음 어떤 데이터베이스에 연결되는지에 대한 답을 구하는 데 유용합니다.
- TS 이벤트 — 사용자 로그인, 뷰 액세스, 콘텐츠 게시 등 Tableau Server에서 발생하는 이벤트를 표시하는 마스터 감사 데이터 원본입니다.
- TS 사용자 — 사용자 활동에 대해 집계된 정보입니다.
- TS 웹 요청 — Tableau Server 웹 서버 구성 요소를 통해 생성된 요청입니다. 비주얼리제이션과의 사용자 상호 작용 및 성능 모니터링을 이해하는 데 유용합니다.

Tableau Cloud 사이트 관리자가 관리자 인사이트 프로젝트와 데이터 원본을 생성합니다. 이 프로젝트와 콘텐츠는 처음에는 사이트 관리자에게만 보입니다. Tableau Cloud 사이트 관리자는 누가 이 데이터를 이용하면 좋을지 고려하여 그에 따라 사용 권한을 부여해야 합니다. Tableau Cloud 관리자 인사이트 데이터 원본은 다음과 같습니다.

- TS 이벤트 — 사용자 로그인, 뷰 액세스, 콘텐츠 게시 등의 이벤트를 표시하는 마스터 감사 데이터 원본입니다.
- TS 사용자 — 사용자 활동에 대해 집계된 정보입니다.