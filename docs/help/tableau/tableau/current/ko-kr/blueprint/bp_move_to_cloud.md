---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62a46583b777eaf5272dc69a90f178d7e55bdafddef374e5d4e17ec7c2111e4b
title: Tableau를 클라우드로 이동
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_move_to_cloud.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_move_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3bc318d5ec99f0b7a698706048b5565a18154c69bb33e6fcef696a69cf8b1f8
description: Blueprint guidance on whether and how to migrate from Tableau Server to Tableau Cloud or a public cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau를 클라우드로 이동

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

사람들이 어떤 방법을 선택하든, Tableau는 처음부터 사람들이 데이터를 보고 이해하도록 지원해 왔습니다. 이와 같은 Tableau의 철학은 고객의 배포 전략에까지 확장됩니다. Tableau Server를 온프레미스로도, 퍼블릭 클라우드 플랫폼(AWS, Google Cloud Platform, Microsoft Azure 또는 Alibaba)에도 호스팅할 수 있고, 완전히 호스팅되는 제품인 Tableau Cloud(이전의 Tableau Online)를 선택할 수도 있습니다. 일단 데이터 여정을 시작하고 나면 그와 같은 선택에 얽매이지 않습니다. 귀사에서 데이터 전략을 바꾸면 Tableau가 그 변화에 맞춥니다.

클라우드 채택이 증가함에 따라, 많은 고객이 Tableau를 클라우드로 이전하기로 선택했습니다. 이 섹션에서는 마이그레이션의 이점, 마이그레이션 능력을 평가하는 주요 요소, 마이그레이션 완료에 도움이 되는 가이드라인과 주요 리소스를 간략하게 설명합니다. 이러한 고려 사항은 Tableau Server를 퍼블릭 클라우드로 옮길지, Tableau Server에서 Tableau Cloud로 전환할지에 따라 다릅니다.

