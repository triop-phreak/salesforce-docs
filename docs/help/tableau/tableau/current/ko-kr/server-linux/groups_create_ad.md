---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ec31761341670c4632e0df2427152cb9ef10e959bdeb1b690197c3c1c659cea
title: Active Directory를 통해 그룹 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/groups_create_ad.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/groups_create_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6af8382efb59d028621ddb1259dba2b5c9c4cb23f937ea2ac5648358117c502
description: Import Active Directory groups to create matching groups on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Active Directory를 통해 그룹 만들기

AD(Active Directory) 그룹을 가져와 Tableau Server에서 일치하는 그룹을 만들고 아직 서버에 존재하지 않는 AD 그룹의 각 멤버에 대해 사용자를 만들 수 있습니다.

**참고**: 사용자 및 그룹 동기화와 관련하여 LDAP ID 저장소가 구성된 Tableau Server는 Active Directory와 동등합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션에서 원활하게 작동합니다.

가져오기 프로세스의 일환으로 각 사용자에게 사이트 역할이 할당됩니다. 가져올 사용자가 Tableau Server에 있는 경우 가져오기 프로세스 중에 할당되는 사이트 역할은 사용자에게 서버에 대한 더 많은 액세스 권한을 부여할 때에만 적용됩니다. 사용자 가져오기는 사이트 역할 수준을 내리지 않습니다.

## 시작하기 전에

그룹을 가져오기 전에 [외부 ID 저장소가 있는 배포의 사용자 관리](https://help.tableau.com/current/server-linux/ko-kr/users_manage_ad.htm)를 검토하여 다중 도메인, 도메인 이름 지정, NetBIOS 및 Active Directory 사용자 이름 형식이 Tableau 사용자 관리에 영향을 미치는 방식을 이해해야 합니다.

## AD의 그룹을 가져와서 추가

AD(Active Directory)의 그룹을 가져와서 Tableau Server에 사용자 그룹을 추가할 수 있습니다. 그룹을 가져올 때 먼저 그룹 이름을 입력하여 그룹을 검색합니다.

기본적으로 그룹 이름을 입력하면 Tableau Server가 AD(또는 LDAP)에 대해 와일드카드 쿼리(예: \*marketing\*)를 수행하므로 상당히 많은 검색 결과가 도출됩니다. 대규모 AD(또는 LDAP) ID 저장소에 대해 작업하는 경우 시간 초과가 발생해 가져올 그룹을 선택하지 못할 수 있습니다.

가져오기 프로세스 중에 시간을 절약하고 시간 초과 문제를 방지하려면 다음 방법 중 하나를 사용하여 그룹 이름을 검색하는 것이 좋습니다.

- **정확히 일치:** 그룹 이름을 검색하는 가장 효율적인 방법입니다. 입력한 문자열 앞과 뒤에 따옴표(")를 포함하여 정확한 그룹 이름을 입력합니다. 예를 들어 **"marketing"**으로 입력합니다.
- **부분 일치:** 그룹 이름의 일부를 입력하고 입력하는 문자열 앞뒤에 별표(\*)를 포함합니다. 예를 들어, **\*ket\***를 입력합니다.
- **시작 문자:** 그룹 이름의 시작 부분을 입력하고 뒤에 별표(\*)를 입력합니다. 예를 들어 **market\***으로 입력합니다.
- **끝 문자:** 별표(\*)를 입력한 다음 그룹 이름의 끝 부분을 입력합니다. 예를 들어 **\*ing**로 입력합니다.

**참고:** 이러한 방법은 Tableau Server가 사용자를 검색하는 방법에도 적용됩니다.

1. 사이트에서 그룹을 클릭한 다음 그룹 추가를 클릭합니다.
2. 가져올 Active Directory 그룹의 이름을 입력한 다음 결과 목록에서 그룹 이름을 선택합니다. 성능을 향상하려면 위의 필터링 방법 중 하나를 사용하십시오.
    
    서버가 실행 중인 것과 동일한 AD 도메인의 그룹을 가져오는 경우 도메인 없이 AD 그룹 이름만 입력하면 됩니다. 서버 도메인은 추정됩니다.
    
    ![Active Directory에서 그룹을 가져오기 위한 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/import_AD_group1.png)
3. 사용자의 최소 사이트 역할을 선택합니다.
    
    ![Active Directory에서 그룹을 가져오기 위한 대화 상자이며, 사이트 역할 드롭다운이 확장되고 사이트 관리자 Explorer가 선택되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/import_AD_group2.png)
4. (선택 사항) 로그인 시 역할 부여를 선택하여 그룹 사용자가 로그인할 때 새 사이트 역할 및 라이선스를 제공합니다. 자세한 내용은 [로그인 시 라이선스 부여](https://help.tableau.com/current/server-linux/ko-kr/grant_role.htm)를 참조하십시오.
5. 가져오기 단추를 클릭합니다.

**참고:** Active Directory에서 가져온 그룹 이름을 변경할 수 없습니다. 그룹 이름은 Active Directory에서만 변경할 수 있습니다.