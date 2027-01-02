---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f454b3587490e41fb76f6132456f652207e35d1a56c4091fdcc99f17c7717a9
title: Bridge 새로 고침 성능 최적화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d97b3167e2dac10a157ceb23b9bd965dccaa49fa48a14a58f73bacb7d9255c6e
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge 새로 고침 성능 최적화

Tableau Bridge는 게시된 데이터 원본 및 내장된 데이터 원본의 추출 새로 고침을 지원합니다. 데이터 원본을 게시하면 조직 내에서 데이터 분석의 사용자층을 확대할 수 있습니다. 내장된 데이터 원본은 통합 문서에 저장되며, 데이터 원본을 별도로 공유할 필요 없이 쉽게 공유할 수 있습니다.

게시된 데이터 원본과 내장된 데이터 원본 모두 장점이 있습니다. 일반적으로 Bridge를 통한 게시된 데이터 원본 새로 고침은 장기간 실행되는 새로 고침 작업에 가장 적합한 옵션입니다. Bridge를 통한 내장된 데이터 원본 새로 고침은 실행 시간이 짧은 새로 고침 작업과 통합 데이터 원본에 가장 적합합니다.

아래 표에는 Bridge 사용 시 성능에 따라 게시된 데이터 원본과 내장된 데이터 원본 중에서 선택하는 데 필요한 몇 가지 권장 사항이 나와 있습니다.

**참고**: 성능은 실행 중인 하드웨어와 인프라에 따라 달라질 수 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>게시된 데이터 원본 사용 </b></td><td><b>내장된 데이터 원본 사용</b></td></tr><tr><td>데이터 원본 게시는 데이터 관리를 중앙 집중화하기 위한 단계입니다. 데이터 원본을 여러 통합 문서와 공유하고 데이터 원본 확산을 최소화하고 사람들이 자신이 수행하는 작업에 적합한 데이터를 찾을 수 있도록 지원하는 정책을 만들 수 있습니다. 게시된 데이터 원본에 대한 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm">게시된 데이터 원본을 위한 모범 사례</a>를 참조하십시오.</td><td>데이터 원본을 공유하려 하지 않습니다. 데이터는 통합 문서 내부에서만 사용할 수 있으며 다른 사용자가 연결할 수 없습니다.</td></tr><tr><td>사설망 연결만 포함된 통합 데이터 원본에 연결하는 경우 또는 사설망 연결과 함께 경량 공용 연결만 있는 경우에 게시된 데이터 원본이 사용됩니다.</td><td>내장된 데이터 원본에는 공용 네트워크 데이터 원본의 대규모 데이터 집합과 사설망 연결의 단기 실행 작업이 포함됩니다.</td></tr><tr><td>장기간 실행되는 새로 고침 작업의 경우 Bridge 배포에 따라 게시된 데이터 원본이 더 나은 성능을 제공할 수 있습니다.</td><td><p>단기 실행 새로 고침 작업에 사용됩니다. 데이터에 직접 연결되는 기존 게시된 데이터 원본 또는 통합 문서에서 데이터 원본의 새로 고침 시간이 10분을 초과할 것으로 예상되는 경우 내장된 데이터 원본을 사용하면 최적의 성능을 제공하지 못할 수 있습니다.</p><p>새로 고침 작업이 길게 실행되어 모든 시스템 리소스가 소진되거나 사이트의 다른 추출 새로 고침이 실행되지 못하는 상황을 방지하기 위해 Tableau Cloud에서는 새로 고침 작업에 대해 120분이라는 시간 제한을 적용합니다. <a href="https://help.tableau.com/current/online/ko-kr/schedule_add.htm">추출 새로 고침에 대한 시간 제한</a>을 참조하십시오.</p></td></tr></tbody></table>

## 내장된 데이터 원본 추출 새로 고침 문제 해결

새로 고침 작업이 시간 초과 제한에 도달하면 다음 옵션을 사용하여 문제 해결을 시도할 수 있습니다.

- 추출 크기를 줄입니다. 자세한 내용은 [추출을 위한 최적화](https://help.tableau.com/current/server/ko-kr/perf_optimize_extracts.htm)를 참조하십시오.
- 전체 새로 고침을 사용하는 경우 증분 새로 고침을 사용하면 경우에 따라 도움이 될 수 있습니다. 자세한 내용은 [시간 제한 내에 작업을 완료하는 방법](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)을 참조하십시오.
- 내장된 데이터 원본을 게시된 데이터 원본으로 변환합니다.