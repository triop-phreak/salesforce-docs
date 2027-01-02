---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c80aef4a108dbba8e98e7de91552848a03141582d9a94dcf185d6aabb7b3ea1
title: 최근 사용자의 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a857309b494b59b6499f6956042147e70e4efca5f1cf98bf96cd94b1145793fb
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 최근 사용자의 동작

최근 사용자의 동작 뷰는 지난 24시간 동안 Tableau Server에서 활성 상태를 유지한 로그인한 사용자를 보여 줍니다. 이 뷰는 일부 유지 관리 작업을 수행해야 하며 이 작업의 영향을 받는 사용자와 그 수, 사용자가 Tableau Server에서 수행 중인 작업을 알아야 하는 경우 유용합니다.

이 뷰에는 현재 Tableau Server에 로그인한 활성, 최근 활성 및 유휴 사용자가 표시됩니다. 이 뷰에서 활성 사용자는 지난 5분 내에 동작을 수행한 사용자이고, 최근 활성 사용자는 30분 내에 동작을 수행한 사용자이고, 유휴 사용자는 30분 이전에 마지막 동작을 수행한 사용자입니다. 동작은 뷰의 하부 섹션에 표시됩니다.

![두 개의 섹션으로 구성된 테이블입니다. 첫 번째 섹션에는 사용자 목록, 연관된 사이트 이름, 마지막 활동 시간이 포함되어 있습니다. 두 번째 섹션에는 시간 경과에 따른 사용자 동작의 분산형 차트가 표시되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_recentuser.png)

사용자를 선택하면 해당 사용자가 최근에 수행한 동작만 표시됩니다. 동작을 마우스오버하면 동작의 세부 정보가 표시됩니다.

![사용자가 마지막으로 수행한 동작 유형과 해당 동작이 발생한 시간이 도구 설명에 나와 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_user_recent01.png)