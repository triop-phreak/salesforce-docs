---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 66912bcee9eafc5e2b6631168894b312c8b124407acfe0cf792a511e6d40dd14
title: Lightning Platform 의사 결정 가이드의 비동기식 처리
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 4cd476676add5780e4976e9935302628985f2741d016b6236ec086c4ed6a6eb0
products:
  - 결정 가이드
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# 비동기식 처리

이 가이드를 사용하여 각 사용 사례에 적합한 Salesforce 비동기 처리 접근 방식을 선택합니다.

## 가이드 개요

이 가이드는 Salesforce Platform에서 비동기 처리 요구 사항에 대한 올바른 접근 방식을 평가하는 데 도움이 됩니다. 각 접근 방식을 설명하며 그 강점과 한계를 자세히 전달합니다. 대부분의 접근 방식은 하나의 제품 기능에 기반하지만, 일부 접근 방식은 여러 기능을 조합하여 사용합니다. 가이드에는 각 접근 방식을 사용할 시점을 강조하는 사용 사례가 포함되어 있습니다.

비동기 처리는 아키텍처에 두 가지 주요 혜택을 제공합니다. 먼저 비동기 프로세스는 더 높은 거버너 제한을 가지므로 확장성이 향상됩니다. 두 번째로 비동기식 요청은 자체 스레드에서 실행되므로 사용자가 비동기식 과업이 백그라운드에서 실행되는 동안 다른 작업을 수행할 수 있습니다.

