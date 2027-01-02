---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85502a8882a5a87976e9ce0d13cdf1f9f5175b45684183fb74851e33e3967d3a
title: 비추출용 백그라운드 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 868264ec1743872859312fe257ac796e198da0ec9706d130b5ea1714961f6eb1
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비추출용 백그라운드 작업

비추출용 백그라운드 작업 뷰에는 서버에서 실행되지만 표준 Online 추출 새로 고침과 관련되지 않은 작업이 표시됩니다. 예를 들어 Bridge 새로 고침 작업, 편집된 OAuth 연결, 구독 알림 등이 여기에 포함됩니다. 이 뷰는 최근 30일 동안의 Tableau Cloud 활동에 대한 스냅샷을 제공합니다.

테이블에는 지정된 기간 동안 실행된 작업이 나열됩니다. 성공 또는 오류를 클릭하여 상태를 기반으로 테이블을 필터링합니다. 이 사이트에서 성공 또는 실패한 작업 수 테이블에서 특정 작업을 선택하면 선택한 작업에 대한 이 서버에서 실행한 백그라운드 작업 그래프가 업데이트됩니다.

작업의 상태는 성공 또는 오류일 수 있습니다. 작업에 대한 세부 정보를 보려면 성공 또는 오류 아이콘을 마우스오버합니다.

<table class="table--plain"><thead><tr class="Head-Header1"><th>아이콘</th><th>설명</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/ko-kr/Img/icon_adminview_error.png" alt="관리자 뷰 오류 아이콘입니다."></td><td><b>오류</b> - 서버에서 작업을 완료하지 못했습니다.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/ko-kr/Img/icon_adminview_success.png" alt="관리자 뷰 성공 아이콘입니다."></td><td><b>성공</b> - 서버에서 작업을 완료했습니다.</td></tr></tbody></table>

작업과 관련하여 확인할 수 있는 세부 정보는 작업의 ID, 상태, 우선 순위, 작업이 만들어지고 시작되고 완료된 시간입니다. 또한 작업의 실행 시간을 확인할 수 있습니다. 이 백그라운드 작업의 총 실행 시간에는 작업의 실행 시간과 초기화 및 정리와 같은 백그라운드 작업 오버헤드가 포함됩니다. 어떤 백그라운더에서 작업이 실행되고 있는지도 확인할 수 있습니다.