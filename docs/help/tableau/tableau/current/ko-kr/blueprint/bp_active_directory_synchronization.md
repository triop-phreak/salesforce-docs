---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a44ae8407f03b41869fd5c8bcdca7b5852be424a73d4fafb65f45fa150252e77
title: 사용자 프로비저닝 및 그룹 동기화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d1486b6ca348e725ff42145577edb63f5f70dbb35813e08abe35909d314974d
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 프로비저닝 및 그룹 동기화

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

## Tableau Server

Active Directory 인증을 사용하는 경우에는 서버 설정 페이지의 일반 탭을 사용하여 정기적인 일정에 따라 모든 Active Directory 그룹을 동기화해야 합니다. Tableau Server를 Linux에서 실행하는 경우에는 외부 디렉터리 통신이 LDAP ID 저장소로 구성되고 관리됩니다. 사용자 및 그룹 동기화 컨텍스트에서, LDAP ID 저장소로 구성된 Tableau Server는 Active Directory와 동일합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션([Windows](https://help.tableau.com/current/server/ko-kr/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/groups_globalsync.htm))으로 원활하게 작동합니다.

## Tableau Cloud

ID 공급자(IdP)를 사용하여 Tableau Cloud에서 사용자 추가 또는 제거와 그룹에서 멤버 추가 또는 제거를 자동화할 수 있습니다. Tableau Cloud IdP 사용자 관리에서는 사용자 ID 정보의 교환을 자동화하기 위한 공개 표준인 SCIM(도메인 간 ID 관리 시스템) 표준을 사용합니다. 현재 Okta 및 OneLogin IdP가 SCIM에 대해 지원됩니다. 자세한 내용은 [외부 ID 공급자를 통해 사용자 프로비저닝 및 그룹 동기화 자동화](https://help.tableau.com/current/online/ko-kr/scim_config_online.htm)를 참조하십시오.