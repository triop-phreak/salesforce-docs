---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e1338f0ddaf2c18f756a16a52a821cd1d5443ddd4c7e0b79925d45d0f672914
title: "1단계: Salesforce 조직 활성화"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1828e2af4033a137c9c02fea7f4683ff14ba77722e8bf72534cbf831e5b104ed
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 1단계: Salesforce 조직 활성화

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Salesforce 관리자

**이 단계 정보:** Tableau Next와 Data Cloud를 사용하려면 Salesforce 조직을 기반으로 해야 합니다. 여기서 조직은 라이선스가 부여된 사용자의 정의된 집합이 있는 Salesforce의 배포입니다. 조직에는 모든 데이터와 응용 프로그램이 포함됩니다. 예상되는 모든 Tableau Next 사용자가 이 Salesforce 조직에 존재해야 합니다.

## Salesforce 조직 활성화

**이유:** Salesforce 조직은 Salesforce 클라우드 플랫폼에 있는 회사의 고유한 가상 공간으로, 모든 Salesforce 데이터, 앱 및 사용자 지정 항목을 포함합니다. Tableau Next, Data Cloud, Agentforce를 포함하여 Salesforce에서 회사의 비즈니스 운영을 위한 중앙 집중식 보안 허브입니다.

수행하는 방법

구매가 완료되면 아직 Salesforce 조직이 없는 경우 새 Salesforce 조직을 활성화하라는 초대장을 이메일로 발송합니다. 활성화하면 Salesforce 조직이 프로비저닝되고 Salesforce 조직 사용자의 생성이 완료됩니다.

로그인 정보 이메일에 제공된 링크를 통해 조직에 로그인합니다.

**자세히 알아보기**: [Salesforce 조직 활성화](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce).

## Data Cloud가 프로비저닝되었는지 확인

**이유:** Data Cloud는 Tableau Next의 필수 요건입니다. Data Cloud는 Salesforce 조직에 Data Cloud 라이선스가 추가되는 즉시 자동으로 프로비저닝됩니다(개발자 조직 제외). Tableau 시맨틱은 Data Cloud 고객이 사용할 수 있으며 해당 기능은 Data Cloud 및 Tableau Next에서 모두 사용할 수 있습니다.

수행하는 방법

1. Salesforce 페이지 맨 위에서 기어 아이콘 ![기어 아이콘](/tableau/current/ko-kr/tableau-next/ko-kr/Img/sf_setup_gear.png)을 선택하고 설정을 선택합니다.
2. '빠른 찾기' 상자에 Data Cloud를 입력하고 Data Cloud 설정을 찾습니다.
3. 해당 옵션이 나타나면 Data Cloud 및 Tableau 시맨틱이 설치된 것입니다.

**참고:** 개발자 조직은 Data Cloud 설정에서 '시작하기'를 선택하여 Data Cloud를 수동으로 사용하도록 설정해야 합니다. 자세한 내용은 [Data Cloud 설정](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)을 참조하십시오.

## Salesforce 조직에서 사용자 추가

**이유:** Tableau Next에 본인 외에 다른 사용자를 추가해야 하는 경우, Salesforce 조직에 해당 사용자를 추가해야 합니다. Data Cloud 및 Tableau Next에 대한 액세스 권한을 부여하려면 해당 사용자가 Salesforce에 이미 있어야 합니다. 이 단계에서는 조직에 사용자만 추가합니다. Tableau Next 및 Data Cloud에 대한 사용 권한 집합은 3단계에서 다룹니다.

수행하는 방법

Salesforce 조직에 사용자 추가:

1. '설정'의 '빠른 찾기' 상자에 사용자를 입력하고 선택합니다.
2. 새 사용자를 선택하여 단일 사용자를 추가하거나 여러 사용자 추가를 선택합니다.
3. 만들려는 사용자와 연결할 사용자 라이선스 및 프로필을 선택합니다. Tableau Next 사용자에게는 최소한 Identity 사용자 라이선스가 필요하지만 해당하는 경우 다른 라이선스를 사용할 수도 있습니다.
    
    ![Salesforce에서 새 사용자를 만들기 위한 설정 페이지입니다. 여기에는 여러 필드가 있으며 '사용자 라이선스' 필드가 하이라이트되어 있습니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tabnext_setup_lic.png)
