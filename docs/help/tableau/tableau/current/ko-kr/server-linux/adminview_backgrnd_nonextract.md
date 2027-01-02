---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 313e53e0cda716a8faf647701f505d32a6e5becf551ce0390b033c4bd4dacccc
title: 비추출용 백그라운드 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d8d813c6c6525ef56680d89c18aeeaff6eaf34d9877b9f7dd57a186be9e8766
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비추출용 백그라운드 작업

비추출용 백그라운드 작업 뷰에는 서버에서 실행되지만 추출 새로 고침과 관련되지 않은 작업이 표시됩니다. 예를 들어 편집된 OAuth 연결, 구독 알림 등이 여기에 포함됩니다.

![시계열 차트는 지난 24시간 동안 완료되고 중단된 백그라운드 작업의 합계를 표시하고, 포괄적인 테이블은 각 작업과 실행 빈도를 세부적으로 정리합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_nonextract.png)

테이블에는 지정된 기간 동안 실행된 작업이 나열됩니다. 성공 또는 오류를 클릭하여 상태를 기반으로 테이블을 필터링합니다. 이 사이트에서 성공 또는 실패한 작업 수 테이블에서 특정 작업을 선택하면 선택한 작업에 대한 이 서버에서 실행한 백그라운드 작업 그래프가 업데이트됩니다.

작업의 상태는 성공 또는 오류일 수 있습니다. 작업에 대한 세부 정보를 보려면 성공 또는 오류 아이콘을 마우스오버합니다.

<table class="table--plain"><thead><tr class="Head-Header1"><th>아이콘</th><th>설명</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/icon_adminview_error.png" alt="관리자 뷰 오류 아이콘입니다."></td><td><b>오류</b> - 서버에서 작업을 완료하지 못했습니다.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/icon_adminview_success.png" alt="관리자 뷰 성공 아이콘입니다."></td><td><b>성공</b> - 서버에서 작업을 완료했습니다.</td></tr></tbody></table>

작업과 관련하여 확인할 수 있는 세부 정보는 작업의 ID, 상태, 우선 순위, 작업이 만들어지고 시작되고 완료된 시간입니다. 또한 작업의 실행 시간을 확인할 수 있습니다. 이 백그라운드 작업의 총 실행 시간에는 작업의 실행 시간과 초기화 및 정리와 같은 백그라운드 작업 오버헤드가 포함됩니다. 어떤 백그라운더에서 작업이 실행되고 있는지도 확인할 수 있습니다.

## 이 섹션의 다른 문서