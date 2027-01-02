---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae31e4a9f4c403a37ee96babfbd8666c02f0a682878f3945a5ae95e9e5eb603a
title: 성능 조정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7910a44f05671af610b5cd245bd952d4f6ed3c7a6869c7b20cd59c4dd67e373f
description: Use collected performance data to identify ways to tune Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 성능 조정

이 섹션에서는 수집한 성능 데이터를 사용하여 Tableau Server의 성능을 개선하는 방법을 설명합니다. 어떠한 서버 환경도 완전히 동일할 수 없기 때문에 서버 성능 조정을 위한 안정적이고 빠른 규칙을 제공할 수 없습니다. 그러나 수집한 데이터의 패턴을 바탕으로 성능에 대한 결론을 내릴 수 있습니다.

예를 들어 되풀이 되는 급격한 증가이 있는지 관리 뷰에서 확인되는 패턴과 유사한 패턴이 모니터링 도구에도 있는지 등을 살펴보고 이와 같은 패턴을 관찰하여 테스트 및 증분 조정의 지침으로 사용할 수 있습니다.

Tableau Server에 대한 대부분의 성능 조정은 다음과 같은 일반적으로 접근 방식으로 압축됩니다.

- **[사용자 트래픽 최적화](https://help.tableau.com/current/server-linux/ko-kr/perf_optimize_user_traffic.htm):** 신속하게 사용자 요청에 응답하고 뷰를 표시하도록 서버를 조정합니다.
- **[추출을 위한 최적화](https://help.tableau.com/current/server-linux/ko-kr/perf_optimize_extracts.htm):** 게시된 데이터 원본의 추출을 새로 고치도록 서버를 조정합니다. 많은 양의 데이터를 가능한 최신 상태로 유지해야 하는 조직의 경우 추출 새로 고침을 최적화해야 할 수 있습니다.
- **[추출 쿼리가 많은 환경 최적화](https://help.tableau.com/current/server-linux/ko-kr/perf_tuning_long_queries_for_extracts.htm):** 추출을 데이터 원본으로 사용하는 통합 문서의 쿼리 성능을 최적화하는 특수한 서버 구성입니다.

뷰 렌더링과 추출 새로 고침이 서버에서 대부분의 부하를 발생시키므로 조직에서 가장 관심을 가지는 작업을 최적화해야 합니다.

통합 문서 성능을 최적화하는 것이 가장 좋습니다. 통합 문서 최적화 방법에 대한 정보와 자료는 [통합 문서 성능 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/performance_tips.htm)를 참조하십시오.

## 이 섹션의 다른 문서