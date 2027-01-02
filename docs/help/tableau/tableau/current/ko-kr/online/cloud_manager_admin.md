---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa585285c6383dd582525e13b85838c809ec5b011b9b1a41628aa400a94bfc99
title: Cloud 관리자 역할 및 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48d9fd7d2495e6d9a4f67151419212e279b054b659e807b80dfdf6458afa2a32
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Cloud 관리자 역할 및 작업

이 항목에서는 Cloud 관리자의 역할을 간략하게 설명하고 사이트 관리자 역할과 어떻게 다른지 강조하며 TCM(Tableau Cloud Manager)과 관련된 핵심 책임에 대해 정의합니다.

## Cloud 관리자 역할 정의 방식

Cloud 관리자는 조직의 Tableau Cloud 사이트를 감독할 책임이 있습니다. 특정 사이트 설정 및 콘텐츠 사용 권한을 관리하는 사이트 관리자와 달리, Cloud 관리자는 여러 사이트의 사용자 관리, 라이선스 모니터링 및 사이트 만들기와 같은 광범위한 책임을 담당하는 테넌트 수준에서 운영됩니다. Tableau Cloud의 테넌트 및 사이트 관리에 대한 자세한 내용은 [Tableau Cloud의 테넌트 및 사이트 관리 이해](https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm#tenant-site-info)를 참조하십시오.

### 라이선스 및 액세스

Cloud 관리자의 역할은 기존 사이트 역할에 비해 고유합니다. Cloud 관리자는 Tableau Cloud Manager에만 액세스할 수 있으며 사이트 액세스 권한이 없으므로 Tableau Cloud 라이선스를 소비하지 않습니다. 사이트 액세스가 필요한 경우 Cloud 관리자는 TCM을 통해 자신에게 사이트 역할을 할당하여 테넌트 내의 모든 사이트에 대한 액세스 권한을 얻을 수 있습니다.

## Cloud 관리자의 주요 책임

Tableau Cloud Manager에서 Cloud 관리자의 주요 책임은 다음과 같습니다.

- **사이트 전반의 사용자 관리:** Cloud 관리자는 테넌트 수준에서 사용자를 추가 또는 제거하고 사이트 역할을 조정하는 등 Tableau Cloud 내의 모든 사이트에서 사용자를 감독합니다.
- **여러 사이트에 걸쳐 사용자 일괄 업로드:** Cloud 관리자는 CSV 파일을 사용하여 다수의 사용자를 가져오고 사이트 액세스를 구성할 수 있습니다. 일괄 업로드는 대규모 배포 시 여러 사이트에 걸쳐 사용자 액세스를 관리하는 데 유용합니다.
- **전체 라이선스 추적:** Cloud 관리자는 사이트 역할 제한을 설정하여 사이트 관리자가 지정된 수까지 사용자를 추가할 수 있도록 함으로써 Tableau Cloud 라이선스를 적극적으로 모니터링하고 관리할 수 있습니다.
- **사이트 만들기:** Cloud 관리자는 Tableau Cloud 내에서 사이트를 만들고 삭제하는 작업을 담당합니다. 이름, 지역, 초기 사이트 관리자를 할당하여 사이트의 초기 프레임워크를 설정합니다. 사이트를 구성한 후 관리 책임은 사이트 수준 작업을 관리하는 사이트 관리자에게 전달됩니다.

### Cloud 관리자 범위 밖의 작업

Cloud 관리자는 테넌트 수준 관리에 중점을 두며 특정 사이트의 일상적인 관리를 직접 처리하지 않습니다. 사이트 액세스 권한을 얻고 특정 사이트 권한 설정, 콘텐츠 관리, 사이트 사용자 지정 등의 작업을 수행하려면 사이트 관리자 역할도 할당받아야 합니다. 사용자의 사이트 멤버십 수정에 대한 자세한 내용은 [사용자의 사이트 멤버십 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm#manage-site-membership)를 참조하십시오.

이 항목에서는 Cloud 관리자와 사이트 관리자 역할의 차이점에 대해 살펴보았습니다. 하지만 조직 내에서 한 사람이 두 역할을 수행할 수 있습니다. 실제로는, 사용자 환경에 가장 적합한 방식으로 이들 업무를 분할하면 됩니다.