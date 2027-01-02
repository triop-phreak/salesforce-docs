---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4addb54060b2909debce08d015eb63d771cb027d0f4bb10cfa020dab4c268d1a
title: Bridge 추출
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c572e7234861c26a6a5f054e5eeffa3c2b3935260aa17fb26704bbd9e22c91ed
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge 추출

Bridge 추출 관리 뷰는 Tableau Bridge를 통한 최근 30일간의 새로 고침 작업을 캡처합니다.

![라인 차트는 시간 경과에 따른 추출 새로 고침을 표시하며, 두 번째 차트는 원인별 추출 실패 횟수를 나타냅니다.](/tableau/current/ko-kr/online/ko-kr/Img/adminview_bridge_extracts.png)

이 미리 작성된 관리 뷰는 사이트 관리자가 사이트에 등록된 Bridge 클라이언트 하나 또는 전체에 의해 수행된 새로 고침과 관련하여 다음과 같은 질문에 대한 답을 얻는 데 도움이 됩니다.

- **오류 비율:** 새로 고침의 성공 및 실패 비율은 얼마입니까? 새로 고침이 실패한 경우 이유는 무엇입니까?
- **수행된 요청:** 예약된 새로 고침의 수는 몇 개입니까?
- **경과 시간:** 새로 고침에 소요되는 시간은 얼마입니까?
- **포화도:** 각 클라이언트의 사용량은 얼마입니까?

클라이언트 이름, 추출 데이터 원본이 생성된 시기, 추출 데이터 원본 이름 및 새로 고침 기간을 기준으로 뷰를 필터링할 수 있습니다.

### 이 뷰에 대한 참고 사항

- 관리 뷰에 데이터가 표시되지 않으면 사이트와 연결된 Bridge 클라이언트가 있는지 확인합니다. 또는 뷰의 오른쪽 위에 있는 "추출 만들어짐" 필터의 값을 변경합니다.
- 예상한 기간 기반 데이터가 뷰에 표시되지 않는 경우 모든 값 표시(![빨간색 X 표시가 있는 필터 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/adminview_show_all_values.png)) 아이콘을 클릭하여 “평균 새로 고침 기간(초)” 필터를 지웁니다.
- "일반적인 추출 새로 고침 실패" 테이블에서 각 막대를 마우스오버하여 오류 및 오류 세부 정보를 표시합니다. 오류와 관련된 데이터 원본이 둘 이상인 경우 별표(\*)가 대신 표시됩니다.
- 경우에 따라 _추출을 위한 Bridge 작업_ 뷰에 대한 데이터가 없거나 불완전합니다. 이는 취소되거나 실패한 작업과 같은 특정 작업이 뷰에 포함되지 않기 때문입니다. 추출 관련 작업을 보려면 _추출용 백그라운드 작업_을 사용하십시오.