---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90e636408c0e81fcf98d9e5d0397b17d724eb1917882d42f21d4c12a33a28d4f
title: 특정 사용자의 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a4263f82a2094180ffddce7a2db298d63c6140264de00e8b3cbe9861a347b78
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 특정 사용자의 동작

특정 사용자의 동작 뷰를 사용하면 Tableau Server 설치 환경에서 개별 사용자가 작업하는 방식을 살펴 볼 수 있습니다. 사용자 이름, 동작 및 시간 범위를 기준으로 뷰를 필터링할 수 있습니다. 다중 사이트 설치 환경의 서버 관리자는 사이트별로 필터링할 수 있습니다.

![비주얼리제이션은 지난 한 주 동안 액세스 및 상호 작용, 게시 및 다운로드, 구독 등 사용자의 서버 동작을 각 동작 유형별로 구분된 라인으로 표시합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_user_specific.png)

최대 세 개의 개별 일정 그룹이 지정한 시간 범위(기본값은 지난 7일)에서 선택한 사용자가 Tableau Server를 사용한 방식을 보여 줍니다. 특정 그룹에 대해 선택한 동작이 없거나 수행된 동작이 없는 경우 해당 그룹은 표시되지 않습니다. 다음과 같은 그룹을 사용할 수 있습니다.

- 액세스 및 상호 작용 - 로그인(로그온) 작업, 뷰 액세스 및 데이터 원본 사용을 보여 줍니다. 여기에는 해당 사용자 또는 해당 데이터 원본과 연결된 통합 문서에 액세스하는 사용자가 예약한 추출 새로 고침을 포함하여 선택한 사용자가 수행하는 모든 데이터 원본 상호 작용이 포함됩니다.
- 게시 및 다운로드 - 흐름, 통합 문서 및 데이터 원본의 게시와 다운로드를 보여 줍니다.
- 구독 수신 - 통합 문서 및 뷰에 대해 전송한 구독 이메일의 수를 보여 줍니다. 흐름 실행 횟수도 보여 줍니다.

뷰 맨 아래에 있는 막대 그래프는 선택한 사용자가 사용 중인 항목을 보여 줍니다.

표시된 동작 중 일부를 보려면 맨 아래에 있는 범례를 사용합니다. 단일 동작을 클릭하여 해당 동작에 대한 라인을 하이라이트하거나, **Ctrl 키를 누른 채로 여러 동작을 클릭**하여 두 개 이상의 동작을 하이라이트합니다. 선택 항목을 해제하고 선택된 모든 동작을 표시하려면 범례에서 아무 동작이나 클릭합니다.