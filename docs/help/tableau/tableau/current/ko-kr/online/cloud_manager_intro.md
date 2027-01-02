---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3308569e33586f7b5d55012398f63d39d96f958c289bfc960d19187bbc085655
title: Tableau Cloud Manager 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e879856ab6ec61cd72b822992bfb561b3f7d7ab521464ca0bdccc44d91fdb2c
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager 사용

TCM(Tableau Cloud Manager)은 관리자가 조직의 Tableau Cloud 사이트를 감독할 수 있는 중앙 집중식 관리 인터페이스를 제공합니다. Cloud 관리자는 TCM을 사용하여 단일 위치에서 사이트를 만들고 편집하고, 사용자를 관리하고, 여러 사이트의 라이선스 소비를 모니터링할 수 있습니다. TCM 내에서 이루어진 모든 변경 사항은 최상위 수준 또는 테넌트에 적용된 다음 모든 관련 사이트에서 공유되므로 관리 및 거버넌스를 간소화할 수 있습니다.

Tableau Cloud Manager REST API 기능에 대한 자세한 내용은 [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/ko-kr/index.html)를 참조하십시오.

Cloud 관리자는 TCM 내에서 명시적으로 할당된 역할인 Tableau Cloud Manager에 액세스할 수 있는 유일한 사용자입니다. 대부분의 Cloud 관리자는 일반적으로 단일 TCM 테넌트에 액세스하지만 조직의 구조에 따라 여러 테넌트에 대한 액세스를 허용할 수도 있습니다.

TCM의 기능에 대해 논의했으므로 Tableau Cloud 내에서 TCM이 관리하는 개념을 살펴보겠습니다.

## Tableau Cloud의 테넌트 및 사이트 관리 이해

TCM(Tableau Cloud Manager)을 시작하기 전에 테넌트 및 사이트의 개념을 학습하여 Tableau Cloud의 관리 구조를 이해하는 것이 중요합니다.

**테넌트:** Tableau Cloud의 테넌트는 조직의 Tableau Cloud 배포를 포괄하는 최상위 관리 계층입니다. 테넌트는 모든 사이트, 사용자 및 라이선스를 보관하는 컨테이너로 생각하면 됩니다. Cloud 관리자는 TCM을 통해 테넌트 수준에서 작업하여 Tableau Cloud를 중앙 집중식으로 제어합니다. 이 구조 내에서 TCM은 사용자 추가 또는 삭제, 라이선스 관리 등 여러 사이트에 대한 변경 사항을 구성하는 중앙 위치 역할을 합니다.

**사이트:** 이에 비해 사이트는 테넌트 아래에 있으며 특정 팀, 부서 또는 프로젝트를 위한 작업 공간 또는 전용 환경으로 여겨질 수 있습니다. 각 사이트에는 사이트 관리자가 관리하는 고유한 콘텐츠, 사용자 및 사용 권한 집합이 있습니다. 사이트 관리자는 통합 문서, 데이터 원본 및 사용자 액세스를 관리하는 등 개별 사이트를 제어할 수 있지만 테넌트 수준에 설정된 제약 조건 내에서 작동합니다. 사이트는 테넌트의 관리 기능을 노출하지 않고 공동 작업 및 분석을 위한 집중된 영역을 제공합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_tenant_sites.png)

요약하면, 테넌트는 모든 사이트를 관리하는 관리 계층이며, 사이트는 팀이 독립적으로 작업할 수 있는 포함된 환경입니다. 이 구조를 통해 테넌트 수준에서는 중앙 집중식 제어가 가능하고 사이트 수준에서는 유연한 관리가 가능하므로 조직은 Tableau Cloud 사용을 효율적이고 안전하게 확장할 수 있습니다.

## 이 섹션의 다른 문서