---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c44476a730879758f029eaad551b096e18371cb2a7aeb1d27f7be16d9bd0b31
title: Tableau Prep Conductor
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0824e085d3cea8a54a41bb564bb5b1815101ea0eefd7c9f0321bee466813abc1
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor를 사용하면 Tableau Cloud에서 사용 가능한 일정 및 추적 기능을 활용하여 흐름을 자동으로 실행하고 흐름 출력을 업데이트할 수 있습니다. Tableau Prep Conductor는 Data Management의 일부이며 흐름을 예약하여 실행하려면 사용하도록 설정해야 합니다.

**참고**: Data Management는 일정에 따라 흐름을 실행하거나 이메일 알림을 설정하려는 경우에만 필요합니다. 흐름을 게시하고 웹에서 수동으로 실행하기 위해 Data Management 라이선스는 필요하지 않습니다. 또한 Creator는 서버에서 직접 흐름을 만들고 편집할 수 있습니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [웹에서의 Tableau Prep](https://help.tableau.com/current/online/ko-kr/prep_web_auth.htm)을 참조하십시오.

Tableau Prep Builder에서 만든 흐름은 Tableau Cloud에 게시한 후에 실행을 예약할 수 있습니다. 흐름을 게시하는 것은 데이터 원본 및 통합 문서를 게시하는 것과 유사합니다. 흐름으로 파일을 패키징하거나 데이터 원본에 대한 직접 연결을 지정하여 데이터 변경에 따라 흐름 입력을 업데이트할 수 있습니다. 흐름이 데이터베이스에 연결하는 경우 인증 유형을 지정하고 데이터 액세스를 위한 자격 증명을 설정해야 합니다.

흐름을 게시하여 다른 사용자와 공유하거나 웹에서 계속 편집할 수도 있습니다. 예를 들어 완성되지 않은 흐름을 Tableau Cloud에 게시한 다음 웹에서 편집 모드로 열어 작업을 계속합니다. 또한 (올바르게 구성된) 입력 단계만 포함된 흐름을 만들고 공동 작업자와 공유할 수 있습니다. 공동 작업자는 자신의 컴퓨터에 이 흐름을 다운로드한 후 자체 흐름을 만들고 게시할 수 있습니다.

흐름이 실행되려면 출력 단계가 포함되어야 하고 오류 또는 호환되지 않는 기능이 없어야 합니다. 흐름 게시에 대한 자세한 내용은 [Tableau Server 또는 Tableau Cloud에 흐름 게시](https://help.tableau.com/current/prep/ko-kr/prep_conductor_publish_flow.htm)를 참조하십시오. 비호환성에 대한 자세한 내용은 [Tableau Prep 버전 호환성](https://help.tableau.com/current/prep/ko-kr/prep_conductor_compatibility.htm)을 참조하십시오.

다음 표에는 Data Management 및 Tableau Prep Conductor를 사용할 때와 사용하지 않을 때 사용할 수 있는 흐름 관리 기능이 나와 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Prep Conductor를 사용할 때의 <span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> 없음</th></tr><tr><td><ul><li><p><span class="uicontrol">콘텐츠</span> 페이지에서 최근 작업을 포함하여 흐름에 대한 세부 정보를 보고 모니터링합니다.</p></li><li>흐름을 편집합니다(버전 2020.4부터).</li><li><p><span class="uicontrol">Run History(실행 기록)</span> 탭에서 흐름 실행 결과 및 오류를 봅니다.</p></li><li><p><span class="uicontrol">관리 뷰</span>를 사용하여 서버 및 사이트 작업을 모니터링합니다. 흐름 성능 기록을 추적하는 새 뷰도 포함되어 있습니다.</p></li><li><p>REST API를 사용하여 흐름 실행</p></li><li><p>흐름 실행 실패에 대한 세부 알림을 봅니다.</p></li><li><p>흐름 소유자에게 흐름 실행 실패 및 이유를 알리는 이메일을 보내는 이메일 알림을 설정합니다.</p><p>알림 설정에 대한 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/prep_conductor_monitor_flow.htm">흐름 상태 및 성능 모니터링</a>을 참조하십시오.</p></li></ul></td><td><ul><li><p><span class="uicontrol">콘텐츠</span> 페이지에서 최근 작업을 포함하여 흐름에 대한 세부 정보를 봅니다.</p></li><li><p>흐름을 편집합니다(버전 2020.4부터).</p></li><li><p><span class="uicontrol">연결</span> 탭에서 연결을 보고 편집합니다.</p></li></ul></td></tr></tbody></table>

## Tableau Cloud에서 Tableau Prep Conductor 사용

Data Management를 구매하여 라이선스를 부여한 후 Tableau Cloud에서 Prep Conductor를 사용하도록 설정해야 합니다. 자세한 내용은 [](https://help.tableau.com/current/online/ko-kr/prep_conductor_configure_online)[Tableau Cloud 사이트에서 Tableau Prep Conductor 사용](https://help.tableau.com/current/online/ko-kr/prep_conductor_configure_online.htm)과 [Data Management 라이선스](https://help.tableau.com/current/online/ko-kr/dm_license.htm)를 참조하십시오.

## 이 섹션의 다른 문서