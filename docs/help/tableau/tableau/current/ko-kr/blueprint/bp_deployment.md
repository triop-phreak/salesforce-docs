---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8341bff88ab362eb91d9ba122b4c249f2445aaa1f01a71a8be1c975dba65248c
title: Tableau 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e365be9f94e76feb2473f77a2991121b8dd053519674dc1cfbfe005345845fe
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 배포

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

데이터와 분석의 우선 순위를 지정하는 데에는 더 적절한 시기가 없습니다. 회사는 규모에 상관없이 이미 데이터를 수집하고 있으며, 수집한 데이터의 일부만 분석하여 비즈니스 문제를 해결하고, 경쟁 우위를 확보하며, 엔터프라이즈 전환을 추진하고 있습니다. 엔터프라이즈 데이터가 폭발적으로 증가하고, 데이터베이스 기술이 발전하고, 분석 기술에 대한 수요가 높아짐에 따라 오늘날 가장 효과적인 IT 조직은 비즈니스 사용자와 전문가 모두가 콘텐츠를 작성하고 사용할 수 있도록 서로 다른 데이터 원본을 구성, 오케스트레이션 및 통합할 뿐만 아니라, Tableau를 대규모로 배포 및 운영하여 셀프 서비스를 지원하는 데 초점을 맞추고 있습니다.

Tableau는 엔터프라이즈 아키텍처를 지시하는 것이 아니라 그에 맞는 유연성을 우선적으로 고려합니다. Tableau Server 및 Tableau Cloud는 기존의 기술 투자를 활용하고 기존 IT 인프라에 통합하여 사용자에게 최신 셀프 서비스 분석 플랫폼을 제공합니다. 온프레미스, 클라우드 및 호스팅 옵션과 함께 기업의 요구 사항에 맞는 Tableau 버전이 있습니다. 다음은 세 가지 유형을 비교합니다.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>유형</td><td>장점</td><td>단점</td></tr></thead><tbody><tr><td>Tableau Server - 온프레미스</td><td><p>하드웨어 및 소프트웨어 전체 제어 권한</p><p>인프라 및 데이터를 방화벽 내에 유지</p></td><td><p>하드웨어 및 소프트웨어 관리를 위한 전담 관리자 필요</p><p>네트워크 외부 환경(모바일, 외부)에 액세스하기 위해 추가 인프라 필요</p></td></tr><tr><td>Tableau Server - 퍼블릭 클라우드(IaaS)</td><td><p>관리되는 하드웨어에서 소프트웨어를 완전히 제어</p><p>데이터가 있는 공간에 인프라 배치(클라우드로 마이그레이션)</p><p>필요에 따라 하드웨어를 스핀 업/다운할 수 있는 유연성</p></td><td><p>소프트웨어 관리를 위한 전담 관리자 필요</p><p>네트워크 외부 환경(모바일, 외부)에 액세스하기 위해 추가 인프라 필요</p></td></tr><tr><td>Tableau Cloud(SaaS)</td><td><p>전체 호스팅 솔루션(하드웨어, 소프트웨어 업그레이드)</p><p>신속한 배포</p><p>외부 대상 사용자의 액세스 용이</p></td><td><p>멀티 테넌트 환경의 단일 사이트</p><p>큐브가 지원되지 않음</p><p>게스트 계정 액세스 없음</p></td></tr></tbody></table>

IT 부서는 발견 단계에서 해당 배포 유형에 대한 [Tableau Enterprise 아키텍처 설문 조사](https://help.tableau.com/current/blueprint/ko-kr/bp_enterprise_architecture.htm)를 완료하고, 조직 내 부서 및 팀에서 [Tableau 데이터 및 분석 설문 조사](https://help.tableau.com/current/blueprint/ko-kr/bp_data_analytics_survey.htm)를 수집했습니다. 엔터프라이즈 아키텍처 설문 조사를 통해 Tableau에 통합할 기술 및 플랫폼에 대한 엔터프라이즈 표준 및 프로세스를 식별할 수 있습니다.

조직 내 다양한 역할과 책임에 따라, 시스템 관리자와 지정된 Tableau Server 관리자가 적절한 IT 담당자와 협력하여 Tableau Server를 설치해야 합니다. Tableau Cloud의 경우 기존 기술과 통합하고 사이트 설정을 구성합니다. 비즈니스 팀이 완료한 데이터 및 분석 설문 조사를 통해 데이터 사용 사례, 사용 대상 규모 및 사용자를 파악하고 우선 순위를 지정합니다. 두 설문조사에서 수집한 정보를 사용하여 Tableau Server의 규모, 설치 및 구성 또는 Tableau Cloud의 통합 및 구성을 포함한 배포 전략을 계획하게 됩니다. Tableau Server 설치나 Tableau Cloud 구성 외에도, 관리자는 해당할 경우 Tableau Cloud를 위한 Tableau Prep Builder, Tableau Desktop, Tableau Mobile, Tableau Bridge의 클라이언트 소프트웨어 설치 계획도 세워야 합니다.

이 문서는 시스템 통합 및 배포 모범 사례를 다룹니다. 이러한 모범 사례는 배포 전략을 계획하는 데 도움이 됩니다. Tableau Server를 설치하기 전에 계획([Windows](https://help.tableau.com/current/server/ko-kr/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/plan.htm)) 및 기준 구성([Windows](https://help.tableau.com/current/server/ko-kr/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/server_baseline_config.htm))을 검토하십시오. 전체 문서를 보려면, Tableau Server 시작하기([Windows](https://help.tableau.com/current/server/ko-kr/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/get_started_server.htm))를 참조하십시오. 엔터프라이즈 IT 관리자는 또한 참조 아키텍처 맥락에서 엔터프라이즈 시나리오에 대한 규범적 배포 지침을 제공하는 [Tableau Server 엔터프라이즈 배포 가이드](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_intro.htm)를 참조해야 합니다. 참조 아키텍처는 업계 표준 엔터프라이즈 배포를 반영합니다. Tableau는 참조 아키텍처를 테스트하여 보안, 확장성, 성능 벤치마크를 준수하는지 검증하여 업계 표준 모범 사례임을 확인하였습니다.

Tableau Cloud 사이트 구성 및 관리에 대한 자세한 내용은 [사이트 관리](https://help.tableau.com/current/online/ko-kr/to_site_startup.htm)를 참조하십시오.

## 이 섹션의 다른 문서