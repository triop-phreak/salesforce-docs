---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b055c298ca49e6b06bdcc855815843c70e1123b76c69a69fb978103ee71cb18
title: Microsoft Azure에 Tableau Server를 설치하는 최상의 방법
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3334be534ee9caf311d5b3c7b0b8fec412b35a3cc8a4f661ed2119e57645b0f5
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Azure에 Tableau Server를 설치하는 최상의 방법

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

클라우드에서 Tableau Server를 원활하게 설치하려면 다음과 같은 최상의 방법을 따르십시오.

- Tableau Server [배포 계획](https://help.tableau.com/current/server-linux/ko-kr/plan.htm) 섹션을 숙지합니다.
- [시작하기 전에 준비할 사항](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_prerequisites.htm)을 숙지합니다.
- Tableau Server [보안 강화 검사 목록](https://help.tableau.com/current/server-linux/ko-kr/security_harden.htm)을 숙지합니다.
- 클라우드 사용 경험이 없다면 Microsoft Azure 기반 Tableau Server를 배포하기 전에 [Azure 체험 계정](https://azure.microsoft.com/ko-kr/free/)을 통해 클라우드 작업 방식에 익숙해지십시오.
- Microsoft Azure의 [네트워크 토폴로지](https://docs.microsoft.com/ko-kr/azure/architecture/reference-architectures/hybrid-networking/)를 읽고 아키텍처가 구성된 방식을 이해하십시오.

## 비용 절감

Microsoft Azure는 사용한 시간만큼 지불하는 클라우드 기반 서비스를 제공합니다. 비용은 실행한 서비스와 서비스 사용 기간으로 결정됩니다. 다양한 인스턴스 유형 및 크기 조합이 가능하며, 조합에 따라 비용이 달라집니다. 서비스 요금에 대한 자세한 내용은 [Azure 요금](https://azure.microsoft.com/ko-kr/pricing/calculator/)을 참조하십시오. [Microsoft Azure 요금 계산기](https://azure.microsoft.com/ko-kr/pricing/calculator/)를 사용하여 총 월별 비용을 예측할 수 있습니다. 또한 [Microsoft Azure TCO(총 소유 비용) 계산기](https://azure.microsoft.com/ko-kr/pricing/tco/calculator/)를 사용하여 온프레미스와 클라우드를 비교할 수 있습니다.

사용 비용을 지속적으로 모니터링하고 관리하려면 월별 Microsoft Azure 비용이 미리 정의된 지출 한도에 도달한 경우 알림을 제공하도록 Microsoft Azure 청구 알림을 설정할 수 있습니다. 자세한 내용은 Microsoft Azure 웹 사이트에서 [Microsoft Azure 구독에 대한 청구 또는 크레딧 경고 설정](https://docs.microsoft.com/ko-kr/azure/billing/billing-set-up-alerts)을 참조하십시오.