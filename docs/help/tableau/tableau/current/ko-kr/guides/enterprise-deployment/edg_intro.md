---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f2ac04047e67ef2940b4ad4e3916adade80c58fb3d023b51ecb38ac7993f1ea
title: Tableau Server 엔터프라이즈 배포 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/enterprise-deployment/edg_intro.md
canonical_url: https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a8daa1543373501352d07450dd772ed32f2dcd1de4fec64a50cd14bf953da17
description: Get started with the Tableau Server Enterprise Deployment Guide reference architecture for AWS.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 엔터프라이즈 배포 가이드

**참고**: Tableau는 더 이상 엔터프라이즈 배포 가이드를 업데이트하지 않습니다. AWS에서 Tableau Server를 배포하기 위한 유효한 모델로는 본 문서에 설명된 참조 아키텍처를 계속 권장하지만, 마지막 업데이트 이후 특정 구성 절차가 변경되었을 수 있습니다. 정확성을 보장하려면 항상 최신 [Tableau Server 도움말](https://help.tableau.com/current/server/ko-kr/get_started_server.htm) 설명서에 명시된 단계를 상호 참조하십시오.

Tableau Server EDG(엔터프라이즈 배포 가이드)는 Tableau Server 배포(온프레미스 또는 클라우드)를 위한 규범적 지침을 제공하기 위해 개발되었습니다. 이 가이드는 참조 아키텍처의 컨텍스트에서 엔터프라이즈 시나리오에 대한 배포 지침을 제공합니다. Tableau는 참조 아키텍처를 테스트하여 업계 표준 모범 사례에 따른 보안, 확장성 및 성능 벤치마크를 준수하는지 확인했습니다.

개괄적으로 업계 표준 엔터프라이즈 배포의 핵심 기능은 서버 응용 프로그램 기능의 각 계층(웹 게이트웨이 계층, 응용 프로그램 계층 및 데이터 계층)이 액세스 제어 서브넷으로 바인딩되고 보호되는 계층형 토폴로지로 구성됩니다. 인터넷에서 서버 응용 프로그램에 액세스하는 사용자는 웹 계층에서 인증됩니다. 인증되면 보호되는 서브넷으로 요청이 중계되고 여기에서 응용 프로그램 계층이 비즈니스 논리를 처리합니다. 가치가 높은 데이터는 세 번째 서브넷인 데이터 계층으로 보호됩니다. 응용 프로그램 계층의 서비스는 보호되는 네트워크를 통해 데이터 계층과 통신하여 백엔드 데이터 원본에 대한 데이터 요청을 처리합니다.

이 배포에서는 모든 설계 의사 결정 및 구현에서 보안을 가장 먼저 고려합니다. 그러나 안정성, 성능 및 확장성도 우선적인 요구 사항입니다. 이 참조 아키텍처의 분산형 및 모듈식 설계를 보면 안정성 및 성능이 예측 가능한 방식으로 선형 확장되는 것을 알 수 있습니다. 호환되는 서비스를 각 노드에 전략적으로 함께 배치하고 요충지에 서비스를 추가하기 때문입니다.

## 이 가이드의 대상

EDG는 다음을 수행해야 하는 엔터프라이즈 IT 관리자를 위해 개발되었습니다.

- IT에서 관리하는 Tableau 배포
- 업계 규정 준수 정책 적용
- 업계 배포 모범 사례
- 기본적으로 안전한 배포

EDG는 엔터프라이즈 참조 아키텍처 배포를 위한 구축 가이드입니다. 이 EDG 버전에는 AWS/Linux 구축 예가 포함되어 있지만, 이 가이드는 숙련된 엔터프라이즈 IT 관리자가 특정 참조 아키텍처를 모든 업계 표준 데이터 센터 환경에 배포하는 리소스로 사용할 수 있습니다.

## 버전

이 버전의 EDG는 Tableau Server의 2021.2.3 버전 이상을 위해 개발되었습니다. 이전 버전의 Tableau Server를 배포할 때 이 EDG를 일반 참조로 사용할 수 있지만 2021.2.3 이상이 포함된 참조 아키텍처를 배포하는 것이 좋습니다. 이전 버전의 Tableau Server에서는 일부 기능 및 옵션을 사용할 수 없습니다.

최신 기능과 개선 사항을 활용하려면 Tableau Server 2022.1.7 이상이 포함된 EDG를 배포하는 것이 좋습니다.

이 가이드에 설명된 참조 아키텍처는 다음 Tableau 클라이언트(호환되는 브라우저가 포함된 웹 작성, Tableau Mobile 및 Tableau Desktop 버전 2021.2.1 이상)를 지원합니다. 다른 Tableau 클라이언트(Tableau Prep, Bridge 등)는 아직 참조 아키텍처를 통해 검증되지 않았습니다.

## 주요 기능

Tableau Server 참조 아키텍처의 첫 번째 버전은 다음 시나리오 및 기능을 도입합니다.

- 클라이언트 사전 인증: Tableau 클라이언트(Desktop, Mobile, 웹 작성)는 내부 Tableau Server에 액세스하기 전에 웹 계층에서 기업 인증 공급자를 통해 인증됩니다. 이 프로세스는 역방향 프록시 서버 역할을 하는 Tableau Server 독립 게이트웨이에서 authN 플러그인을 구성하여 관리됩니다. [5부 - 웹 계층 구성](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_part5.htm)을 참조하십시오.
- 제로 트러스트 배포: Tableau Server에 대한 모든 트래픽이 사전 인증되기 때문에 전체 Tableau 배포가 신뢰할 수 있는 연결이 필요하지 않은 사설 서브넷에서 작동합니다.
- 외부 리포지토리: 참조 아키텍처는 Tableau 리포지토리를 외부 PostgreSQL 데이터베이스에 설치하도록 지정하여 DBA가 리포지토리를 일반 데이터베이스로 관리, 최적화, 확장 및 백업할 수 있도록 합니다.
- 초기 노드 복구: EDG는 장애 발생 시 초기 노드 복원을 자동화하는 스크립트를 도입합니다.
- tar 기반 백업 및 복원: 익숙한 tar 백업을 Tableau 배포의 전략적 이정표로 사용합니다. 실패 또는 배포 구성 오류가 발생하는 경우 연결된 tar 백업을 복구하여 이전 배포 단계로 빠르게 복구할 수 있습니다.
- 성능 개선: 고객과 연구실 검증에서 EDG를 실행할 때 표준 배포에 비해 15%~20% 성능이 향상되는 것으로 나타났습니다.

## 라이선스

이 가이드에 규정된 Tableau Server 참조 아키텍처를 사용하려면 Tableau Advanced Management 라이선스를 통해 Tableau Server 외부 리포지토리를 사용할 수 있어야 합니다. 필요한 경우 Tableau Server 외부 파일 저장소를 배포할 수 있는데, 이 경우에도 Tableau Advanced Management 라이선스가 필요합니다. _Tableau Server([Linux](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm))의 Tableau Advanced Management 정보_를 참조하십시오.