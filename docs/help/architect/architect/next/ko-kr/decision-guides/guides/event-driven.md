---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 37803d48a10500279fe6015d4a6247ec96e1636c53287f40e260f1b067cc8477
title: 이벤트 중심 아키텍처
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/decision-guides/guides/event-driven.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/event-driven.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8071099c2758a9cc24e5e5f55221e3c40d7fc7678f7d9ee8f1f509fe480c5123
products:
  - 결정 가이드
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# 이벤트 중심 아키텍처에 적합한 도구 및 패턴 사용

이벤트 기반 아키텍처는 시스템 또는 응용 프로그램 상태 변경을 전달하는 이벤트의 효율적인 생산 및 소비를 지원합니다. 이벤트 기반 아키텍처는 시스템 간의 유연한 연결을 가능하게 하고, 여러 시스템에 걸쳐 프로세스 및 거의 실시간 업데이트를 지원합니다. 이벤트 기반 아키텍처의 장점은 쉽게 확인할 수 있지만 구현 세부 사항은 항상 명확하지 않습니다. 이벤트 중심 아키텍처 패턴에서 고려해야 할 기능은 무엇입니까? 이러한 패턴이 해결하는 특정 문제는 무엇입니까? 솔루션에 적용되는 특별 고려 사항은 무엇입니까? 솔루션을 해결하기 위한 최적의 패턴은 무엇입니까?

## 가이드 개요