4. 암호 생성 및 이메일로 사용자에게 알림을 선택하여 각 사용자에게 로그인 이름과 임시 비밀번호를 보냅니다.
5. 작업 내용을 저장합니다.

Salesforce 사용자 추가에 대한 자세한 내용은 [사용자 추가 지침](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5), [단일 사용자 추가](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5) 및 [여러 사용자 추가](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)를 참조하십시오.

## 사용자에게 Data Cloud 설계자 및 Tableau Next 관리자 사용 권한 할당

**이유:** Data Cloud 설계자는 Data Cloud를 사용하도록 설정하고 구성할 수 있습니다. 설계자는 Salesforce 관리자와 동일한 사용자이거나 다른 사용자일 수 있습니다. Salesforce 관리자(시스템 관리자 프로필 포함)인 경우 Data Cloud 설정에 액세스하기 위해 Data Cloud 표준 사용 권한 집합이 필요하지 않습니다. Tableau Next 관리자가 Tableau Next를 사용하도록 설정하고 구성할 수 있습니다. Tableau Next 관리자는 Data Cloud 설계자(권장), Salesforce 관리자 또는 다른 사용자와 동일한 사용자일 수 있습니다.

수행하는 방법

1. Data Cloud 및 Tableau Next를 설정하고 사용자 권한을 할당할 한 명 이상의 사용자에게 Data Cloud 설계자 및 Tableau Next 관리자 사용 권한을 할당합니다.
2. '설정'의 '빠른 찾기' 상자에 Users를 입력하고 사용자를 선택합니다.

!['사용자' 옵션이 하이라이트된 설정 패널입니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tabnext_setup_users.png)

4. 새 사용자를 추가하거나 기존 사용자를 편집합니다.
5. 사용자를 선택하고 권한 집합 할당을 클릭합니다.
6. 할당 편집을 클릭합니다.  
    ![할당 편집 단추가 하이라이트된 '권한 집합 할당' 탭입니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tabnext_setup_editassign.png)
7. Data Cloud Architect(Data Cloud 설계자) 사용 권한 집합을 선택하고 추가를 클릭합니다.
8. Tableau Next 관리자 사용 권한 집합을 선택하고 추가를 클릭합니다.  
    ![두 개의 목록이 있는 창입니다. 왼쪽에는 사용 가능한 사용 권한 집합이 있고, 오른쪽에는 사용하도록 설정된 사용 권한 집합이 있습니다. 오른쪽이 하이라이트되어 있으며 여기에는 Data Cloud 설계자 및 Tableau Next 관리자의 사용 권한 집합이 있습니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tabnext_setup_permset.png)
9. 변경 내용을 저장합니다.

Tableau Next의 사용 가능한 사용 권한 집합에 대한 자세한 내용은 [Tableau Next 사용 권한 집합 및 라이선스](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) 및 [사용자에게 Tableau Next 사용 권한 집합 할당](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)을 참조하십시오. Data Cloud 설계자 사용 권한에 대한 자세한 내용은 [Data Cloud 표준 사용 권한 집합](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)을 참조하십시오.

## 수고하셨습니다!

축하합니다! 이제 Data Cloud 및 Tableau 시맨틱을 갖춘 Salesforce 조직과 Tableau Next 관리자가 생겼습니다! 다음 단계를 계속 진행하여 Data Cloud를 구성하고 Tableau Next를 사용하도록 설정합니다.

_후속 작업:_ [2단계: Data Cloud 구성 및 Tableau Next 사용](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_configure_data_cloud.htm)

## 리소스

- [Salesforce를 구매하면 어떻게 됩니까?](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [라이선스 개요](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [사용자 보기 및 관리](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Data Cloud 표준 사용 권한 집합](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [사용자 추가](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5), [단일 사용자 추가](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5) 및 [여러 사용자 추가에 대한 지침](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)
- [Data Cloud 설정](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Salesforce 조직 활성화](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)