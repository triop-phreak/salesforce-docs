---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b847c391cca9bf9a03512d6edc3543e6fd9f0fff5ea710f30aaf34b1b93e226
title: Tableau Cloud 수동 마이그레이션 가이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45f5032f58f3abd66e43f1e4441942c0652e12b51c861dfb11550823a0a41166
description: 이 가이드에서는 수동으로 Tableau Server 배포를 Tableau Cloud로 마이그레이션하는 방법을 설명합니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud 수동 마이그레이션 가이드

이 가이드에서는 수동으로 Tableau Server 배포를 Tableau Cloud로 마이그레이션하는 방법을 설명합니다.간단히 말해서 이 가이드는 100명 미만의 사용자로 Tableau Server를 실행하고 있고 완전히 수작업으로 진행하는 셀프 서비스 마이그레이션 프로세스에 익숙한 관리자에게 유용합니다.

사용자가 훨씬 더 많고 데이터 요구 사항이 더 복잡한 경우 [전문 서비스 또는 숙련된 마이그레이션 파트너](https://www.tableau.com/ko-kr/solutions/tableau-migration)와 협력하여 Tableau Cloud로 마이그레이션하는 것이 도움이 될 수 있습니다.이 항목의 후반부에는 마이그레이션을 계획하는 방법에 대한 지침이 포함되어 있습니다.

그러나 먼저 Tableau Cloud로 이전하는 것이 조직에 현명한 조치인 까닭을 파악해야 합니다.

## 마이그레이션이 필요한 이유

소규모 사용자 그룹을 위해 단일 Tableau Server를 실행하는 경우 작업을 Tableau Cloud로 이전하면 대부분 시간과 비용을 절약할 수 있습니다.Tableau Cloud로 이전할 때 쉽게 얻을 수 있는 이점이 바로 대부분의 사람들에게 부족한 시간을 절약해주는 것입니다.그리고 예기치 않게 Tableau Server 설치를 실행하고 있는 데이터 과학자 또는 분석가라면 마이그레이션하고 데이터 작업에 주력할 수 있습니다!

더 큰 규모의 조직은 어떻습니까?조직의 사용자가 100명을 초과하는 경우 규모에 따라 비용과 시간을 절약할 수 있는 이점이 있습니다.Tableau Cloud는 대규모 조직을 처리하도록 구축되었지만 이 가이드에서는 다루지 않습니다.더 큰 조직을 마이그레이션하려는 경우 전문 서비스 또는 숙련된 마이그레이션 파트너와의 작업에 대해 자세히 알아볼 수 있는 [Tableau Cloud 마이그레이션](https://www.tableau.com/ko-kr/solutions/tableau-migration)을 확인하십시오.

대부분의 조직에서 Tableau Server를 원활하게 유지하기 위해 현재 수행하고 있는 모든 작업보다 Tableau Cloud가 더 빠르고 안정적일 것입니다.다른 주요 서버 업그레이드나, 아시다시피 업그레이드의 또 다른 이름인 유지 관리 버전 업데이트에 직면할 필요가 없습니다.Tableau Cloud는 항상 최신 기능을 갖춘 최신 릴리스를 실행합니다.서비스를 통해 안정성과 성능이 뒷받침됩니다.마이그레이션 프로세스를 마치면 Tableau Cloud에서는 사용자 및 데이터를 관리하는 시간만 할애하면 됩니다.이것이 전부입니다.서비스 오류 해결, 로그 결합, 여러 번 다시 시작하는 등의 작업이 없습니다.

계정 관리자와 협력하여 사용자 지원 비용을 파악하십시오.전체 비용을 평가할 때 SAAS와 자체 호스팅 서버 간에 사용자당 라이선스 비용이라는 단일 메트릭의 단순 비교는 적합하지 않습니다.이 비교는 Tableau Server 관리에 소요되는 시간과 하드웨어 교체 또는 임대에 드는 자본 비용을 포함하지 않는 경우 특히 취약합니다.클라우드에서 단일 서버를 실행하는 연간 비용은 연간 $10,000 이상일 수 있습니다.물론 모든 분석에는 유지 관리 인건비, 주기적인 업데이트 및 문제 해결 비용이 포함되어야 합니다.

### 심화 정보

- Tableau Cloud로의 이전에 대한 신속하고 관련성 높은 평가를 보려면 [내 분석 데이터를 Tableau Cloud로 옮겨야 합니까?(영문)](https://www.tableau.com/ko-kr/blog/should-i-move-my-analytics-cloud) 블로그 게시물을 참조하십시오.
- 온프레미스 또는 자체 호스팅에서 Tableau Cloud로 전환할 때의 이점에 대한 자세한 내용은 GigaOm의 연구 문서인 [CxO Decision Brief: SaaS 비즈니스 인텔리전스 플랫폼(영문)](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms)을 참조하십시오.
- 실제 비용 절감 및 성능 향상을 자세히 설명하는 사례 연구는 [Tableau Cloud로의 Splunk 마이그레이션으로 서버 관리 오버헤드를 제거하고 대시보드 성능 향상(영문)](https://www.tableau.com/ko-kr/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead)을 참조하십시오.

## 마이그레이션이 합리적이지 않은 경우

다음 목록은 마이그레이션하는 대신 고유한 Tableau Server 인스턴스를 계속 관리하는 것이 타당할 수 있는 시나리오를 설명합니다.Tableau는 지속적으로 Tableau Cloud를 개선하기 위해 최선을 다하고 있으며 이러한 격차를 해소하기 위해 새로운 기능을 출시할 때 이 목록을 업데이트할 예정입니다.그러나 마이그레이션을 결정하기 전에 Tableau Cloud가 요구 사항을 충족하는지 확인하는 것이 중요합니다.마이그레이션을 진행하기 전에 요구 사항을 확인하십시오.

- **규정 및 데이터 상주:** Tableau Cloud가 아직 충족하지 못하는 규정(예: FedRAMP, PCI 등) 또는 데이터 상주 요구 사항을 준수해야 하는 공간에서 비즈니스가 운영되는 경우입니다.[최신 규정 준수 목록을 검토](https://compliance.salesforce.com/en/services/tableau-cloud) 하고 새 인증이 제공되는 시기를 자주 확인하십시오.
- **데이터 원본:** Tableau Cloud에서 작동하지 않거나 Tableau Bridge에서 지원하지 않거나 호환 가능한 방식으로 추출할 수 있는 소유권 범위를 벗어난 데이터 솔루션을 사용하는 조직의 경우입니다.이러한 데이터 원본의 예로는 큐브 데이터 원본, 사용자 지정 커넥터, 패키지형 Tableau 커넥터(.taco) 파일 등이 있습니다.다음 항목인 [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)에서는 Tableau Cloud에서 사용할 수 있도록 지원되는 다양한 데이터 원본 및 옵션을 안내합니다.또한 무료 [Tableau Cloud 마이그레이션 기술 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921)를 다운로드하여 현재 사용 중인 데이터 원본이 무엇인지, Tableau Cloud에서 지원되는지 확인할 수도 있습니다.
- **사이트 용량:** 데이터가 1테라바이트 이상인 경우 [Tableau Cloud용 Advanced Management](https://help.tableau.com/current/online/ko-kr/itm_intro.htm)를 참조하십시오.그 이하인 경우 [Tableau Cloud 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 검토하여 필요한 통합을 최적화합니다.[Tableau Cloud 마이그레이션 기술 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921)는 통합이 필요한 자산을 식별하는 데 도움이 될 수 있습니다.
- **인증:** 외부 ID 저장소, Kerberos 인증 또는 Kerberos 위임 인증에 LDAP가 필요한 경우입니다.
- **데이터 관리:** Tableau Prep 흐름이 Tableau Bridge에서 지원되지 않는 경우입니다.사설망 뒤에 있는 데이터에 대해 Tableau Prep 흐름을 사용하여 자동화된 데이터 업데이트가 필요한 경우 [Tableau Cloud에서 온프레미스 데이터로 Tableau Prep Conductor 흐름을 실행하는 방법](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=ko-kr)을 참조하십시오.Python을 사용하는 Tableau Prep 흐름도 Tableau Bridge에서 지원되지 않습니다.

## 이 가이드의 대상

이 가이드는 Tableau Cloud로의 마이그레이션을 수행할 사람 또는 팀을 위해 작성되었습니다.이 가이드는 사용자가 100명 이하인 Tableau Server 설치를 위해 제작되었습니다.이 가이드는 1~2주 내에 조직을 Tableau Server에서 Tableau Cloud의 모든 기능을 갖춘 사이트로 전환하기 위한 단계별 수동 프로세스를 안내합니다.

Tableau Cloud에서 핵심 관리 기능(ID/사용자, 사이트 구성, 인증, 데이터 연결 등)을 마이그레이션하고 만든 후, 대량의 콘텐츠 마이그레이션을 조직의 Creator와 공유할 수 있습니다."Creator"는 Creator 역할 기반 라이선스가 있는 사용자입니다.목표에 따라 관리자 또는 Creator가 콘텐츠를 마이그레이션할 수 있습니다.이러한 이유로 이 가이드에 사용되는 마이그레이션 관련 콘텐츠는 Creator를 대상으로 합니다.콘텐츠를 마이그레이션하는 사용자는 Creator 라이선스와 [Tableau Desktop](https://www.tableau.com/ko-kr/products/desktop)에 대한 액세스 권한이 있어야 합니다.Creator가 Tableau Prep 흐름을 마이그레이션하는 경우 Tableau Prep Builder도 설치되어 있어야 합니다.

## 마이그레이션 후

이 가이드에서는 가능한 한 많은 Tableau Cloud 플랫폼을 다루기 위해 최선을 다하겠지만, 일부 기능은 관리자가 최종 사용자를 대신하여 설정할 수 없습니다.사용자는 마이그레이션이 완료된 후 콘텐츠를 일부 업데이트해야 합니다.클라우드만의 기본 기능을 사용하여 Tableau Cloud에서 새로 만드는 것이 더 나은 기능도 몇 가지 있습니다.

### Tableau Cloud의 기능 차이점

앞서 언급한 바와 같이 Tableau Cloud를 실행하는 것이 자체 Tableau Server를 관리하는 것보다 관리 측면에서 훨씬 덜 노동 집약적입니다.Tableau Server 도움말 항목 _Tableau Server에서 Tableau Cloud로 마이그레이션 시 기술 고려 사항_([Windows](https://help.tableau.com/current/server/ko-kr/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/migrate_server_to_cloud_overview.htm))에서 기능 차이에 대한 요약 목록을 찾을 수 있습니다.다음은 몇 가지 가장 일반적인 항목입니다.

- Tableau Cloud에서 관리자는 _Tableau Server 리포지토리_([Windows](https://help.tableau.com/current/server/ko-kr/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/server_process_repository.htm))에 직접 액세스할 수 없습니다.대신 [관리자 인사이트](https://help.tableau.com/current/online/ko-kr/adminview_insights_manage.htm)를 사용하면 현재 라이선스 상태 및 성능을 포함하여 Tableau 환경에서 진행되는 상황을 이해할 수 있습니다.
- Tableau Cloud에서는 게스트 액세스를 사용할 수 없습니다.대신 액세스 범위를 넓히려면 [연결된 애플리케이션](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)을 사용하십시오.
- 전체 맞춤 글꼴 기능은 지원되지 않지만 게시된 콘텐츠에 사용할 수 있는 Google 글꼴 집합은 사용할 수 있습니다.
- Tableau Cloud는 관리를 위해 테넌트 및 사이트 모델을 사용합니다.[Tableau Cloud Manager](https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm)를 사용하여 Tableau Server에서와 마찬가지로 테넌트에 여러 사이트를 만들 수 있습니다.기본적으로 최대 3개의 Tableau Cloud 사이트를 만들 수 있습니다.이 용량은 구매한 Tableau 버전에 따라 증가하며, [Enterprise](https://help.tableau.com/current/online/ko-kr/to_tab_enterprise_features.htm)를 사용하는 경우 최대 10개 사이트, [Tableau+](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm)를 사용하는 경우 최대 50개 사이트까지 늘어납니다.

[Tableau Cloud 마이그레이션 기술 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921)를 실행하여 Tableau Cloud로 마이그레이션하기 전에 조정해야 할 사용 사례가 있는지 파악합니다.

### 최종 사용자가 완료해야 하는 작업

관리자가 최종 사용자를 대신하여 설정할 수 없거나 수동 재구성이 필요한 일부 기능이 있습니다.사용자와 직접 공유할 수 있도록 전체 목록을 [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)으로 별도로 제공합니다. 이러한 작업의 일부를 살펴보면 다음과 같습니다.

- 웹후크
- 내장 솔루션 업데이트
- REST API 스크립트 업데이트
- 분석 확장 프로그램 구성

## 버전 호환성

 일반적으로 설명서는 최신 버전의 Tableau Server를 기반으로 하지만 이 가이드에서 다루는 프로세스는 프로그래밍 방식 또는 자동화된 마이그레이션이 아니므로 이전 버전의 Tableau Server에서 Tableau Cloud로 마이그레이션하더라도 문제가 발생하지는 않습니다.엄밀히 말하면 이 가이드의 프로세스는 관리용 구성과 관련하여 "마이그레이션"이라기보다는 "이식"에 가깝습니다.

## 라이선스

Tableau Cloud는 역할 기반 구독 라이선스를 사용합니다.Tableau Server는 역할 기반 구독 라이선스 및 기존 가격 책정 모델을 지원합니다.다른(이전) 라이선스 모델을 사용 중인 경우 Tableau 계정 팀에 문의하여 라이선스를 역할 기반 구독으로 전환하십시오.

## 추가 지원

이 자료를 읽은 후 수동 마이그레이션을 직접 수행하지 않고 전문가에게 맡기기로 결정할 수 있습니다.그러한 경우 [숙련된 마이그레이션 파트너](https://www.tableau.com/ko-kr/solutions/tableau-migration#partners)에게 연락하여 Tableau Cloud로의 마이그레이션을 빠르게 완료하는 방법을 알아보십시오.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. [마이그레이션 계획](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm)
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)