이 가이드는 Salesforce 기술을 사용하여 작업할 때 최적의 이벤트 중심 아키텍처를 구축하는 데 사용되는 패턴을 제공합니다. 또한 Salesforce에서 사용할 수 있는 이벤트 도구를 설명하고, 여러 사용 사례에 대한 도구 권장 사항을 제공합니다. Salesforce와 관련된 데이터 수준 통합에 대한 자세한 내용은 [데이터 통합 결정 가이드](https://staging.architect.salesforce.com/docs/architect/ko-kr/decision-guides/guide/data-integration)를 참조하십시오.

## 서비스

- **요청에 대한 동기식 응답이 필요하지 않은 프로세스에 이벤트 기반 아키텍처를 사용합니다.** 이 가이드에 설명된 패턴은 데이터 일관성, 확장성, 재사용을 위해 고안되어, 조직의 애플리케이션 환경이 발전함에 따라 기술 부채를 최소화할 수 있습니다. (자세한 내용은 [Well-Architected - Reliability](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html)를 참조하십시오.)

- **MuleSoft 또는 다른 Enterprise Service Bus(ESB) 솔루션이 기존 환경의 일부인 경우 가능한 경우 이를 사용하십시오.** 해당 솔루션은 이벤트 중심 아키텍처 패턴을 지원하도록 고안되었으며, 엔터프라이즈 전체에서 통합을 재사용할 수 있는 강력한 기능을 갖추고 있습니다.

- **스트리밍 API를 비롯한 다른 API를 사용하여 자체 이벤트 처리기를 구축하는 대신 향후 게시/구독 패턴에 Pub/Sub API를 사용하십시오.** 이제 Pub/Sub API가 정식 출시되었으므로 새 게시/구독 패턴에 사용하십시오. 가능한 경우 스트리밍 API 또는 사용자 정의 Apex 서비스와 같은 다른 플랫폼 API를 사용하여 기존 이벤트 통신을 Pub/Sub API로 마이그레이션할 계획입니다.

- **플랫폼 이벤트 및 변경 데이터 수집(CDC)은 다른 시스템에서 사용해야 하는 레코드 및 필드 변경 사항을 게시하는 데 가장 적합한 메커니즘입니다.** 새 구현에 PushTopic 및 일반 이벤트를 사용하지 않는 것이 좋습니다. Salesforce는 현재 기능 내에서 PushTopic 및 일반 이벤트를 계속 지원하지만, 이 기술에 추가 투자할 계획은 없습니다.

## 적용 범위 내 제품

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Platform</a>은 직원, 자율 AI 에이전트, 회사 데이터 및 애플리케이션을 신뢰할 수 있는 단일 시스템으로 통합하여 생산성과 고객 경험을 향상시키는 종합적인 AI 기반 플랫폼입니다. 이를 통해 Customer 360 앱, Data Cloud, Slack을 연결하여 엔드 투 엔드 자동화를 실현하고, '에이전틱 엔터프라이즈'를 구축할 수 있습니다.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a>은 조직이 온프레미스 및 클라우드 환경 전반에서 애플리케이션, 데이터, 장치를 연결할 수 있는 Salesforce의 선도적인 통합 플랫폼입니다. MuleSoft는 시스템 전반에서 데이터를 잠금 해제하고, 확장 가능한 통합 및 자동화 프레임워크를 개발하고, 차별화되고 연결된 환경을 빠르게 만들 수 있는 플랫폼을 제공하는 플랫폼입니다.</td>
    </tr>
  </tbody>
</table>

## 결정 지점

이벤트 중심 아키텍처(EDA)는 거의 실시간 알림이 필요하며, 대용량 또는 복잡한 메시지에 대한 처리 부하를 배포하고, 대기열을 통해 연결 복원을 필요로 하는 IoT 및 모바일 장치와 같은 시스템을 통합하는 시나리오에 권장됩니다. 그러나 비동기 실행을 위해 설계되었으므로 즉각적이고 동기식 인적 응답이 필요한 프로세스에는 EDA를 구현해서는 안 됩니다. 또한 소스 데이터가 너무 드물게 변경되어 배치 처리와 같은 더 간단한 패턴으로도 충분한 경우에는 적합하지 않습니다.

### 이벤트 중심 아키텍처를 사용하는 경우

다음은 이벤트 중심 아키텍처에 적합한 몇 가지 일반적인 시나리오입니다.

<table style="width:100%">
<thead>
<tr><th scope="col">결정 지점</th><th scope="col">지침</th></tr>
</thead>
<tbody>
<tr><td><strong>거의 실시간 알림</strong></td><td>게시/구독, 폴아웃, 스트리밍과 같은 이벤트 기반 아키텍처 패턴은 여러 응용 프로그램이 상태 변경이나 레코드 업데이트를 거의 실시간으로 통지받아야 하는 경우에 잘 작동하는 경향이 있습니다.</td></tr>
<tr><td><strong>동시 처리</strong></td><td>게시/구독과 같은 패턴은 대용량 데이터 또는 매우 복잡한 메시지가 여러 시스템 간에 처리 부하를 배포해야 하는 시나리오에서 잘 작동하는 경향이 있습니다.</td></tr>
<tr><td><strong>대량 읽기</strong></td><td>전달된 메시지 및 대기열 패턴은 메시지 발생량이 급증하여 생성되는 메시지의 양이 구독자가 즉시 처리할 수 있는 능력을 초과할 경우에 일반적으로 사용됩니다.</td></tr>
<tr><td><strong>고용량 쓰기</strong></td><td>스트리밍 및 대기열 패턴은 조직이 메시지 생성량이 급증하는 여러 시나리오에서 잘 작동합니다.</td></tr>
<tr><td><strong>다른 시스템에 동일한 데이터 보내기</strong></td><td>게시/구독은 여러 시스템에 동일한 데이터를 보내야 하는 조직에서 꽤 일반적인 솔루션이지만 여기에서 다루는 대부분의 패턴으로 해결할 수 있습니다. 가장 적합한 항목을 찾으려면 자세히 검토하십시오.</td></tr>
<tr><td><strong>새 시스템 또는 장치의 자주 도입</strong></td><td>게시/구독, 스트리밍, 대기열 패턴은 전체 환경이 변화하고 새 시스템 및 장치가 정기적으로 추가되는 시나리오에서 잘 작동합니다. 이 시나리오에서는 새 시스템이나 장치가 단순히 이벤트 버스의 구독자가 되거나 대기열에 연결되기만 하면, 별도의 맞춤형 점대점 통합 없이 메시지 수신을 시작할 수 있습니다.</td></tr>
<tr><td><strong>IoT 장치</strong></td><td>IoT 장치는 일반적으로 자주 업데이트를 제공하고, 일부 시나리오에서는 메시지 급증이 발생할 수 있으므로, 스트리밍 및 대기열 패턴은 IT 환경에 통합할 때 잘 작동합니다.</td></tr>
<tr><td><strong>오프라인 모바일 장치 및 시스템</strong></td><td>품질이 낮거나 인터넷 액세스가 없거나 메시지가 전달될 때 오프라인 상태일 수 있는 시스템에서 작업해야 하는 모바일 장치는 대기열에 연결하고 다시 온라인 상태가 되면 관련 메시지를 검색할 수 있는 대기열 패턴을 활용할 수 있습니다.</td></tr>
</tbody>
</table>

대부분의 대규모 조직에는 다양한 기능을 갖춘 여러 시스템이 혼재하는 복잡한 IT 환경이 있습니다. 조직에 이벤트 기반 통합을 지원하지 않는 레거시 시스템이 있을 가능성이 있습니다. 또한, 시스템에서 지원하더라도 이벤트 기반 통합이 적합하지 않은 사용 사례가 있을 수 있습니다(예: 타사에서의 SFTP 파일 전송). 한 걸음 물러서서 조직의 전체 IT 환경을 살펴보면, 다른 아키텍처 솔루션과 마찬가지로 다양한 시나리오를 지원하기 위해 여러 패턴을 혼합해서 사용하게 될 것입니다. 이벤트 기반 방식을 통합의 기본 접근법으로 삼기로 결정했다면, 이를 도구 상자에 추가하는 또 하나의 도구로 생각하십시오. 올바른 시나리오에서 사용할 수 있고 사용해야 하지만 모든 시스템에 적용되는 접근 방식은 아닙니다. 포괄적인 통합 전략을 개발하면 이 가이드에 설명된 패턴이 적절하거나 적절하지 않을 때를 판단하는 데 도움이 됩니다.

### 이벤트 중심 아키텍처를 사용하지 않는 경우

많은 시나리오에서 이벤트 기반 아키텍처가 요구되며, 일부 시나리오에서는 가장 적합하지 않은 경우에도 이벤트 기반 아키텍처가 작동할 수 있습니다. 그러나 일부 시나리오에서는 이벤트 중심 아키텍처를 사용해서는 안 됩니다. 다음은 다음 시나리오를 식별하는 데 도움이 되는 몇 가지 결정 지점 질문입니다.

<table style="width:100%">
<thead>
<tr><th scope="col">결정 지점</th><th scope="col">질문할 지침/질문</th></tr>
</thead>
<tbody>
<tr><td><strong>비즈니스 요구 사항</strong></td><td>[이벤트 중심 아키텍처 사용 시기](#이벤트-중심-아키텍처를-사용하는-경우) 섹션에 설명된 기능에 대한 실제 비즈니스 요구 사항이 있습니까?</td></tr>
<tr><td><strong>기술 요구 사항</strong></td><td>데이터 가상화, 배치 또는 요청/응답과 같은 다른 패턴에 맞는 통합을 설계하고 있습니까? 다시 말해, 맞지 않는 것을 억지로 끼워 맞추려고 하고 있지는 않습니까?</td></tr>
<tr><td><strong>사람들이 응답을 기다리는 과정</strong></td><td>대상 시스템에서 응답을 대기하는 사람이 포함된 통합은 비동기 실행을 위해 설계되었으므로 응답 시간을 보장할 수 없으므로 이벤트 중심 아키텍처에 적합하지 않습니다. 기술 솔루션을 구현하기 전에 이와 같은 프로세스가 조직에 최적인지 고려하십시오. 자세한 내용은 [Well-Architected - Operational Excellence](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence.html)를 참조하십시오.</td></tr>
<tr><td><strong>변경이 드문 소스 데이터</strong></td><td>소스 시스템의 데이터가 자주 변경되지 않아 정기적인 업데이트가 충분할 경우 이벤트 기반 패턴 대신 [배치 패턴](https://developer.salesforce.com/docs/atlas.en-us.integration_patterns_and_practices.meta/integration_patterns_and_practices/integ_pat_batch_data_sync.htm)를 사용하여 아키텍처를 간소화할 수 있습니다.</td></tr>
<tr><td><strong>구현 요구 사항</strong></td><td>귀하의 솔루션에 포함된 대부분의 시스템이 이벤트 기반 아키텍처를 지원합니까? 업그레이드, 사용자 정의 또는 미들웨어 등 지원되지 않는 시스템에서 이벤트 기반 아키텍처를 사용하려면 어떻게 해야 합니까? 이러한 요구 사항을 충족하기 위해 얼마나 많은 노력이 필요합니까?</td></tr>
<tr><td><strong>메시지 구조 안정성</strong></td><td>메시지 구조는 얼마나 자주 변경되어야 합니까? 이러한 변경 사항이 영향을 받는 시스템 및 수정 프로세스는 무엇입니까?</td></tr>
<tr><td><strong>조직 거버넌스</strong></td><td>모든 이해당사자가 메시지 구조, 트리거, 기타 아키텍처 및 프로세스 관련 결정에 대한 변경 사항을 파악하고 고려할 수 있도록 관리 구조가 마련되어 있습니까?</td></tr>
<tr><td><strong>필요한 역량</strong></td><td>귀하의 직원이 이벤트 기반 아키텍처에 대한 경험이 있고 이를 지원할 수 있습니까?</td></tr>
</tbody>
</table>

## 사용 사례

다양한 이벤트 중심 아키텍처 패턴이 있습니다. 일부는 이벤트 기반 이외의 특별한 요구 사항이 없는 사용 사례에 적용할 수 있는 일반 용도 패턴입니다. 예를 들어, [좋게 설계 - 신뢰성](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html)을 참조하십시오. 여기에서 논의된 특정 사용 사례, 예를 들어 대용량 데이터가 연관된 통합이나 메시지의 장기 보관이 요구되는 시나리오 등에는 다른 패턴도 적용할 수 있습니다.

### 패턴 한눈에 보기

아래 표는 이 문서에 정리된 패턴의 속성을 비교합니다. 지정된 사용 사례에 대한 잠재적인 패턴을 식별해야 하는 경우 빠른 참조로 사용합니다.

<table style="width:100%">
<thead>
<tr><th scope="col">패턴</th><th scope="col">거의 실시간</th><th scope="col">고유 메시지 복사본</th><th scope="col">전달 보장</th><th scope="col">메시지 크기 줄이기</th><th scope="col">데이터 변환</th></tr>
</thead>
<tbody>
<tr><td>게시/구독</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>Fanout</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>전달된 메시지</td><td>✓</td><td></td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>스트리밍</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
<tr><td>대기열</td><td>✓</td><td>✓</td><td>✓</td><td></td><td></td></tr>
</tbody>
</table>

### 이벤트 중심 아키텍처용 도구

Salesforce는 이벤트 기반 사용 사례를 해결하는 데 도움이 되는 여러 가지 도구를 제공합니다. 이 표에는 사용 가능한 도구의 개요가 포함되어 있습니다.

<table style="width:100%">
<thead>
<tr><th scope="col"></th><th scope="col">도구</th><th scope="col">설명</th><th scope="col">필요한 기술</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>API 계층을 사용하여 데이터 통합을 활성화하는 플랫폼입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>Pub/Sub API용 커넥터 - 플랫폼 이벤트 게시 및 구독, 실시간 이벤트 모니터링, 변경 데이터 수집 이벤트를 위한 단일 인터페이스를 제공합니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">MuleSoft Anypoint JMS Connector</a></td><td>JMS(Java Message Service) 사양을 구현하는 메시지 서비스의 대기열 및 주제에 메시지를 보내고 받을 수 있는 커넥터입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>Apache Kafka와 엔터프라이즈 애플리케이션 및 서비스 간에 데이터를 이동하는 커넥터입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">MuleSoft Anypoint Solace 커넥터</a></td><td>JCSMP Java SDK를 사용하는 네이티브 API 통합을 사용하는 Solace PubSub+ 이벤트 브로커용 커넥터</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">MuleSoft Anypoint MQ Connector</a></td><td>고객이 응용 프로그램 간에 고급 비동기식 메시지를 수행할 수 있는 멀티테넌트 클라우드 메시지 서비스입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">MuleSoft Anypoint MQTT 커넥터</a></td><td>MQTT(Message Queuing Telemetry Transport) v3.x 프로토콜을 준수하는 MuleSoft 확장 기능입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">MuleSoft Anypoint AMQP 커넥터</a></td><td>응용 프로그램이 AMQP 0.9.1 준수 브로커를 사용하여 메시지를 게시하고 소비할 수 있도록 하는 커넥터입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">MuleSoft Anypoint 이벤트 구동(Async) API</a></td><td>이벤트, 채널, 전송 계층으로 분리하여 이벤트 기반 API의 게시를 지원하는 산업 중립적인 언어입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>고객이 응용 프로그램 간에 고급 비동기식 메시지를 수행할 수 있는 멀티테넌트 클라우드 메시지 서비스입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">MuleSoft Anypoint Data Streams</a></td><td>스트리밍 데이터를 게시하고 구독하는 MuleSoft Anypoint 내에서 사용할 수 있는 프레임워크입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Apache Kafka on Heroku</a></td><td>Heroku 플랫폼과 완전히 통합되어 Apache Kafka를 서비스로 제공하는 Heroku 애드온입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">변경 데이터 캡처</a></td><td>Salesforce 레코드의 변경 사항을 게시하는 변경 이벤트 로그입니다. 변경 사항에는 새 레코드 만들기, 기존 레코드 업데이트, 레코드 삭제, 레코드 삭제 취소가 포함됩니다.</td><td>로우코드에서 프로 코드까지</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">아웃바운드 메시지</a></td><td>Salesforce 내에서 필드 값이 업데이트될 때 외부 끝점에 XML 메시지를 보내는 작업입니다.</td><td>낮은 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">플랫폼 이벤트</a></td><td>사용자 정의 이벤트 데이터가 포함된 안전하고 확장 가능한 메시지입니다.</td><td>로우코드에서 프로코드까지</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>플랫폼 이벤트, 변경 데이터 수집 이벤트 및/또는 실시간 이벤트 모니터링 이벤트에 대한 구독을 지원하는 API입니다.</td><td>프로 코드</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">이벤트 릴레이</a></td><td>Salesforce에서 Amazon EventBridge로 전송할 플랫폼 이벤트 및 변경 데이터 수집 이벤트를 활성화합니다. 이벤트 릴레이는 AWS Eventbridge에만 연결됩니다.</td><td>낮은 코드</td></tr>
<tr><th scope="row"></th><td></td><td></td><td></td></tr>
</tbody>
</table>

### 게시/구독

핵심 응용 프로그램 내에서 중요한 레코드가 상태를 변경하는 경우(예: 주문 상태가 "처리 중"에서 "배송됨"으로 변경됨) 여러 다른 시스템에서 각 과업을 수행하기 위해 거의 실시간으로 알림을 요구할 수 있습니다. 이러한 변경 사항의 용량이 많고 메시지가 복잡한 경우 특정 비즈니스 요구 사항이 발생하므로 기존 지점 간 통합이 부담스럽고 유지 관리하기 어려울 수 있습니다. 모든 종속 응용 프로그램에 대해 취약한 사용자 정의 연결을 설정하면 기술 부채가 발생하고 조직의 신속한 확장 능력이 저하됩니다. 소스 시스템을 모든 소비 시스템에 직접 연결하지 않고 이러한 자주 발생하는 데이터 동기화를 관리하려면 강력한 통합 접근 방식이 필요합니다.

#### 게시/구독 패턴

아래 다이어그램은 이벤트 버스를 통해 데이터를 공유하는 여러 게시자 및 구독자가 있는 일반적인 게시/구독 패턴을 보여줍니다. 이 기본 패턴은 이 가이드의 나머지 부분에서 찾을 수 있는 더 구체적인 패턴의 기반이 됩니다. 이 패턴의 일부 주요 특성은 다음과 같습니다.

- 게시자와 구독자 간에 직접적인 연결이 없습니다. 게시자는 단순히 이벤트 버스에 메시지를 보내기만 하면, 이벤트 버스가 해당 메시지를 수신하려는 모든 시스템에 이를 브로드캐스트합니다.

- 동일한 시스템이 게시자이자 구독자일 수도 있습니다.

- 시스템에서 여러 유형의 이벤트를 게시하거나 구독할 수 있습니다.

- 이 가이드의 모든 패턴과 마찬가지로, 게시/구독 패턴은 원격 프로시저 호출(RPI) 또는 단순히 ["발사 후 잊기"](https://staging.architect.salesforce.com/docs/architect/ko-kr/fundamentals/guide/integration-patterns#%EC%9B%90%EA%B2%A9-%ED%94%84%EB%A1%9C%EC%84%B8%EC%8A%A4-%ED%98%B8%EC%B6%9C---fire-and-forget)로 알려진 일반적인 통합 패턴 범주에 속합니다.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Publish - Subscribe L2.png" alt="이 레벨 2 다이어그램은 여러 게시자, 여러 구독자, 이벤트 버스의 채널을 통해 전달되는 여러 이벤트를 포함하는 게시/구독 패턴의 예를 보여줍니다. 이 패턴에서는 동일한 시스템이 모두 게시자와 구독자이고 시스템이 여러 이벤트를 구독할 수 있습니다.">

#### 게시/구독 패턴과 관련된 도구

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">이벤트 흐름 및 동작</th><th colspan="2" scope="colgroup">페이로드 고려 사항</th></tr>
<tr><th scope="col">사용 가능한 도구</th><th scope="col"></th><th scope="col">필요한 기술</th><th scope="col">게시 via</th><th scope="col">구독을 통해</th><th scope="col">재생 기간</th><th scope="col">페이로드 구조</th><th scope="col">페이로드 제한</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/general/">Anypoint Platform</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성됨</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성됨</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">MuleSoft Anypoint JMS Connector</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성됨</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성됨</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">MuleSoft Anypoint Solace 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성됨</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">MuleSoft Anypoint MQ Connector</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">MuleSoft Anypoint MQTT 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">MuleSoft Anypoint AMQP 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/release-notes/platform/event-driven-api">MuleSoft Anypoint 이벤트 구동(Async) API</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Heroku의 Apache Kafka</a></td><td>프로 코드</td><td>API, Heroku Postgres의 레코드 변경 사항</td><td>N/A</td><td>1~6주</td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의됨</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의됨</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">변경 데이터 수집</a></td><td>로우코드~프로코드</td><td>레코드 변경 사항</td><td>Apex, API, Lightning 웹 구성 요소(LWC)</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">사전 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging.htm">아웃바운드 메시지*</a></td><td>낮은 코드</td><td>플로 및 워크플로 규칙</td><td>N/A</td><td>24시간</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_om_outboundmessaging_wsdl.htm">사용자 정의됨</a></td><td>메시지당 100개의 알림</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">플랫폼 이벤트</a></td><td>로우코드에서 프로코드로</td><td>API(들), Apex, 플로</td><td>Apex, API, 플로, LWC</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>프로 코드</td><td>Pub/Sub API 또는 API, Apex, 플로</td><td>Pub/Sub API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">이벤트 릴레이**</a></td><td>낮은 코드</td><td>플랫폼 이벤트, 변경 데이터 수집</td><td>API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><td colspan="8">*Salesforce는 현재 기능 내에서 아웃바운드 메시지를 계속 지원하지만 이 기술에 대한 추가 투자를 계획하지 않습니다. **이벤트 릴레이는 AWS Eventbridge에만 연결됩니다.</td></tr>
</tbody>
</table>

### Fanout

조직이 모바일 장치에 푸시 알림 또는 SMS 메시지와 같은 대규모 클라이언트 응용 프로그램에 즉각적인 업데이트를 보내야 하는 경우, 모든 단일 수신자에 대해 고유한 전송을 만드는 기존 프로세스가 빠르게 확장성 병목 현상이 됩니다. 이 경우 핵심 비즈니스 요구 사항은 계정 경고 또는 중요한 서비스 변경 알림과 같은 단일 정보의 빠르고 고성능한 배포를 여러 엔드포인트 응용 프로그램에 동시에 수행하는 것입니다. 이 요구 사항을 충족하기 위한 간소화된 접근 방식은 모든 메시지를 단일 대기열을 통해 라우팅하는 것을 포함하며, 이는 모든 소비 시스템에 대한 이벤트 정보의 중앙 지점 역할을 합니다. 이 접근 방식은 여러 개의 별도의 메시지 사본을 관리할 필요가 없어 성능을 향상합니다.

#### Fanout 패턴

Fanout 패턴을 사용하면 단일 메시지 대기열을 통해 하나 이상의 대상(즉, 클라이언트 또는 구독자 수신)에 메시지가 전달됩니다. 구독자는 고유한 사본이 아닌 대기열에서 동일한 메시지를 검색합니다. (참고: 이는 성능을 향상시키지만, 특정 구독자가 메시지를 수신했는지 여부를 확인하기가 더 어려워질 수 있습니다.)


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Fanout L3.png" alt="이 레벨 3 문서 및 구현 다이어그램은 fanout 패턴의 예시를 보여줍니다. 레코드가 사용자 상호 작용, 플로우 또는 배치 작업을 통해 수정될 때 이벤트가 게시되어 하나의 대기열에 기록됩니다. 구독자 시스템에는 메시지 대기열에서 동일한 이벤트를 수신하는 여러 서비스가 있습니다.">

#### Fanout 패턴 관련 도구

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">이벤트 흐름 및 동작</th><th colspan="2" scope="colgroup">페이로드 고려 사항</th></tr>
<tr><th scope="col">사용 가능한 도구</th><th scope="col"></th><th scope="col">필요한 기술</th><th scope="col">게시 via</th><th scope="col">구독을 통해</th><th scope="col">재생 기간</th><th scope="col">페이로드 구조</th><th scope="col">페이로드 제한</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/jms-connector/latest/">MuleSoft Anypoint JMS Connector</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://github.com/SolaceProducts/pubsubplus-connector-mule-docs/blob/main/doc/user-guide.md">MuleSoft Anypoint Solace 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">MuleSoft Anypoint MQ Connector</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">MuleSoft Anypoint MQTT 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">MuleSoft Anypoint AMQP 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의됨</a></td><td>없음</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Heroku에서 Apache Kafka</a></td><td>프로 코드</td><td>API, Heroku Postgres의 레코드 변경 사항</td><td>N/A</td><td>1~6주</td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의됨</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의됨</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">변경 데이터 수집</a></td><td>로우코드에서 프로코드로</td><td>레코드 변경 사항</td><td>Apex, API, Lightning 웹 구성 요소(LWC)</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">사전 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">플랫폼 이벤트</a></td><td>로우코드에서 프로코드로</td><td>API(들), Apex, 플로</td><td>Apex, API, Flow, LWC</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>프로 코드</td><td>Pub/Sub API 또는 Apex, API, 플로</td><td>Pub/Sub API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">이벤트 릴레이*</a></td><td>낮은 코드</td><td>플랫폼 이벤트, 변경 데이터 수집</td><td>API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의됨</a></td><td>1MB</td></tr>
<tr><td colspan="8">*이벤트 릴레이는 AWS Eventbridge로만 데이터를 전송합니다.</td></tr>
</tbody>
</table>

### 전달된 메시지

일부 이벤트 시나리오는 동기화 및 변환 프로세스의 용량을 압도할 위험이 있는 메시지 볼륨의 상당한 유입 또는 이벤트 데이터를 처리하고 변환하는 데 필요한 복잡한 다단계 논리로 특징화됩니다.

일부 예는 다음과 같습니다.

- **계절 볼륨 급증:** 선택 제품이 "계절에 있음"일 때 온라인 소매업체가 경험하는 볼륨이 급증할 수 있습니다. 많은 고객이 동시에 구매하는 경우 생성된 이벤트 수가 일시적으로 동기화 및 변환 프로세스의 용량을 초과할 수 있습니다. 자세한 내용은 [Well-Architected - Reliability](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html#scalability-and-capacity-planning)를 참조하십시오.

- **사례 또는 청구 관리:** 서비스 기반 회사는 중단 시 사례 또는 청구 수가 급증할 수 있습니다.

- **복잡한 데이터 변환:** 메시지를 변환하기 위해 복잡한 논리가 필요한 조직은 변환할 수 없는 속도로 생성되는 이벤트가 걱정되는 경우가 많습니다.

#### 전달된 메시지 패턴

이 패턴은 변환할 수 없는 속도로 메시지가 생성되는 문제를 해결합니다. 스트리밍 메시지 플랫폼을 통합하고 메시지 처리 논리를 전용 구성 요소에 세분화하여 대용량 메시지 및 필수 데이터 조작을 신뢰할 수 있도록 합니다.

전달된 메시지 패턴은 메시지 처리 논리를 여러 구성 요소로 세분화하여 작동합니다.

- 한 구성 요소가 메시지 라우팅을 처리하여 필수 변환 및 최종 대상을 결정합니다.

- 별도의 구성 요소 집합은 다양한 메시지 변환 계층(예: 필드 매핑, 개체 관계 등)을 처리합니다.

- 마지막 구성 요소는 최종 수정된 메시지를 작성합니다.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Passed Messages L3.png" alt="이 레벨 3 문서 및 구현 다이어그램은 게시자, 구독자 및 메시지를 포함하는 전달된 메시지 패턴에 대한 프로세스 흐름의 예를 보여줍니다. 메시지는 여러 부분으로 분할되어 개별적으로 변환되고 구독자에게 전송되기 전에 다시 조립됩니다.">

#### 전달된 메시지 패턴과 관련된 도구

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">이벤트 흐름 및 동작</th><th colspan="2" scope="colgroup">페이로드 고려 사항</th></tr>
<tr><th scope="col">사용 가능한 도구</th><th scope="col"></th><th scope="col">필요한 기술</th><th scope="col">게시 via</th><th scope="col">구독을 통해</th><th scope="col">재생 기간</th><th scope="col">페이로드 구조</th><th scope="col">페이로드 제한</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Heroku에서 Apache Kafka</a></td><td>프로 코드</td><td>API, Heroku Postgres의 레코드 변경 사항</td><td>N/A</td><td>1~6주</td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">변경 데이터 캡처</a></td><td>로우코드에서 프로 코드까지</td><td>레코드 변경 사항</td><td>Apex, API, Lightning 웹 구성 요소(LWC)</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">사전 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">플랫폼 이벤트</a></td><td>로우코드에서 프로 코드까지</td><td>API(들), Apex, 플로</td><td>Apex, API, 플로우, LWC</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>프로 코드</td><td>Pub/Sub API 또는 API, Apex 플로</td><td>Pub/Sub API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">사용자 정의</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">이벤트 릴레이*</a></td><td>낮은 코드</td><td>플랫폼 이벤트, 변경 데이터 수집</td><td>API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의</a></td><td>1MB</td></tr>
<tr><td colspan="8">*이벤트 릴레이는 AWS Eventbridge로만 데이터를 전송합니다.</td></tr>
</tbody>
</table>

### 스트리밍

일부 프로듀서는 이벤트의 연속 스트림을 생성합니다. 일반적인 예로는 미디어 스트리밍으로서 자연스럽게 개별 이벤트로 발생하는 사용자 상호 작용이 수반됩니다. 핵심 스트리밍 환경을 차단하지 않고 여러 시스템이 동일한 사용자 동작에 동시에 반응해야 합니다.

음악 스트리밍 플랫폼에 대한 이벤트를 고려하십시오. 다음이 포함될 수 있습니다.

- 시작/일시 중지됨/ 건너뛰기 이벤트 추적

- 타임스탬프가 포함된 청취 세션 이벤트

- 재생 목록 만들기/수정 이벤트

- 소셜 공유 이벤트

- 오프라인 청취용 다운로드

#### 스트리밍 패턴

스트리밍 패턴에서 구독자는 각 이벤트 스트림에 액세스하고 수신된 정확한 순서대로 이벤트를 처리합니다. 각 구독자에게 각 메시지 스트림의 고유 사본이 전송되므로 구독자별 콘텐츠를 전달하고 어떤 구독자가 어떤 스트림을 수신하는지 식별할 수 있습니다.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Streaming - L3.png" alt="이 레벨 3 문서와 구현 다이어그램은 게시되는 이벤트 스트림의 예를 보여줍니다. 스트림을 수신하는 구독자는 이를 적절하게 처리합니다.">

#### 스트리밍 패턴과 관련된 도구

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">이벤트 흐름 및 동작</th><th colspan="2" scope="colgroup">페이로드 고려 사항</th></tr>
<tr><th scope="col">사용 가능한 도구</th><th scope="col"></th><th scope="col">필요한 기술</th><th scope="col">게시 via</th><th scope="col">구독을 통해</th><th scope="col">재생 기간</th><th scope="col">페이로드 구조</th><th scope="col">페이로드 제한</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mule-runtime/latest/streaming-about">MuleSoft Anypoint Data Streams</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Heroku에서 Apache Kafka</a></td><td>프로 코드</td><td>API(들), Heroku Postgres의 레코드 변경 사항</td><td>N/A</td><td>1~6주</td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>프로 코드</td><td>Pub/Sub API 또는 API, Apex 플로</td><td>Pub/Sub API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">사용자 정의</a></td><td>1MB</td></tr>
</tbody>
</table>

#### 스트리밍된 이벤트 주문 관리

스트림이 제대로 작동하려면 모든 이벤트와 관련 메시지가 올바른 순서에 있어야 합니다. 다른 시스템에서 스트림의 데이터를 소싱하는 경우 추가 주문 논리를 설계 프로세스의 일부로 통합해야 합니다.

### 대기열

대기열 사용 사례는 매우 흔합니다. 예를 들면 다음과 같습니다:

- **저품질 인터넷 연결:** 현장 서비스 조직이나 모바일 기기를 사용하는 팀이 품질이 낮거나 간헐적인 인터넷 환경에서 작업해야 하는 경우, 해당 기기의 애플리케이션이 대기열에 연결하여 연결이 복구되면 관련 메시지를 받아올 수 있으므로 대기열의 이점을 누릴 수 있습니다.

- **메시지 버퍼링:** 메시지 양이 가끔 구독자의 처리 용량을 초과하고, 대기 시간 증가가 추가 문제를 일으키지 않는 경우, 대기열은 초과 메시지를 저장하여 데이터 손실을 방지하는 버퍼 역할을 할 수 있습니다.

- **운송 관리:** 차량대를 모니터링해야 하는 물류 조직은 이 패턴을 사용하여 각 차량이 이동 중인 경로를 거의 실시간으로 보고 운전자가 가능한 한 효율적으로 운전하는지 확인할 수 있습니다.

- **IoT 장치:** 제조업체는 빠른 데이터 스트림을 생성하는 시스템을 자주 사용하며, 해당 스트림은 추가 시스템에 다운스트림 영향을 미칠 수 있습니다. 이 패턴은 여러 시스템에 걸친 재해적 오류가 발생하기 전에 사람이 개입해야 하는 이벤트의 시퀀스를 식별하는 데 사용할 수 있습니다.

#### 대기열 패턴

대기열 패턴에서 프로듀서는 대기열에 메시지를 보내고, 구독자가 메시지를 검색할 때까지 메시지를 보관합니다. 대부분의 메시지 대기열은 FIFO(First In, First Out, 선입선출) 순서를 따르며, 각각의 메시지는 검색된 후 삭제됩니다. 각 구독자에게는 고유한 대기열이 있으므로 추가 설정 단계가 필요하지만, 배달을 보장하고 어떤 구독자가 어떤 메시지를 수신했는지 식별할 수 있습니다.


<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Event Driven Architecture Diagrams - Queuing L3.png" alt="이 레코드가 수정될 때 이벤트가 게시되고 대기열에 기록되는 대기열 패턴의 예를 보여주는 레벨 3 문서 및 구현 다이어그램입니다. 가입자는 연결된 대기열에서 이벤트 사본을 수신하고 자신의 레코드에 적절한 업데이트를 수행합니다.">

#### 대기열 패턴과 관련된 도구

<table style="width:100%">
<thead>
<tr><th colspan="2" scope="colgroup"></th><th colspan="4" scope="colgroup">이벤트 흐름 및 동작</th><th colspan="2" scope="colgroup">페이로드 고려 사항</th></tr>
<tr><th scope="col">사용 가능한 도구</th><th scope="col"></th><th scope="col">필요한 기술</th><th scope="col">게시 via</th><th scope="col">구독을 통해</th><th scope="col">재생 기간</th><th scope="col">페이로드 구조</th><th scope="col">페이로드 제한</th></tr>
</thead>
<tbody>
<tr><th scope="row">MuleSoft</th><td><a href="https://docs.mulesoft.com/mq/">MuleSoft Anypoint MQ</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/4.3/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/salesforce-pubsub-connector/latest/">Salesforce Pub/Sub 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/kafka-connector/latest/">MuleSoft Anypoint Apache Kafka 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mq/mq-connectors">MuleSoft Anypoint MQ Connector</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/mqtt3-connector/latest/">MuleSoft Anypoint MQTT 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row"></th><td><a href="https://docs.mulesoft.com/amqp-connector/latest/">MuleSoft Anypoint AMQP 커넥터</a></td><td>프로 코드</td><td>API</td><td>API</td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy">구성된 대로</a></td><td><a href="https://docs.mulesoft.com/mule-runtime/latest/about-mule-message">사용자 정의</a></td><td>없음</td></tr>
<tr><th scope="row">Salesforce Platform</th><td><a href="https://elements.heroku.com/addons/heroku-kafka">Heroku에서 Apache Kafka</a></td><td>프로 코드</td><td>API(들), Heroku Postgres의 레코드 변경 사항</td><td>N/A</td><td>1~6주</td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의됨</a></td><td><a href="https://kafka.apache.org/documentation/#messageformat">사용자 정의</a></td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm">변경 데이터 캡처</a></td><td>로우코드에서 프로 코드로</td><td>레코드 변경 사항</td><td>Apex, API, Lightning 웹 구성 요소(LWC)</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_message_structure.htm">사전 정의됨</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm">플랫폼 이벤트</a></td><td>로우코드에서 프로 코드로</td><td>API, Apex, 플로우</td><td>Apex, API, 플로우, LWC</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">Pub/Sub API</a></td><td>프로 코드</td><td>Pub/Sub API 또는 API, Apex, 플로</td><td>Pub/Sub API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview">사용자 정의</a></td><td>1MB</td></tr>
<tr><th scope="row"></th><td><a href="https://help.salesforce.com/s/articleView?id=sf.ev_relay_intro.htm">이벤트 릴레이*</a></td><td>낮은 코드</td><td>플랫폼 이벤트, 변경 데이터 수집</td><td>API</td><td>3일</td><td><a href="https://developer.salesforce.com/docs/atlas.en-us.232.0.platform_events.meta/platform_events/platform_events_define_ui.htm">사용자 정의</a></td><td>1MB</td></tr>
<tr><td colspan="8">*이벤트 릴레이는 AWS Eventbridge로만 데이터를 전송합니다.</td></tr>
</tbody>
</table>

#### 메모리 및 저장소 관리

대기열 패턴의 비동기적 특성으로 인해 대기열에 추가되는 메시지와 검색되는 메시지 사이에 긴 지연이 있을 수 있습니다. 대기열에는 메시지를 보관하는 메모리 또는 저장소 공간이 필요하므로 무기한으로 증가할 수 없습니다. 즉, 대기열에 메시지가 충분히 누적되면 무기한으로 오프라인 상태인 구독자가 실패할 수 있습니다. 구독자의 처리 시간이 너무 길어지면 메시지 버퍼링이 동일한 영향을 미칠 수 있으며, 이로 인해 대기열에 많은 양의 메시지가 누적될 수 있습니다. 이러한 위험을 완화하려면 모든 메시지 대기열에 대한 철저한 저장소 요구 사항 분석을 수행하고 필요한 경우 메시지가 설정된 시간 내에 검색되지 않거나 사전 결정된 볼륨에 도달하면 대기열을 제거하고 비활성화하는 프로세스를 설계합니다.

## 비기능적 고려 사항

이전 섹션에 나열된 기능적 고려 사항 외에도 결정에 고려해야 할 비기능적 고려 사항도 있습니다.

### 점대점 통합에서의 마이그레이션

이벤트 기반 아키텍처가 조직에 적합하다고 확신하는 경우에도 이미 많은 점대점 통합이 있는 환경에서 시작할 수 있습니다. 모든 통합을 한 번에 대체하기 위해 프로젝트에 대한 자금을 확보하는 것은 어려울 수 있으며 일부 레거시 시스템에서는 이벤트 기반 아키텍처를 직접 사용할 수 없는 경우도 있습니다. 이러한 시나리오에서 가장 비즈니스에 중요한 애플리케이션을 먼저 변환한 다음, 향후 프로젝트에서 업데이트되거나 교체될 때 다른 시스템을 변환하여 더 느슨하게 연결된 아키텍처로 마이그레이션하는 증분 접근 방식을 취할 수 있습니다. 이 접근 방식을 통해 이벤트 버스에 새 애플리케이션을 쉽게 추가할 수 있으며, 시간이 지남에 따라 시스템이 계속해서 추가되면서 전반적인 IT 환경이 확장성과 탄력성을 유지할 수 있습니다.

### 느슨하게 연결된 시스템 내 트레이드오프

아키텍트로서 우리는 모든 아키텍처에 트레이드오프가 있다는 사실을 알고 있습니다. 이벤트 중심 아키텍처는 예외가 아닙니다. 매끄럽게 연결된 시스템으로 가득한 환경은 확장성이 높고 복원성이 뛰어나지만 고려해야 할 몇 가지 제약 사항도 있습니다.

- **전체적 통합 전략:** 사용하기로 결정한 도구 및 패턴과 상관없이 조직의 다양한 시스템에서 데이터를 공유하는 방법에 대한 전략을 수립하는 것부터 시작하는 것이 중요합니다. 이 전략에는 조직의 데이터 목표, 데이터를 공유할 수 있는 방법, 사용되는 패턴, 데이터 소스, 목표, 구조, 소유권 및 액세스 요구 사항이 포함되어야 합니다.

- **레거시 시스템 지원:** 조직에 단순히 이벤트 중심 아키텍처 패턴을 지원하지 않는 기존 시스템이 있을 수 있습니다. 해결 방법을 구축할 수 있지만(예: 이벤트를 구독한 후 다른 데이터 전송 수단을 통해 대상 시스템에 출력을 보내는 방식으로 진행 방법으로 작동하는 프로세스) 이 경우 다른 통합 방법을 고려할 수 있습니다.

- **메시지의 구조적 변경:** 게시자와 구독자 간에 초기 메시지 구조가 정의되고 동의되면 특히 구독자가 외부인 경우 변경하기 어려울 수 있습니다. 이 문제를 해결할 수 있는 몇 가지 방법이 있습니다. 버전이 지정된 엔드포인트를 사용할 수 있지만, 개발자가 너무 많은 버전을 동시에 유지하지 않도록 각 버전에 대해 명확한 라이프사이클을 정의하고 전달해야 합니다. Heroku 환경에 Apache Kafka가 포함되어 있다면, 스키마 레지스트리나 유사한 도구도 고려할 수 있지만, 환경 내의 다른 시스템에서도 이를 지원하고 실제로 사용해야 합니다.

- **게시자와 구독자 간 가시성 부족:** 대부분의 이벤트 중심 아키텍처 패턴에서 게시자는 구독자의 상태를 인식하지 못합니다. 따라서 모든 구독자가 오프라인 상태일 때 게시자가 중요한 메시지를 보내면, 그 메시지는 전달되지 않을 수 있습니다. 재생 기능을 사용하거나 모든 중요 메시지에 대해 별도의 서버에서 실행되는 중복 구독자를 추가하여 이 문제를 해결할 수 있습니다.

- **성능 병목:** 이벤트 중심 아키텍처가 확장되면, 너무 많은 게시자가 동시에 너무 많은 구독자에게 메시지를 보내려고 할 경우, 이벤트 버스가 메시지 전달의 병목 현상이 될 수 있습니다. 이벤트 버스에 할당된 메모리 및 처리 자원을 늘리거나 여러 이벤트 버스를 사용하여 다양한 유형의 메시지를 병렬로 처리하여 문제를 해결할 수 있습니다.

## 관련 모범 사례

이미 제공된 지침 외에도 다음 모범 사례도 고려하십시오.

### 이벤트 중심 아키텍처 구현

이벤트 중심 아키텍처를 구현하기 전에 정말로 이러한 아키텍처가 필요한지 먼저 고려하십시오. 이전 섹션에서는 각 이벤트 중심 아키텍처 패턴에 적합한 일반적인 비즈니스 시나리오를 설명합니다. [Well-Architected - Reliability](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html) 에서 자세히 읽을 수 있습니다. 이벤트 기반 아키텍처를 구현할 때 고려해야 할 챌린지를 검토하여 고려하는 패턴이 특정 사용 사례에 가장 적합한지 판단합니다.

이 가이드에 포함된 대부분의 시나리오에는 통합이 포함되어 있지만 이벤트 중심 아키텍처를 사용하여 예를 들어 플랫폼 이벤트를 사용하여 단일 Salesforce 조직 내에서 메시지를 보낼 수도 있습니다. 플랫폼 이벤트를 내부 메시징 시스템으로 사용하는 프로세스를 설계할 때 해당하는 [이벤트 할당 제한](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm)을 고려하십시오.

### 안티 패턴 피하기

이벤트 중심 아키텍처에 대한 안티 패턴은 Salesforce 조직 내에서 내부 커뮤니케이션에 대한 해결 방법으로 이벤트를 사용하여 발생하는 경우가 많습니다. 일반적인 안티 패턴은 다음과 같습니다.

- **동일한 이벤트 개체와 연결된 Apex 트리거에서 이벤트 게시:** 이렇게 하면 무한 트리거 루프가 생깁니다.

- **DML 트랜잭션이 완료되기 전에 Apex에서 이벤트 게시:** 트랜잭션이 실패하고 롤백되는 경우 즉시 게시 동작이 있는 게시된 이벤트는 롤백 동작에 포함되지 않습니다.

- **다음 자동화를 오케스트레이션하기 위해 Flow에서 이벤트 게시하기:** 여러 자동화 간의 논리를 조정하는 가장 좋은 방법은 [서브플로](https://developer.salesforce.com/docs/atlas.en-us.salesforce_vpm_implementation_guide.meta/salesforce_vpm_implementation_guide/vpm_designer_elements_subflow.htm) 또는 [플로 오케스트레이터](https://help.salesforce.com/s/articleView?id=sf.orchestrator_flow_orchestrator.htm)를 사용하는 것입니다.

- **런타임 종속성 만들기:** 패키지 간 통신을 용이하게 하기 위해 적절한 [단계](https://medium.com/salesforce-architects/5-anti-patterns-in-package-dependency-design-and-how-to-avoid-them-87bb50331cb8)를 거치지 않고 이벤트를 게시하지 마십시오.

- **불필요하게 큰 페이로드:** 요청할 때 페이로드에서 가능한 한 적은 양의 데이터를 보내서 받는 것이 가장 좋습니다. 사용자의 모든 작업이 잠재적으로 여러 요청을 생성할 수 있으며, 이러한 요청을 효율적으로 처리하는 것이 중요합니다. 필요보다 많은 데이터를 보내도 전송 속도가 느려지고 처리 시간이 늘어날 수 있습니다.

- **응용 이벤트의 비선별적 처리:** 응용 이벤트를 수신하는 구성 요소가 여러 개인 경우, 개발자는 이벤트 처리기가 실제로 필요하고 유용한 경우에만 실행되는지 확인해야 합니다. 예를 들어 Lightning 콘솔에서 포커스가 없는 탭에 포함된 구성 요소는, 보이지 않더라도 여전히 수신할 수 있습니다. 개발자는 백그라운드 유틸리티 항목을 유일한 수신자로 사용하거나 getEnclosingTabId()와 같은 다양한 기법을 활용하여, 이 구성 요소의 인스턴스가 포커스가 맞춰진 탭 내에 포함되어 있는지 판단함으로써 각 이벤트가 의도한 경우에만 처리되도록 할 수 있습니다.

- **플랫폼 이벤트의 게시 동작을 잘못 사용하는 경우:** 플랫폼 이벤트에는 즉시 게시(Publish Immediately) 및 커밋 후 게시(Publish After Commit)의 두 가지 게시 동작이 있습니다. 예를 들어, 트랜잭션 성공 및 커밋 여부와 상관없이 로깅(Logging) 이벤트를 게시하려는 사용 사례에 실시간 플랫폼 이벤트를 사용할 수 있습니다. 그러나 실시간 플랫폼 이벤트에서는 Publish Immediately를 매우 신중하게 사용해야 합니다. 이벤트는 같은 트랜잭션 내에서 구독자가 소비할 수 있으며 행 잠금 또는 기타 경쟁 조건이 발생할 수 있습니다.

### 효과적인 이벤트 설계

이벤트 중심 아키텍처를 구현할 때 성공의 핵심 중 하나는 이벤트 자체가 설계되는 방법에 대한 표준을 설정하는 것입니다. 세부 사항은 조직의 사용 사례에 따라 다를 수 있지만, 다음은 몇 가지 일반적인 지침입니다.

- **이벤트 페이로드에 최적의 구조를 결정합니다.** 메시지 크기가 작을수록 처리 시간이 단축되지만, 구독자에게 대량의 메시지를 보내면 성능 병목 현상이 발생할 수 있습니다. 적절한 균형을 찾기 위해 페이로드 크기와 구조를 반복적으로 조정해야 할 수 있습니다. MuleSoft 및 유사한 ESB 도구는 이벤트와 관련된 메시지에서 사용자 정의 페이로드를 설계할 수 있는 기능을 제공하며, 이를 통해 데이터 구조를 시각화하여 구독자 측의 성능을 개선할 수 있습니다. (자세한 내용은 [Well-Architected - Reliability](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html)를 참조하십시오.)

- **프로세스를 처음부터 끝까지 고려해 보십시오.** 통합이 롤아웃된 후에는 추적하기 어려울 수 있는 "무한 루프" 시나리오를 만들지 않도록 하십시오. 예를 들어, 두 시스템이 각각 레코드가 업데이트될 때 이벤트를 게시하고, 동시에 서로의 이벤트를 수신하여 처리 시 추가로 이벤트를 게시하는 경우가 있습니다.

  소비되는 이벤트로 인해 변경된 논리를 통해 새 이벤트가 게시되지 않도록 두 시스템 모두에 추가하여 이 유형의 안티 패턴을 수정할 수 있습니다. 모든 이벤트, 관련 트리거, 영향을 받을 수 있는 다운스트림 시스템도 문서화해야 합니다. 설계 세션 중에 이 문서를 참고 자료로 활용하여 무한 루프나 유사한 시나리오를 가능한 한 빨리 파악할 수 있습니다. (자세한 내용은 [Well-Architected - Operational Excellence](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence.html)를 참조하십시오.)

- **시스템 간 공통 명명 규칙을 사용하십시오.** 일관된 명명 규칙은 이벤트 중심 아키텍처를 포함하여 모든 소프트웨어 개발에 대한 모범 사례입니다. 이벤트 이름, 구조, 관련 객체, 오류 처리 프로세스에 대한 표준을 문서화하여 시스템 간 일관성을 보장해야 합니다. (자세한 내용은 [Well-Architected - Operational Excellence](https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence.html)를 참조하십시오.)

## 자원

<table style="width:100%">
<thead>
<tr><th scope="col">패턴</th><th scope="col">자원</th></tr>
</thead>
<tbody>
<tr><td>게시/구독</td><td><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/reliability.html">Salesforce 솔루션 - 신뢰성</a><br><a href="https://staging.architect.salesforce.com/docs/architect/ko-kr/well-architected/guide/operational-excellence.html">Salesforce의 고급 설계 - 운영 우수성</a><br><a href="https://medium.com/salesforce-architects/achieve-architectural-efficiency-with-event-relays-c8d4ec7f07af">블로그 게시물: 이벤트 릴레이로 아키텍처 효율성 달성</a><br><a href="https://medium.com/salesforce-architects/announcing-pub-sub-api-generally-available-3980c9eaf0b7">블로그 게시물: Pub/Sub API 정식 출시 발표</a><br><a href="https://blogs.mulesoft.com/dev-guides/api-design/moving-from-restful-to-eventful/">블로그 게시물: RESTful에서 Eventful으로 이동</a><br><a href="https://blogs.mulesoft.com/dev-guides/event-driven-architectures-asyncapi/">블로그 게시물: 이벤트 기반 아키텍처 및 AsyncAPI 사양</a><br><a href="https://youtu.be/0WJjmmw1ryM">비디오: 게시 / 구독 패턴 연습</a></td></tr>
<tr><td>Fanout</td><td><a href="https://developer.salesforce.com/blogs/2021/08/how-to-work-within-platform-events-delivery-limits">블로그 게시물: 플랫폼 이벤트 배달 제한 내에서 작업하는 방법</a><br><a href="https://youtu.be/zSncRUcucEU">비디오: Fanout 패턴 연습</a></td></tr>
<tr><td>전달된 메시지</td><td><a href="https://youtu.be/U87nErhMuqw">비디오: 전달된 메시지 패턴 설명</a></td></tr>
<tr><td>스트리밍</td><td><a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">블로그 게시물: Salesforce에서 대용량 쓰기를 위한 설계</a><br><a href="https://youtu.be/-_1CDUI40fY">비디오: 스트리밍 패턴 연습</a><br><a href="https://docs.mulesoft.com/mule-runtime/4.3/streaming-about">문서: Mule 앱에서 스트리밍</a></td></tr>
<tr><td>대기열</td><td><a href="https://medium.com/salesforce-architects/designing-for-high-volume-writes-in-salesforce-285689a08100">블로그 게시물: Salesforce에서 대용량 쓰기를 위한 설계</a><br><a href="https://blogs.mulesoft.com/dev-guides/api-design/event-payment-apis/">블로그 게시물: Evented API를 사용하여 결제 아키텍처를 설계하는 방법</a><br><a href="https://youtu.be/jQvSKbMRbh0">비디오: 대기열 패턴 설명</a></td></tr>
</tbody>
</table>