\*이 섹션은 특별히 기존에 Tableau를 배포했으며 배포 방법의 변경을 고려 중인 고객을 위해 만들었습니다. 신규 고객은 이러한 고려 사항을 보는 대신 [Tableau 플랫폼 아키텍처](https://help.tableau.com/current/blueprint/ko-kr/bp_server_architecture.htm)에 관해 자세히 알아볼 수 있습니다.

모범 사례 권장 사항:

플랫폼 마이그레이션은 환경을 최적화할 고유한 기회가 될 수 있습니다. 많은 고객이 이 기회를 활용해 최상의 사용자 환경을 보장하기 위한 다음 영역을 평가합니다.

- 오래된 콘텐츠 제거([Tableau Server](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/adminview-stale-content.htm))
- [Tableau의 거버넌스](https://help.tableau.com/current/blueprint/ko-kr/bp_governance_in_tableau.htm)
- [하드웨어 플랫폼](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm)과 Tableau Server 토폴로지(Tableau Server를 퍼블릭 클라우드로 마이그레이션하는 경우)
- [성능 문제 해결](https://www.tableau.com/ko-kr/blog/how-improve-dashboard-load-times-people-and-processes)

## Tableau Server에서 Tableau Cloud로 마이그레이션하기 위한 고려 사항

많은 조직이 민첩성을 강화하고 인프라 관리 대신 데이터 분석에 주력하고자 전략적으로 완전히 호스팅되는 SaaS(Software-as-a-Service) 옵션으로 이전하고 있습니다. 온프레미스 또는 퍼블릭 클라우드 버전의 Tableau Server를 완전히 호스팅된 Tableau Cloud로 마이그레이션하면 다음을 비롯한 많은 이점을 얻을 수 있습니다.

- 하드웨어 및 인프라 복잡성과 비용 대폭 감소
- 관리 오버헤드 및 비용 절감
- 자동 소프트웨어 업데이트. Tableau Cloud는 항상 최신 버전의 Tableau를 실행합니다.
- 일관된 성능과 확장성 - 사용자 로드나 통합 문서의 복잡성에 관계없이, Tableau Cloud는 고객 관리 요구 사항 없이 자동으로 조정하고 확장합니다.
- 출시 후 즉시 사용할 수 있는 데이터 분석과 비주얼리제이션의 미래를 위한 대비(Tableau AI 및 Tableau Pulse가 전형적인 예임)

Tableau Server에서 Tableau Cloud로의 이전을 고려할 때 일반적으로 생각해봐야 할 두 가지 영역이 있습니다.

- 마이그레이션해야 할 것인가?
- 그렇다면 어떻게 마이그레이션할 것인가?

결정을 내리기 전에 [Tableau 계정팀으로 연락해 주십시오](https://www.tableau.com/ko-kr/about/contact). 계정 관리자가 귀사에 가장 적합한 옵션을 식별하도록 도와 드리고 마이그레이션 계획을 지원해 드릴 수 있습니다.

### Tableau Server에서 Tableau Cloud로 마이그레이션해야 하십니까?

Tableau 고객 대다수는 Tableau Cloud가 자신의 요구를 충족시켜 준다는 걸 알게 될 것입니다. Tableau Server에서 Tableau Cloud로의 마이그레이션이 현재 조직에 적절하지 않은지 확인하려면 다음 사항을 고려하십시오.

- 정보 보안 규정 준수
- 데이터 원본 유형/위치
- 사용자 인증
- 사용자 지정 리포지토리 뷰
- Tableau 라이선스
- Tableau Server 배포 복잡성

#### 정보 보안 규정 준수

Tableau Cloud는 [기본적인 정보 보안 표준을 대부분](https://compliance.salesforce.com/en/services/tableau) 준수하지만, 현재 다음 두 가지 특정한 규정 준수 영역은 지원되지 않습니다.

- FEDRAMP(연방 위험 및 권한 부여 관리 프로그램)
- PCI(지불 카드 산업)

기존의 Tableau Server 구현에서 이러한 표준을 현재 준수하고 계신다면 현재는 Tableau Cloud 마이그레이션 대상이 아닙니다. 또한 Tableau Cloud는 현재 Amazon Web Services에서 호스팅됩니다. Tableau Cloud를 지원하는 인프라의 준비와 성능에 대한 전적인 책임은 Tableau에 있지만, 일부 고객은 Amazon에서 호스팅하는 제품을 사용하지 못하게 하는 정책을 마련해두고 있을 수 있습니다. 이 경우 현재로서는 Tableau Cloud 마이그레이션 대상이 아닙니다.

이러한 제한 사항을 완화하는 Tableau Cloud 옵션이 추가로 출시되면 알려달라고 Tableau 계정팀에 요청하십시오.

#### 데이터 원본 유형/위치

Tableau Cloud는 전적으로 인터넷 기반 SaaS 제품이므로, 데이터 원본에 연결하려면 특별한 고려 사항이 필요할 수 있습니다. 인터넷 기반 데이터 원본(예: Snowflake 또는 Databricks)에 액세스하는 경우 Tableau Cloud는 직접 연결할 수 있습니다. (Tableau Server에서도 그랬던 것처럼) Tableau Cloud를 온프레미스 데이터 원본에 연결하려면 일반적으로 네트워크 내에 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm) 제품을 설치하여 인터넷을 통해 안전하게 연결해야 합니다. Tableau Cloud는 대부분의 일반 데이터 원본을 지원하지만, 몇 가지 제한 사항이 있습니다. 마이그레이션 평가의 일환으로, [지원되는 데이터 원본 및 데이터 원본 제한 사항](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하여 데이터 원본이 Tableau Cloud와 호환되도록 하십시오. 그리고 온프레미스 데이터 원본과 함께 서버 기반 Tableau Prep Flow를 광범위하게 사용하는 경우, Tableau Bridge는 현재 Prep Flow를 지원하지 않으므로 마이그레이션할 수 있을지 고려해야 합니다. 이 [해결 방법](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=ko-kr)을 이용할 수도 있겠지만 이것이 Tableau Cloud로의 마이그레이션 가능성에 얼마나 영향을 미칠 수 있을지 평가해야 합니다.

#### 사용자 인증

사용자는 Tableau Server 사용자가 하는 것과 마찬가지로 Tableau Cloud에서 개별적으로 인증해야 합니다(Tableau Cloud에서는 인증되지 않은 '게스트' 사용자를 지원하지 않음). Tableau Server는 개인 네트워크 내에서 호스팅되므로 마이그레이션 시 [인증 옵션](https://help.tableau.com/current/online/ko-kr/security_auth.htm)을 수정해야 할 수 있습니다. 예를 들어 온프레미스 Microsoft Active Directory를 통해 Tableau Server 사용자를 인증하는 경우 SAML을 통한 Azure AD와 같은 대체 클라우드 기반 인증 방법을 고려해야 합니다.

#### Tableau Cloud 다단계 인증 요구 사항

사용자 데이터 보안은 Tableau에서 매우 중요하게 여기는 최우선 관심사입니다. 따라서 Tableau Cloud에는 [MFA(다단계 인증)](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm)가 필요합니다. MFA를 지원하는 외부 [](https://help.tableau.com/current/online/ko-kr/security_auth.htm)SSO(Single Sign-On) ID 공급자를 선택하지 않을 경우 Tableau에서 MFA 인증을 사용하는 것은 옵션입니다.

#### 사용자 지정 리포지토리 뷰

Tableau Server는 PostgreSQL 리포지토리 데이터베이스 커넥터를 통해 사용자 지정 관리 비주얼리제이션을 디자인하는 기능을 제공합니다. 이 기능을 사용한 경우 Tableau Cloud 리포지토리 데이터베이스에 직접 액세스할 수 없으므로 Tableau Cloud와 직접 호환되지 않습니다.

Tableau Cloud의 대안은 [신중하게 선별한 데이터 원본](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#데이터-원본-탐색)과 조직의 사이트 데이터로 사전에 만든 통합 문서로 미리 채운 Tableau Cloud 전용 프로젝트인 [관리자 인사이트](https://help.tableau.com/current/online/ko-kr/adminview_insights_manage.htm)입니다. Tableau Server의 리포지토리와 마찬가지로, 이 데이터로 사용자 지정 통합 문서를 만들어 [Tableau 사용자 참여도와 채택률을 더 잘 측정](https://help.tableau.com/current/blueprint/ko-kr/bp_measure_user_engagement.htm)할 수 있습니다.

Advanced Management를 사용하면 사이트에서 발생하는 특정 이벤트에 대한 세부 정보를 제공하는 [작업 로그](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm)에도 액세스할 수 있습니다. Tableau Cloud에서 어떤 일이 생기는지에 관해 더욱 뛰어난 인사이트를 확보하여 권한 관련 변경 사항과 같은 것을 이해함으로써 사이트에 대한 액세스 권한이 적절히 부여되도록 할 수 있을 것입니다.

#### Tableau 라이선스

Tableau Server를 어느 정도 사용해 오신 분이라면 CPU 코어 라이선스, 게스트 사용자 액세스 등의 레거시 라이선스와 가격 책정 모델을 사용하고 계실 수도 있습니다. 하지만 Tableau Cloud는 역할 기반 구독 라이선스만 사용합니다. 이전 라이선스 모델을 사용 중인 경우 Tableau 계정팀에 문의하여 라이선스를 A 역할 기반 구독으로 전환하십시오. 자세한 내용은 [Tableau 라이선스 관리](https://help.tableau.com/current/blueprint/ko-kr/bp_license_management.htm)를 참조하십시오.

외부 분석 배포에서는 [사용 현황 기반 라이선스 모델](https://www.tableau.com/ko-kr/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility)을 활용하여 보다 확장 가능하고 민첩하며 비용 효율적인 방식으로 인사이트를 조직 외부로 확장할 수도 있습니다.

#### 복잡한 Tableau Server 환경

Tableau Server의 확장성과 규모 확장 기능을 활용하여 복잡한 환경(예: 다수의 서버 사이트, 복잡한 프로젝트/콘텐츠/권한 모델, 다수의 Tableau Server 노드 또는 Tableau Server 콘텐츠를 다른 응용 프로그램에 광범위하게 포함하는 작업)을 지원한 경우, Tableau 계정팀과 Tableau Cloud의 적용 가능성에 대해 논의해 보십시오. 완전히 호스팅되는 Tableau Cloud 환경의 이점을 통해 기존 인프라를 유지 관리하는 데 필요한 복잡한 과정을 거치지 않아도 기대했던 규모와 성능을 얻을 수 있다는 점을 알 수 있습니다. 또는 현재 Tableau Server 환경을 유지하는 데 가장 적합하다는 점을 깨달을 수도 있습니다. 계정팀에서는 [Tableau Professional Services](https://www.tableau.com/ko-kr/resources/teams-organizations/professional-services)를 통해 철저한 환경 평가를 수행하고 Tableau Cloud로 마이그레이션하는 최선의 접근 방식을 취하도록 권장할 수 있습니다.

### 어떻게 Tableau Server에서 Tableau Cloud로 마이그레이션하십니까?

제시된 고려 사항을 평가한 후 Tableau Server에서 Tableau Cloud로 마이그레이션하기로 하셨습니다. 좋습니다! 그런데 어떻게 마이그레이션하십니까? 일반적으로 Tableau Server 환경의 규모와 복잡성에 따라 다음 두 가지 마이그레이션 방향이 있습니다.

- 자체적으로 Tableau Cloud로 마이그레이션
- Tableau Professional Services 또는 Migration Partner 사용

#### 자체적으로 Tableau Cloud로 마이그레이션

Tableau Server 환경의 규모와 복잡성에 따라 자체 마이그레이션이 실행 가능한 옵션인지 여부가 결정됩니다. 각 Tableau Server 설치는 고유하므로 궁극적으로는 자체 마이그레이션이 적절한지 여부를 결정해야 하며, Tableau 계정팀이 올바른 결정을 내리도록 도와드릴 수 있습니다.

다음과 같은 경우에 자체 마이그레이션이 적절할 수 있습니다.

- 현재 사용 중인 Tableau Server에서 지원하는 사용자 수가 100~150명에 불과한 경우
- 프로젝트/권한 구조가 간단한 경우(일반적으로 프로젝트/중첩된 프로젝트 수가 20~25개를 넘지 않고 사용자 그룹이 소수인 간단한 권한).
- Tableau Cloud에서 (직접 또는 Tableau Bridge를 통해) 데이터 원본에 쉽게 액세스할 수 있는 경우
- 비교적 적은 양의 콘텐츠(일반적으로 통합 문서, 데이터 원본, 기타 콘텐츠 항목 50개 이하)를 유지 관리하는 경우
- 여러 사이트를 사용하고 있지 않은 경우
- 마이그레이션 프로세스를 능숙하게 진행할 능력이 있는 가용한 기술 인력이 있는 경우

귀사의 Tableau Server 배포 환경이 이와 같지 않다면 "Tableau Professional Services 또는 Migration Partner 사용"으로 건너뛰는 것이 좋습니다.

Tableau Server에서 Tableau Cloud로의 마이그레이션은 Tableau Server 백업 파일을 만들어 다른 서버에 복원하는 것만큼 간단한 문제가 아니므로, 마이그레이션 프로세스에 대한 이해부터 선행되어야 합니다. 첫 번째 단계는 마이그레이션할 콘텐츠를 결정하는 것입니다. 시작하기에 가장 좋은 방법은 [오래된 콘텐츠 식별하기](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm)입니다. 통합 문서나 데이터 원본을 사용하지 않는 경우에는 마이그레이션할 필요가 없을 것입니다.

[Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)는 자체 마이그레이션을 위한 로드맵입니다. 자체 마이그레이션을 고려하신다면 해당 프로세스를 단계별로 안내하도록 특별히 마련한 이 문서를 참조하시기 바랍니다. 특정 Tableau Server 환경의 마이그레이션에 필요한 범위와 노력을 바로 알 수 있을 것입니다. 이 가이드에서는 마이그레이션 프로세스를 논리적이고 체계적인 프로세스로 분류합니다.

- 마이그레이션 계획
- Tableau Cloud 사이트 만들기 및 구성
- 데이터 원본 및 통합 문서를 Tableau Cloud로 마이그레이션
- Tableau Cloud용 새로 고침 일정 다시 만들기
- 마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성
- Tableau Cloud에 나머지 사용자 추가
- 최종 사용자 마이그레이션 검사 목록

자체 마이그레이션을 위해 지명하기에 가장 적합한 사람은 아마 기존 Tableau Server 환경에 가장 익숙한 사람, 즉 Tableau Server 관리자나 Tableau Server 환경의 설치와 유지 관리에 처음부터 참여한 타사 컨설턴트일 것입니다. 이들은 수동 마이그레이션 가이드를 참조하고 그에 따라 적절히 마이그레이션 프로세스를 계획해야 합니다.

#### Tableau Professional Services 또는 Migration Partner 사용

보다 복잡한 Tableau Server 환경의 경우 또는 적절한 기술 리소스에 액세스할 준비가 되어 있지 않은 경우에는 [Tableau Professional Services](https://www.tableau.com/ko-kr/resources/teams-organizations/professional-services) 또는 [경험이 풍부한 파트너](https://www.tableau.com/ko-kr/solutions/tableau-migration) 중 하나를 사용하시기 바랍니다.

이는 전문 지식을 필요로 하는 일회성 작업이므로, 배포 환경이 더 복잡한 고객은 대부분 Tableau의 전문가와 신뢰할 수 있는 파트너를 활용하여 가치 창출 속도를 극대화하는 길을 택합니다. 이 프로세스에 대한 Tableau의 경험이 고객이 더 명확하게 정해진 일정 내에 자신 있게 마이그레이션하는 데 도움이 되었습니다. Tableau 계정팀은 Tableau Professional Services 옵션에 대한 세부 정보를 제공하거나 신뢰할 수 있는 Migration Partner를 추천해 드릴 수 있습니다.

## Tableau Server를 퍼블릭 클라우드로 마이그레이션하기 위한 고려 사항

Tableau Server는 원래 회사 방화벽 뒤의 자체 네트워크 내에 설치하도록 고안된 온프레미스 제품으로 제작되었으며 종종 이를 지칭합니다. 하지만 클라우드 컴퓨팅의 출현으로 Tableau Server 고객으로서는 선택권이 늘었습니다. Tableau Cloud의 SaaS(Software-as-a-Service) 모델과 반대로, (아마 Amazon Web Services에서 개척한 것이 틀림없는) IaaS(Infrastructure-as-a-Service, 또는 종종 퍼블릭 클라우드라고도 함) 모델이 있습니다. 기존 온프레미스 SaaS 옵션과 완벽히 호스팅되는 SaaS 옵션 사이에 있는 이 하이브리드 모델에서는 온프레미스 Tableau Server에서 기대하는 완전한 유연성과 사용자 지정 가능성을 유지하면서도 온프레미스 하드웨어 및 인프라 요구 사항을 오프로드하는 기능을 제공합니다.

온프레미스 Tableau Server를 [지원되는 퍼블릭 클라우드](https://help.tableau.com/current/server/ko-kr/ts_tableau_server_cloud_overview.htm)로 마이그레이션할 생각이라면 이 섹션이 도움이 될 것입니다. 이제 막 Tableau 여정을 시작하는 신규 고객으로서 현재 자체 환경에서 Tableau Server를 실행하고 있지 않은 상태라면 새로운 Tableau 환경의 대상을 고려할 때 [Tableau 플랫폼 아키텍처](https://help.tableau.com/current/blueprint/ko-kr/bp_server_architecture.htm)와 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_get_started.htm)를 참조하십시오.

Tableau Server를 온프레미스 배포에서 퍼블릭 클라우드에 호스팅된 배포로 마이그레이션할 계획이라면 다음 다섯 가지 영역을 고려해야 합니다.

- 마이그레이션 프로세스
- 아키텍처
- 네트워킹
- 데이터 연결
- Tableau 라이선스

퍼블릭 클라우드 공급자에 따라 고려 사항과 서비스가 다르므로 일반적인 언어를 사용해 이러한 서비스와 프로세스를 설명합니다. 해당 서비스를 가장 잘 관리하는 방법에 대해서는 공급자의 설명서를 참조하십시오.

Tableau 계정팀은 마이그레이션을 도와드릴 준비가 되어 있습니다. 팀에서는 [Tableau Professional Services](https://www.tableau.com/ko-kr/resources/teams-organizations/professional-services)를 통해 철저한 환경 평가를 수행하고 퍼블릭 클라우드 공급자로 마이그레이션하는 최선의 접근 방식을 취하도록 권장할 수 있습니다.

#### 마이그레이션 프로세스

콘텐츠 마이그레이션은 비교적 표준 프로세스입니다. 두 가지 기본 경로가 있습니다. [가장 간단한 접근 방식](https://help.tableau.com/current/server/ko-kr/migrate_on-prem_to_cloud.htm)에는 기존 Tableau Server 환경을 백업하고 새 위치에 Tableau Server를 설치한 다음 백업 파일을 복원하는 작업이 포함됩니다.

하지만 마이그레이션 프로세스의 일부로서, 기존 서버에서 [더 이상 활발히 사용되지 않는 콘텐츠를 식별](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm)하는 것을 고려할 수 있습니다. 그런 다음 원하는 콘텐츠만 새 환경으로 수동으로 마이그레이션할 수 있습니다. 이는 자산이 적은 소규모의 배포나 ID 저장소 변경처럼 중대한 관리 변경 사항이 동시에 이루어지는 경우에 가장 흔히 사용되는 방법입니다. [Tableau Advanced Management](https://help.tableau.com/current/server/ko-kr/itm_intro.htm)를 구매한 경우, [Content Migration Tool](https://help.tableau.com/current/server/ko-kr/cmt-intro.htm)을 사용하면 선택한 자산을 새로운 환경으로 마이그레이션하는 속도를 대폭 높일 수 있습니다.

분석 응용 프로그램과 데이터 인프라를 AWS로 마이그레이션하는 기업은 관련 전문 지식, 리소스 그리고 비즈니스 및 IT 전략의 조율이 필요합니다. 많은 조직이 Tableau와 AWS에서 모두 검증된 컨설팅 파트너와 협력하여 마이그레이션 및 가치 창출 시간을 단축할 수 있습니다. 이 특화된 서비스에 관해 자세히 알아보려면 [최신 클라우드 분석](https://www.tableau.com/ko-kr/solutions/Modern-Cloud-Analytics)을 참조하십시오.

#### 아키텍처

Tableau Server를 실행하기 위해 자체 네트워크에 실제 컴퓨터나 가상 컴퓨터를 설치하고 유지 관리할 책임은 더 이상 없지만, 그래도 특정 클라우드 공급자를 통해 [적절한 VM(가상 컴퓨터) 리소스](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#하드웨어-요구-사항)를 지정하고 구성해야 합니다. 자체 환경에 Tableau Server를 처음 설치할 때와 마찬가지로, 퍼블릭 클라우드 환경의 [초기 사이징](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#초기-크기-조정)을 고려할 수 있습니다.

퍼블릭 클라우드 환경은 완전히 가상화되므로 주요 이점 중 하나는 필요한 경우에는 융통성 있게 용량을 더 추가할 수 있다는 점입니다. 예를 들어 초기 구성을 쉽게 복제하여 별도의 [프로덕션 및 테스트 환경](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#서버-환경)을 용이하게 생성할 수 있습니다. 또한 퍼블릭 클라우드 환경에서는 [Tableau Server의 수직적 확장](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#확장성)(단일 VM의 프로세서, 메모리 또는 디스크 용량 확장) 또는 수평적 확장(VM 노드 추가)을 위한 완벽한 유연성을 제공합니다. 자체 네트워크의 하드웨어 또는 인프라 요구 사항에 대해 더 이상 걱정할 필요 없이, 기존 VM을 쉽게 수정하거나 새 VM을 "스핀업"하여 원하는 [고가용성](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#고가용성) 및 [재해 복구](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_platform.htm#disaster-recovery) 시나리오를 더욱 쉽게 수행할 수 있습니다.

#### 네트워킹

Tableau Server는 더 이상 회사 방화벽 뒤에 있지 않다는 점을 감안할 때, 데이터 원본 액세스와 사용자 액세스 모두에 대한 연결 고려 사항이 매우 중요합니다. 계획할 때는 보안과 접근성의 균형을 이루도록 해야 합니다. 클라우드 공급자는 [Amazon Web Services 예](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_part3.htm#AWSexampe)에 명시되어 있듯이 안전하고 유연한 통신을 지원하는 강력한 일련의 서비스를 보유하고 있습니다.

구체적인 서비스는 클라우드 제공업체마다 다르겠지만, 네트워킹 고려 사항은 변함없습니다. 네트워킹 규칙을 설정할 때 사용해야 하는 세 가지 주요 통신 경로가 있습니다.

1. Tableau Server가 데이터 원본에 연결할 수 있어야 합니다.
2. 데이터 원본이 온프레미스에 있든 클라우드에 호스팅되어 있든, Creator가 Tableau Server와 필요한 데이터 원본에 모두 접근할 수 있어야 합니다.
3. 데이터 커뮤니티에 Tableau Server에 대한 액세스 권한이 있어야 합니다.

이를 달성하기 위해 선택하는 경로는 선택한 클라우드 공급자와 조직의 네트워크 인프라에 따라 달라집니다. 그럼에도, Tableau Server를 퍼블릭 클라우드로 성공적으로 마이그레이션하려면 이러한 요구 사항을 각각 수용해야 합니다.

#### 데이터 연결

앞서 논한 전반적인 네트워킹 고려 사항이 중요하지만, 마이그레이션 계획 초기에 가장 중요하게 고려할 점은 데이터 연결입니다. 중요한 데이터 원본의 위치에 따라, 퍼블릭 클라우드 기반 Tableau Server를 이러한 데이터 원본에 연결하는 것이 간단할 수도 있고, 더 복잡한 요구 사항이 있을 수도 있습니다.

데이터 원본도 동일한 퍼블릭 클라우드 공급자로 이동할 경우 Tableau Server 데이터 연결 이름 또는 IP 주소를 수정하기만 하면 됩니다. 하지만 데이터 원본이 여전히 회사 방화벽 뒤의 기존 네트워크 내에 위치할 수 있습니다. 이 경우 공급업체별 서비스를 활용하여 데이터에 대한 안전한 경로를 생성하거나, 네트워킹 팀이 Tableau Server 액세스를 허용하도록 방화벽을 수정하도록 하거나, 데이터 자체를 클라우드 기반 데이터 공급자(예: Databricks 또는 Snowflake)로 마이그레이션해야 합니다.

#### Tableau 라이선스

Tableau Server를 온프레미스나 클라우드 중 어디에 배포하든, 라이선스에 끼치는 영향은 없습니다. 새로운 환경으로 마이그레이션할 때도 똑같은 라이선스 키를 사용할 수 있습니다.

## 추가적인 리소스

Tableau 배포를 Tableau Cloud로 마이그레이션하는 데 대한 유용한 정보를 더 보시려면 다음 리소스를 확인하십시오.

- [웨비나: Crowdstrike를 사용한 Tableau Cloud 구현을 위한 Blueprint 접근 방식](https://www.tableau.com/ko-kr/learn/webinars/blueprint-approach-implementing-tableau-cloud-crowdstrike)
- [Tableau Cloud 마이그레이션 홈페이지](https://www.tableau.com/ko-kr/solutions/tableau-migration)
- Tableau Server에서 Tableau Cloud Server로 마이그레이션하기 위한 자세한 기술적 고려 사항 [Windows용 Server](https://help.tableau.com/current/server/ko-kr/migrate_server_to_cloud_overview.htm) | [Linux용 Server](https://help.tableau.com/v0.0/server-linux/ko-kr/migrate_server_to_cloud_overview.htm)
- [Tableau Cloud 마이그레이션 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921): 이것은 Tableau Exchange를 통해 무료로 제공되는 액셀러레이터(미리 만들어진 Tableau 통합 문서)입니다. Tableau Cloud 마이그레이션 준비 상태 평가에서는 Tableau Server(23.1 이상) 사용 방식을 신속하게 검사하여 Tableau Cloud로 마이그레이션하기 전에 조정해야 할 사용 사례가 있는지 파악합니다. 이 평가에서는 단 몇 분 만에 Tableau Cloud 마이그레이션을 위한 기술적 준비 상태를 파악할 수 있는 데이터 기반 접근 방식을 제공합니다.