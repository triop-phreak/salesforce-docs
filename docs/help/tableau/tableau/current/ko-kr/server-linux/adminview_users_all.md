---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1afc14660e9138e4b6522a6dbf8d7039c4dce33290294a98a6468c620f0991b
title: 모든 사용자의 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73415e190192f811862f4457fa0d737a3fcdb276967295fab53ffa0144bbd5b8
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 모든 사용자의 동작

모든 사용자의 동작 뷰를 사용하면 Tableau Server 설치 환경이 사용되는 방식을 살펴 볼 수 있습니다. 동작 및 시간 범위를 기준으로 뷰를 필터링할 수 있습니다. 서버 관리자는 사이트별로 필터링할 수 있습니다. 총 사용자 수 카운트는 동작을 수행한 사용자의 수를 보여 줍니다. 이 값은 필터링의 영향을 받지 않습니다. 활성 사용자 카운트는 선택한 동작 중 하나를 수행한 활성 사용자의 수를 보여 줍니다.

![라인 차트는 7일 동안 서버에서 사용자가 수행한 동작을 표시합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_user_access.png)

최대 세 개의 개별 일정 그룹이 지정한 시간 범위(기본값은 지난 7일)에서 사용자가 Tableau Server를 사용한 방식을 보여 줍니다. 특정 그룹에 대해 선택한 동작이 없는 경우 해당 그룹은 표시되지 않습니다. 다음과 같은 그룹을 사용할 수 있습니다.

- 액세스 및 상호 작용 - 로그인(로그온) 작업, 뷰 액세스 및 데이터 원본 사용을 보여 줍니다.
- 게시 및 다운로드 - 흐름, 통합 문서 및 데이터 원본의 게시와 다운로드를 보여 줍니다.
- 구독 수신 - 통합 문서 및 뷰에 대해 전송한 구독 이메일의 수를 보여 줍니다. 흐름 실행 횟수도 보여 줍니다.

표시된 동작 중 일부를 보려면 맨 아래에 있는 범례를 사용합니다. 단일 동작을 클릭하여 해당 동작에 대한 라인을 하이라이트하거나, **Ctrl 키를 누른 채로 여러 동작을 클릭**하여 두 개 이상의 동작을 하이라이트합니다. 선택 항목을 해제하고 선택된 모든 동작을 표시하려면 범례에서 아무 동작이나 클릭합니다.