이 가이드는 Salesforce Platform 내에서 비동기 처리 기술 선택에만 중점을 두고 있습니다. 결정 프로세스를 돕는 다른 리소스는 [리소스 섹션](#자원)에 나와 있습니다.

## 이 가이드의 범위에 속하는 제품

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a>은 직원, 자율 AI 에이전트, 회사 데이터 및 애플리케이션을 신뢰할 수 있는 단일 시스템으로 통합하여 생산성과 고객 경험을 향상시킬 수 있는 종합적인 AI 기반 플랫폼입니다. 이를 통해 Customer 360 앱, Data Cloud, Slack을 연결하여 종단 간 자동화를 구현할 수 있습니다.</td>
    </tr>
  </tbody>
</table>

이 문서에서는 MuleSoft, Informatica, Commerce Cloud, Tableau, Marketing Cloud와 같은 다른 에코시스템의 기술을 다루지 않습니다.

## 서비스

- **비동기식 처리를 사용하기 전에 사용 사례가 패턴에 맞는지 확인하십시오.** 비동기 패턴에는 SLA가 없으며, 다중 총괄자 메커니즘이 적용되며, 라이센스를 기반으로 정의된 수용력 제한이 있을 수 있으며, Salesforce Platform 내 비동기 인프라에 할당된 리소스의 유한적인 특성으로 인해 처리 지연이 발생할 수 있습니다. 사용자가 작업을 계속하기 전에 시스템에서 응답해야 하는 시나리오에서 비동기 처리를 사용할 때 다음 제한 사항을 고려하십시오.
- **Salesforce를 통한 비동기 처리는 무한한 확장 요구를 충족하는 솔루션이 아닙니다.** Salesforce Platform은 무제한으로 확장되지 않으며 비동기 패턴에는 제한이 적용됩니다. 비동기 처리는 스레드를 사용하며, 이는 CPU가 명령 스트림을 실행하기 위해 필요한 컨텍스트 정보를 포함합니다. 스레드는 병렬로 실행할 수 있습니다. CPU에서 사용 가능한 스레드 수는 제한되어 있으므로, 플랫폼은 이 스레드를 최대한 효율적으로 활용하기 위한 메커니즘을 마련했습니다. 플랫폼의 [흐름 제어 메커니즘](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/async-fundamentals#%ED%94%8C%EB%A1%9C-%EC%A0%9C%EC%96%B4)은 조직이 너무 많은 스레드를 소비하고 다른 조직에 부정적인 영향을 미치지 않도록 방지합니다. 플랫폼의 [공정 사용 알고리즘](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/async-fundamentals#%EA%B3%B5%EC%A0%95%ED%95%9C-%EC%82%AC%EC%9A%A9)은 또한 조직이 각 메시지 유형에 사용할 수 있는 스레드 수를 제어합니다.
- **극심한 부하를 유발할 수 있는 이벤트를 고려하십시오.** 비동기 프로세스를 설계할 때 작업 부하 급증 및 감소를 예측 가능한 방식으로 관리할 수 있는지 확인하십시오. 구현 시 전력 중단과 같은 예기치 않은 이벤트를 어떻게 처리할지 고려하고 데이터 손실이나 기능 상실을 완화할 수 있는 안전 장치를 설계합니다.

## 제품 비교

이 표는 Salesforce와 함께 비동기 처리에 사용할 수 있는 도구의 개요를 제공합니다. 의사 결정 프로세스 동안 각 도구의 주요 특성을 검토하려면 이 표를 참조하십시오. 아키텍처에 적합한 도구를 선택하는 데 도움이 되는 [사용 사례](#사용-사례) 및 [결정 지점](#결정-지점)을 참조하십시오.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>접근 방식</th>
      <th>설명</th>
      <th>필요한 기술</th>
      <th>라이센스 및 제한</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Queueable Apex</b></td>
      <td>장기 실행 데이터베이스 작업 또는 외부 웹 서비스 콜아웃과 관련된 프로세스에 사용합니다. Queueable Apex는 작업 ID 지원, 비원시 타입 지원, 그리고 작업 체이닝 기능을 제공합니다.</td>
      <td>프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">라이센스 수는 제한을 늘릴 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>배치 Apex</b></td>
      <td>레코드 집합을 분할하고 관리 가능한 청크로 처리하여 수백만 개의 레코드를 포함하는 복잡한 장기 실행 프로세스를 구축합니다.</td>
      <td>프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">라이센스 수는 제한을 늘릴 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>예약된 Apex</b></td>
      <td>Cron 식으로 정의된 예약된 시간에 Apex 실행합니다. Cron 식을 통해 Apex 예약하는 작업은 비동기식 프로세스이지만, 작업이 시작되면 기본 코드가 동기식으로 실행됩니다.</td>
      <td>프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">라이센스 수는 제한을 늘릴 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>Apex 계속 콜아웃</b></td>
      <td>동기 트랜잭션 컨텍스트에서 실행되는 Apex 메서드의 콜아웃을 실행합니다.</td>
      <td>프로 코드</td>
      <td>아니요</td>
    </tr>
    <tr>
      <td><b>비동기 경로(레코드 트리거 플로)</b></td>
      <td>독자적으로 실행하고자 하는 작업을 수행합니다. 플로를 트리거한 레코드의 일부가 아닌 관련 레코드의 값을 업데이트할 때 발생하는 혼합 DML 오류를 방지합니다.</td>
      <td>낮은 코드</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">라이센스 수와 유형에 따라 제한이 증가할 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>예약 경로(커밋 후 플로우)</b></td>
      <td>트리거 이벤트 후 동적으로 예약된 시간(예: 레코드가 생성, 업데이트 또는 삭제된 경우)에 실행합니다.</td>
      <td>낮은 코드</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">라이센스 수와 유형에 따라 제한이 증가할 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>예약된 플로우</b></td>
      <td>지정된 시간 및 반복 빈도(매일, 매주 또는 한 번)에 백그라운드에서 플로우를 실행하여 레코드 배치에 대한 작업을 수행합니다.</td>
      <td>낮은 코드</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">라이센스 수와 유형에 따라 제한이 증가할 수 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>플랫폼 이벤트 트리거</b></td>
      <td>Salesforce와 외부 시스템을 느슨하게 결합하고, Salesforce Platform 내의 비동기 구성 요소 간 통신을 가능하게 합니다.</td>
      <td>로우 코드 + 프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">대용량 플랫폼 이벤트 사용 사례에는 애드온 라이센스가 필요합니다.</a></td>
    </tr>
    <tr>
      <td><b>변경 데이터 캡처</b></td>
      <td>데이터베이스 트랜잭션이 커밋된 후 비동기식으로 변경 이벤트를 수집하고 처리합니다.</td>
      <td>프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">기본 할당을 넘어 확장하려면 애드온 라이센스가 필요합니다.</a></td>
    </tr>
    <tr>
      <td><b>Bulk API</b></td>
      <td>많은 레코드를 비동기적으로 삽입, 업데이트, 업서트, 쿼리 또는 삭제하고 나중에 결과를 처리합니다.</td>
      <td>프로 코드</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">제한이 있습니다.</a></td>
    </tr>
    <tr>
      <td><b>Lightning 작업</b></td>
      <td>사용자가 페이지를 완전히 새로 고칠 필요 없이 Lightning 페이지가 서버와 상호 작용하도록 허용합니다.</td>
      <td>낮은 코드</td>
      <td>아니요</td>
    </tr>
  </tbody>
</table>

## 결정 지점

이 표에는 사용할 비동기식 도구를 결정할 때 고려해야 할 사항의 개요가 포함되어 있습니다.

<table>
  <tbody>
    <tr>
      <td><b>필수 기술</b></td>
      <td>이 가이드에 설명된 일부 도구에는 코드가 필요하며, 다른 도구는 선언적으로 구성할 수 있습니다. 옵션을 고려할 때 팀 구성원이 보유한 기술 집합을 생각해 보십시오. 초기 구현을 위해 개발자를 사용할 수 있는 경우(예: 구현 파트너를 통해) 나중에 솔루션을 수정해야 할 수도 있다는 점에 유의하십시오. 유지보수 팀에 개발자가 부족할 경우 로우 코드 옵션이 더 적합할 수 있습니다.</td>
    </tr>
    <tr>
      <td><b>적용되는 플랫폼 제한 유형</b></td>
      <td>실행에 적용되는 <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">제한</a>의 유형을 결정합니다. 솔루션을 설계할 때 매일 선택한 접근 방식의 거버너 제한에 트랜잭션의 양과 빈도가 어떻게 계산되는지 주의 깊게 생각합니다. 매일 발생할 실행 횟수를 계산합니다. 계산된 값이 선택한 도구와 연결된 제한에 속하는지 확인합니다.</td>
    </tr>
    <tr>
      <td><b>대기 시간</b></td>
      <td>플랫폼에서 처리 결과를 얼마나 빠르게 사용할 수 있는지 결정합니다. 일부 접근 방식에서는 변경 사항이 거의 즉시 적용되지만, 다른 접근 방식에서는 분 또는 시간으로 변경될 수 있습니다.</td>
    </tr>
  </tbody>
</table>

## 사용 사례

비동기 처리를 위한 도구를 선택할 때 먼저 조직의 요구 사항 및 사용 가능한 자원을 평가합니다. 목표는 구현 및 유지 보수 비용을 최소화하지만 확장성을 유지하고 제한 위반 가능성을 최소화하는 도구를 선택하는 것입니다. 이 목표는 앞서 요약된 기술적 고려 사항 및 팀 구성에 따라 다릅니다.

Salesforce에서 비동기 주문 프로세스를 고려하십시오. 주문이 저장되면 항목을 패킹하고 배송하는 방법에 대한 특별 지침이 포함된 외부 창고 관리 시스템에 메시지를 트리거합니다. 주문하는 사용자는 창고 관리 시스템의 즉각적인 응답이 필요하지 않으므로 비동기식으로 요청을 보낼 수 있습니다. 비동기 처리를 사용하면 사용자가 응답을 기다리지 않고 작업을 계속할 수 있습니다.

이 사용 사례의 경우 Apex를 사용하여 구현할 수 있습니다. 이 접근 방식은 팀에 프로 코드 솔루션을 유지 관리할 수 있는 Apex 개발자가 있는 경우에만 작동합니다. 그렇지 않으면 선언적 접근 방식이 더 적합합니다. 또한 다른 도구에 다른 집합의 [제한](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)이 적용된다는 점에 유의하십시오.

다음 표에서 왼쪽 끝의 열에 일반적인 사용 사례를 나열하고 설명을 확인할 수 있습니다. _첫 번째 선택_ 열은 해당 사용 사례를 충족하는 데 사용되는 가장 일반적인 접근 방식과 그 선택 이유를 함께 제공합니다. 이를 분석의 시작점으로 사용하십시오. 첫 번째 선택 접근 방식에는 사용 사례에서 작동하지 않는 제한 사항이 있을 수 있습니다.

<table>
  <thead>
    <tr>
      <th>사용 사례</th>
      <th>설명</th>
      <th>첫 번째 선택 접근 방식</th>
      <th>근거</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>고성능 배치 처리</b></td>
      <td>수천 또는 수백만 개의 레코드를 효율적으로 처리해야 하는 자동화</td>
      <td>배치 <b>Apex</b></td>
      <td>배치 Apex는 플랫폼과의 인터페이스 및 높은 처리 속도를 위한 다양한 API를 제공합니다.</td>
    </tr>
    <tr>
      <td><b>데이터 정리 작업</b></td>
      <td>데이터를 정리하는 작업으로, 정기적이거나 필요에 따라 실행됩니다. 중복 제거, 주소 확인 또는 데이터 통합을 예로 들 수 있습니다.</td>
      <td>배치 <b>Apex</b></td>
      <td>배치 Apex는 플랫폼과의 인터페이스 및 높은 처리 속도를 위한 다양한 API를 제공합니다.</td>
    </tr>
    <tr>
      <td><b>야간 롤업 작업</b></td>
      <td>영업일이 끝날 때 롤업 데이터를 계산하는 작업입니다.</td>
      <td>배치 <b>Apex</b></td>
      <td>배치 Apex는 플랫폼과의 인터페이스 및 높은 처리 속도를 위한 다양한 API를 제공합니다.</td>
    </tr>
    <tr>
      <td><b>레코드 트리거 로직</b></td>
      <td>레코드 업데이트에 대한 응답으로 논리를 실행합니다.</td>
      <td><i>다른</i></td>
      <td>동료 결정 가이드, <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/record-triggered">레코드 트리거 이벤트 자동화</a>를 참조하십시오. 대기 가능한 Apex, 배치 Apex, 예약된 Apex, 예약된 플로, 비동기 경로 플로, 그리고 Change Data Capture 등 비동기 사용 사례에 대한 결정 트리가 포함되어 있습니다.</td>
    </tr>
    <tr>
      <td><b>개체 그래프를 통한 연쇄 업데이트</b></td>
      <td>사용자의 저장 작업을 빠르게 완료할 수 있도록 하며, 다른 개체에 대한 연쇄 업데이트는 비동기적으로 실행되도록 연기됩니다.</td>
      <td>대기 가능한 <b>Apex</b></td>
      <td>대기 가능한 Apex는 업데이트 체인을 일련의 비동기 트랜잭션으로 분할할 수 있는 강력한 체이닝 기능을 제공합니다.</td>
    </tr>
    <tr>
      <td><b>레코드별 예약된 처리</b></td>
      <td>레코드에 고유한 향후 동적 날짜(예: 마감 날짜 3일 전)의 자동화</td>
      <td>예약 경로가 있는 <b>플로</b></td>
      <td>예약 경로는 플로의 고유한 장점이며, 레코드의 데이터가 변경될 경우 해당 경로의 예약, 취소 및 재예약을 플랫폼이 자동으로 처리합니다.</td>
    </tr>
    <tr>
      <td><b>여러 느린 외부 서비스를 병렬로 호출하기</b></td>
      <td>동기 실행 중에는 전체 실행 시간을 최적화하기 위해 여러 외부 서비스를 병렬로 호출합니다.</td>
      <td><b>Apex</b> Continuation 콜아웃</td>
      <td>느리게 실행되는 여러 콜아웃을 병렬로 실행하도록 허용하면 작업을 완료하는 전체 시간이 최소화됩니다.</td>
    </tr>
    <tr>
      <td><b>외부 시스템에서 레코드의 데이터 마이그레이션</b></td>
      <td>대량의 레코드를 외부 시스템에서 Salesforce Platform으로 이동합니다. 일회성 또는 정기적으로 예약된 프로세스입니다.</td>
      <td><b>대량</b> <b>API</b></td>
      <td>이는 데이터 마이그레이션을 위한 가장 효율적이고 제한적인 접근 방식입니다.</td>
    </tr>
    <tr>
      <td><b>외부 시스템에서 추가 논리 실행</b></td>
      <td>플랫폼에서 외부 시스템에 이벤트를 알린 후 해당 시스템이 비동기식으로 이벤트를 처리할 수 있도록 합니다.</td>
      <td><b>플랫폼 이벤트</b> 또는 <b>변경 데이터 캡처</b></td>
      <td>pub-sub 모델은 여기에서 가장 적합하며, 준비가 되면 외부 시스템에서 이벤트를 처리할 수 있습니다. 이 패턴에 대한 자세한 내용은 <a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/event-driven">이벤트 구동 아키텍처</a>를 참조하십시오.</td>
    </tr>
  </tbody>
</table>

사용 사례 테이블은 각 사용 사례에 가장 적합한 접근 방식을 안내합니다. 그러나 First Choice 기술이 사용 사례의 특정 요구 사항에 얼마나 적합한지 확인해야 합니다. 특히, 선택한 접근 방식이 귀하의 조직에 적용되는 governor 제한을 준수할 수 있는지 확인합니다.

사용 사례에 대한 후보 접근 방식을 식별하면 [비동기 처리 기본 사항 가이드](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/async-fundamentals)가 솔루션을 철저하게 검증하는 데 도움이 됩니다.

## 자원

결정 프로세스에 도움이 되는 추가 자원은 다음과 같습니다.

- 플랫폼 비동기 기술 각각을 자세히 살펴봅니다. [비동기식 처리 기본 사항](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/async-fundamentals)
- 레코드 트리거에 대한 Apex와 플로 간의 선택: [레코드 트리거 이벤트 자동화](https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/record-triggered)
- 비동기 통합 패턴에 대한 정보: [이벤트 중심 아키텍처](https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/event-driven)
