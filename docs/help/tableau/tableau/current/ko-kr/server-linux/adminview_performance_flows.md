---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2ec66389b73d307564480bdcbacee8435c14e5359c07cd3f57c02b53241c1fa
title: 흐름 실행의 성능
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65816007966b17d8f1cfc2d015efe416056c609aeba767db8c0cc1bcf4925649
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 실행의 성능

이 뷰를 사용하여 사이트의 모든 흐름에 대한 성능 기록을 볼 수 있습니다. 흐름 이름, 출력 단계 이름, 흐름 소유자, 실행 유형(예약됨 또는 임시) 및 흐름 실행이 시작된 시간을 기준으로 필터링할 수 있습니다. 흐름에 사용할 수 있는 다른 관리 뷰에 대한 자세한 내용은 [흐름 상태 및 성능 모니터링](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_monitor_flow.htm)을 참조하십시오.

![시간 경과에 따른 흐름 성능을 보여주는 관리 뷰입니다. 차트의 각 요소는 특정 흐름 실행에 해당하며, 흐름 이름, 출력 단계, 흐름 소유자, 실행 유형, 시작 및 종료 시간을 보여줍니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_admin_views_flow_performance.png)

다음은 이 뷰를 사용하여 대답할 수 있는 몇 가지 질문입니다.

- **현재 예약된 흐름 작업은 무엇입니까?** – 이 질문에 답하려면 시작 시간 필터를 사용하고 확인하려는 기간을 선택합니다. 예를 들어 다음 3시간 동안 예약된 흐름 작업을 확인하려면 **시간** -> **다음**을 선택한 후 **3**을 입력합니다.
- **흐름 작업의 기간은 얼마입니까?** - 이 질문에 답하려면 뷰에서 마크를 클릭하고 작업 기간을 포함하는 세부 정보를 표시해야 합니다.

**임시로 실행된 흐름 수와 예약된 흐름 수는 얼마입니까?** - 이 질문에 답하려면 **실행 유형** 필터를 사용하고 **임시** 또는 **예약됨**을 선택합니다.

**참고**: 이렇게 하면 이 릴리스에서는 작동하지 않으며 실제로 데이터가 필터링되지 않습니다.

위에 설명된 질문 외에도 통찰력을 얻을 수 있는 다음과 같은 몇 가지 예가 있습니다.

- 가장 빈번하게 실행되는 흐름에는 가장 많은 마크가 있습니다.
- 현재 동시에 실행되고 있는 흐름 수를 확인하려면 “**진행 중**” 또는 “**보류 중**”이 표시된 마크를 마우스오버한 다음 “**이 항목만 유지**”를 선택하여 현재 실행 중인 모든 흐름 실행을 필터링합니다.
- 특정 시간 범위 동안 동시에 실행되는 흐름 수를 확인하려면 **시작 시간** 필터의 범위를 선택합니다. 예를 들어 “**다음 3시간**”을 선택하여 다음 세 시간 동안 어떤 흐름이 실행되는지 확인할 수 있습니다.