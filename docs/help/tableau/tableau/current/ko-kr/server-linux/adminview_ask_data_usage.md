---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64a5d0bee0cafd9639d035b2ecf4532f0e82b56ca78307be7e8dfb86083f6d0e
title: 데이터에 질문 사용량
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4007857f285f7201a63cdeea592949ba9fa4a09f96c219e29b7a628bbc559259
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터에 질문 사용량

**데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용**

Tableau의 데이터에 질문(Ask Data) 및 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI와 Tableau Pulse가 데이터 경험을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-gpt)을 참조하십시오.

데이터에 질문 사용량 뷰는 사이트 또는 서버 관리자가 사이트에 대한 데이터에 질문의 사용 패턴과 값을 확인하고 이해할 수 있도록 미리 구축된 대시보드입니다. 관리자는 데이터에 질문에 대한 참여 증가를 확인하고 내부 교육 또는 배포의 결과를 모니터링할 수 있습니다. 대시보드에는 몇 가지 헤드라인 값 메트릭과 함께 상위 데이터에 질문 사용자, 데이터 원본 및 데이터 원본 소유자가 하이라이트됩니다.

![데이터에 질문(Ask Data)의 사용 및 도입을 보여주는 대시보드로, 시간 경과에 따른 사용자, 쿼리 및 데이터 원본의 수를 추적합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_ask_data_usage.png)

데이터에 질문을 사용하도록 설정하려면 [사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함](https://help.tableau.com/current/server-linux/ko-kr/ask_data_enable.htm)을 참조하십시오.

## 대시보드 탐색

데이터에 질문 사용량 뷰는 전체 사이트의 데이터에 질문에 대한 정보를 제공합니다. 다음과 같은 메트릭을 사용하여 사용자 참여를 파악하고 조직에서 셀프 서비스 분석을 채택하도록 유도할 수 있습니다.

![데이터에 질문 사용량은 22명의 사용자, 177개의 쿼리, 930개의 데이터 원본을 통해 입증됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_ask_data_usage_top.png)

대시보드 상단에 있는 세 가지 헤드라인 메트릭은 사이트의 데이터에 질문 사용량에 대한 개요를 제공합니다.

- Number of Users on Ask Data(데이터에 질문 사용자 수) - 사이트의 데이터에 질문 총 사용자 수를 표시합니다.
- Number of Queries on Ask Data(데이터에 질문 쿼리 수) - 사이트에서 실행된 데이터에 질문의 총 수를 표시합니다.
- Number of Data Sources Used with Ask Data(데이터에 질문과 함께 사용된 데이터 원본 수) - 데이터에 질문과 함께 사용된 총 데이터 원본 수를 표시합니다.

![두 개의 라인 그래프는 시간 경과에 따른 개별 사용자와 개별 데이터 원본 소유자의 증가를 표시합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_ask_data_usage_middle.png)

대시보드 중간에 있는 두 라인 차트는 데이터에 질문의 시간별 사용량을 보여줍니다.

- Distinct Users Over Time(시간별 고유 사용자 수) - 시간별로 데이터에 질문을 사용한 고유 사용자 수를 표시합니다.
- Distinct Data Source Owners Over Time(시간별 고유 데이터 원본 소유자 수) - 시간별로 고유 데이터 원본 소유자 수를 표시합니다.

![세 개의 막대 차트에는 상위 데이터 사용자, 데이터 원본 및 데이터 원본 소유자가 표시됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_ask_data_usage_bottom.png)

대시보드 하단에 있는 세 가지 막대 차트에는 상위 데이터에 질문 사용자, 데이터 원본 및 데이터 원본 소유자가 나열됩니다.

- 데이터에 질문 상위 사용자 - 상위 데이터에 질문 사용자와 각 사용자가 실행한 총 쿼리 수가 나열됩니다.
- Top Ask Data Data Sources(데이터에 질문 상위 데이터 원본) - 상위 데이터에 질문 데이터 원본과 각 데이터 원본에 대해 실행된 총 쿼리 수가 나열됩니다.
- Top Ask Data Data Source Owners(데이터에 질문 상위 데이터 원본 소유자) - 상위 데이터에 질문 데이터 원본 소유자와 각 사용자가 소유한 총 데이터 원본 수가 나열됩니다.