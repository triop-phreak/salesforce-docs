---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 964ee5d3827a7e41b112fabc315fac2df5f82294e589f84cce85ecc36d6a682d
title: Tableau 릴리스 미리 보기 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/ko-kr/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dd28b04f67c72ded9b405537416917a77dee15138ec0797b6571ba3a744a178
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 릴리스 미리 보기 정보

2025년 4월부터 [Cloud 관리자](https://help.tableau.com/current/online/ko-kr/cloud_manager_admin.htm)는 릴리스 미리 보기 사이트를 만들어 Tableau Cloud 주 릴리스의 기능 변경 사항을 프로덕션 환경에 적용하기 전에 평가할 수 있습니다. 이 항목에서는 통합 테스트, 규정 준수 및 릴리스 준비와 같이 릴리스 미리 보기 사이트를 만드는 것이 유용한 시나리오에 대해 간략하게 설명합니다. 또한 TCM(Tableau Cloud Manager)을 사용하여 릴리스 미리 보기 사이트를 만드는 방법에 대한 자세한 지침도 제공합니다.

**참고:** 릴리스 미리 보기는 Tableau+ 고객만 사용할 수 있습니다. 자세한 내용은 [Tableau+ Bundle 정보](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm)를 참조하십시오.

## 시작하기

릴리스 미리 보기 사이트에서는 관리자와 권한이 있는 사용자가 Tableau Cloud의 프로덕션 업그레이드에 앞서 새로운 특징 및 기능 변경 사항을 평가할 수 있습니다. 이러한 사이트는 제한적인 릴리스 미리 보기 전용 환경에서 호스팅되며 표준 Tableau Cloud 사이트와 별도로 업데이트됩니다. 만드는 각 미리 보기 사이트는 Tableau+ 버전의 일부로 부여된 50개 사이트를 기준으로 계산됩니다.

다음 시나리오의 경우 릴리스 미리 보기 사이트를 만드는 것이 좋습니다.

- **통합 테스트:** 예정된 릴리스에서 고유한 구성 및 통합을 테스트합니다. 이를 통해 변경 사항을 준비하고 프로덕션 사이트에 적용하기 전에 필요한 조정을 할 수 있습니다.
- **규정 준수:** 조직의 분석 관행 및 절차가 GxP 및 SOX와 같은 규정 표준 및 내부 정책을 준수하는지 확인할 수 있습니다.
- **릴리스 대비:** 새로운 기능과 작동 방식을 이해하여 최종 사용자를 위한 커뮤니케이션, 교육 및 채택 계획을 개발할 수 있습니다.

## 릴리스 커뮤니케이션

릴리스 미리 보기 사이트의 Cloud 및 사이트 관리자는 릴리스 2주 전과 업데이트가 완료된 후에 미리 보기 사이트 내에서 제품 내 알림을 받게 됩니다. 알림에는 임시 릴리스 일정과 Tableau Cloud 도움말 문서 링크가 포함됩니다.

릴리스 미리 보기 사이트에 릴리스를 배포하는 것은 표준 Tableau 릴리스 프로세스와 별개입니다. 릴리스 미리 보기 사이트는 표준 Tableau Cloud 사이트보다 최소 2주 먼저 주 릴리스로 업데이트됩니다. Tableau Cloud 유지 관리 커뮤니케이션 및 릴리스 주기에 대한 자세한 내용은 [Tableau Cloud 시스템 유지 관리](https://help.tableau.com/current/online/ko-kr/to_maintenance_schedule.htm)를 참조하십시오.

## 릴리스 미리 보기 사이트 만들기

테넌트의 다른 사이트와 마찬가지로, Cloud 관리자는 TCM(Tableau Cloud Manager)을 통해 릴리스 미리 보기 사이트를 만들 수 있습니다. 릴리스 미리 보기 사이트를 만들려면 다음 단계를 따르십시오.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지에서 새 사이트를 선택합니다.
3. 새 사이트 대화 상자에서 사이트 위치로 이동하고 드롭다운 메뉴에서 'Release Preview' 접두사가 있는 위치를 선택합니다. 예를 들어 `Release Preview - US West - Oregon`입니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/release_preview_site_location.png)
4. 대화 상자의 나머지 필드를 완료한 다음, 만들기를 선택합니다.

TCM의 사이트 관리에 대한 자세한 내용은 [사이트 추가, 이름 변경, 삭제 또는 활성화](https://help.tableau.com/current/online/ko-kr/cloud_manager_sites.htm)를 참조하십시오.

## Tableau Release Navigator의 기능 변경 사항 살펴보기

Tableau Release Navigator 대시보드를 사용하여 릴리스 미리 보기 사이트에 배포된 변경 내용을 탐색할 수 있습니다. 포함된 기능은 변경 내용이 프로덕션 환경에 적용될 때까지 대시보드에 표시됩니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/release_preview_navigator.png)

릴리스 미리 보기 사이트에 포함된 기능을 보려면 다음 단계를 따르십시오.

1. [Tableau Cloud 릴리스 정보](https://help.tableau.com/current/online/ko-kr/whatsnew_online.htm)로 이동하여 Tableau Release Navigator 대시보드로 아래로 스크롤합니다. 내장된 테이블은 브라우저의 확대/축소 수준에 따라 다르게 보일 수 있습니다. 더 수월하게 보려면 [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash)에서 전체 대시보드를 보면 됩니다.
2. 각 항목 설명의 시작 부분에 있는 \[릴리스 미리 보기\]를 찾아 미리 보기 사이트에서 사용할 수 있는 기능을 확인합니다. 릴리스 미리 보기 업데이트는 대시보드 맨 위에 있습니다.
3. 기능별 설명서에 액세스하려면 기능을 선택하거나 마우스오버하면 됩니다. 도구 설명이 Tableau Cloud 도움말 항목에 대한 링크와 함께 나타납니다.
    
    **참고:** 릴리스 미리 보기 링크는 `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`과 같은 임시 URL을 사용합니다. 이러한 항목에서는 향후 예정된 기능에 대해 설명하며, 이는 변경될 수 있습니다. 프로덕션 업그레이드 이후 최종 기능 세부 정보에 대해서는 최신 버전의 Tableau 도움말을 참조하십시오. 예: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.