---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08485d92e988158d8cfca826c14d405219463809de3c9c159a7e56f0923a9332
title: Alibaba Cloud에 Tableau Server를 설치하는 모범 사례
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e9d0f07727fc663ee0d88ab342ee750f2f1e0f4c049ff8947e6b0186c5922a7
description: This feature is retired.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Alibaba Cloud에 Tableau Server를 설치하는 모범 사례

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
- [Alibaba Cloud 기반 Tableau Server 필수 요건](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_prerequisites.htm)을 숙지합니다.
- Tableau Server [보안 강화 검사 목록](https://help.tableau.com/current/server-linux/ko-kr/security_harden.htm)을 숙지합니다.
- 클라우드 사용 경험이 없다면 Alibaba Cloud 기반 Tableau Server를 배포하기 전에 [Alibaba Cloud 무료 평가판](https://www.alibabacloud.com/campaign/free-trial)을 사용하여 클라우드 작업 방식에 익숙해지십시오.
- Alibaba Cloud의 [네트워크 토폴로지](https://www.alibabacloud.com/help/doc-detail/34217.htm)를 읽고 아키텍처가 구성된 방식을 이해하십시오.

## 비용 절감

Alibaba Cloud는 사용한 시간만큼 지불하는 클라우드 기반 서비스를 제공합니다. 비용은 실행한 서비스와 서비스 사용 기간으로 결정됩니다. 다양한 인스턴스 유형 및 크기 조합이 가능하며, 조합에 따라 비용이 달라집니다. 서비스 요금에 대한 자세한 내용은 [Alibaba Cloud 요금](https://www.alibabacloud.com/pricing)을 참조하십시오. [Alibaba Cloud 요금 계산기](https://www.alibabacloud.com/pricing-calculator#/)를 사용하여 총 월별 비용을 예측할 수 있습니다.

사용 비용을 지속적으로 모니터링하고 관리하려면 월별 Alibaba Cloud 비용이 미리 정의된 지출 한도에 도달한 경우 이메일을 보내도록 Alibaba Cloud에서 청구 알림을 설정할 수 있습니다.

1. Alibaba Cloud 콘솔에서 Billing Management(청구 관리)를 클릭합니다.
2. Account Overview(계정 개요) 페이지에서 Monthly Spending Alert(월별 지출 알림) 옆에 있는 Setting(설정)을 클릭합니다.
3. Monthly Spending Alert(월별 지출 알림) 대화 상자에서 월별 지출 알림을 켜고 지출 한도를 입력한 다음 지출이 설정한 한도에 도달한 경우 알림을 받을 이메일 수신자를 설정합니다.
4. Save(저장)를 클릭합니다.

지출을 추적하는 방법에 대한 자세한 내용은 Alibaba 웹 사이트에서 [인스턴스 지출을 보는 방법(영문)](https://www.alibabacloud.com/help/doc-detail/106929.htm)을 참조하십시오.