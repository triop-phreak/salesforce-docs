---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50f5e82157a7d5517b1a7afc33ea672631941730db7114603efee30607c6158d
title: 사이트에 Tableau의 AI 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5ef21b2d2f5918b8ee5faea3aae2745eacf9526ccc4103bc6d2394225df62df
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud 사이트에 Tableau의 AI 설정

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Tableau의 AI는 신뢰할 수 있는 생성형 AI 기능을 전체 Tableau 플랫폼에 도입합니다.Tableau의 AI는 Tableau Prep 흐름에서 데이터를 정리하는 데 도움이 되는 단계를 제안하고, Tableau Prep 흐름에 대한 계산을 만들거나 비주얼리제이션을 작성할 때, 데이터 탐색에 유용한 질문을 추천하고, 핵심 메트릭을 요약하고, 데이터 집합에서 바로 매력적인 비주얼리제이션을 만들어 데이터 분석을 향상시키고, 대시보드에서 인사이트를 탐색하고 수집하는 데 도움을 줄 수 있습니다.

Tableau의 AI는 생성형 AI를 기반으로 하며 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm) 및 보안 제어 기능을 상속합니다.Tableau의 AI에 대해 자세히 알아보려면 [Tableau의 AI](https://help.tableau.com/current/tableau/ko-kr/about_tableau_gai.htm)를 참조하십시오.Einstein 생성형 AI에 대한 자세한 내용은 Salesforce 도움말에서 [Einstein 생성형 AI 소개(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5)를 참조하십시오.

이 항목에는 네 가지 시나리오에 대한 절차가 포함되어 있으며, 각 시나리오는 Tableau Cloud에서 사용하도록 AI를 구성하는 데 필요한 단계를 안내합니다.따라야 할 단계는 수행하려는 작업에 따라 달라집니다.

- **AI 무료 체험**: 기존 Tableau Cloud 고객이지만 Tableau+가 없는 경우 일부 Tableau Agent 기능의 60일 평가판을 시작할 수 있습니다.자세한 내용은 [기존 사이트에서 Tableau Agent 체험](#Try-AI-Discover)을 참조하십시오.
- **평가판 고객:** 평가판으로 Tableau의 AI를 사용 중인 경우 이 항목 뒷부분의 지침인 [Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정](#GenAI_trial)로 이동하십시오.
- **Tableau Pulse 고객:** Tableau Cloud 관리자는 Tableau Pulse에서 Ask Q&A에 대한 인사이트 요약 및 더 나은 의미적 일치 기능을 설정할 수 있습니다.자세한 내용은 [Tableau Pulse용 Tableau의 AI](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-ai-in-tableau-pulse)를 참조하십시오.
- **Tableau Cloud+ 및 Tableau+ 고객:** Tableau Cloud+ 및 Tableau+ 고객은 Pulse의 Tableau Agent뿐 아니라 다른 생성형 AI 및 Tableau Agent 기능도 구성할 수 있습니다.이러한 기능은 Salesforce에서 추가 구성 단계가 필요하며, [AI용 Tableau Cloud 사이트 구성](#GenAI_config_SF_Tab)에 설명되어 있습니다.

**다른 응용 프로그램에서 Tableau Agent 액세스**

- **Tableau Desktop**(버전 2025.1 이상): AI를 사용하도록 설정하고 Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 사이트에 로그인한 사용자는 Tableau Agent에 액세스하고 대시보드의 Tableau Agent(버전 2026.2.4 이상) 설정을 구성할 수 있습니다.자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [Tableau Agent로 뷰 작성 및 데이터 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/desktop_einstein.htm)을 참조하십시오.
- **Tableau Prep**(버전 2025.2 이상): AI를 사용하도록 설정하고 Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 사이트에 로그인한 사용자는 Tableau Prep Builder 및 Tableau Prep 웹 작성용 Tableau Cloud에서 Tableau Agent에 액세스하여 데이터를 정리하고 변환할 수 있습니다.이 기능에 대한 자세한 내용은 Tableau Prep 도움말에서 [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)을 참조하십시오.
- **Tableau Server**(버전 2025.3 이상): AI를 사용하도록 설정한 Tableau Server에 연결하는 경우 Tableau Agent를 사용할 수 있습t니다.Tableau Server에서 Tableau Agent를 사용하는 방법에 대한 자세한 내용은 [Tableau Server 사이트에서 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

## Tableau Cloud에서 AI를 사용하기 위한 필수 요건

**참고**: Government Cloud 사용자는 Tableau의 AI를 사용할 수 없습니다.

Tableau Cloud 고객은 사이트에서 생성형 AI를 구성하기 위한 몇 가지 옵션을 사용할 수 있습니다.필요한 단계는 사용자가 액세스할 수 있는 기능과 사용하려는 기능에 따라 달라집니다.

- Tableau Pulse 기능(예: 인사이트 요약 및 Ask Q&A에 대한 더 나은 의미적 일치)은 Tableau Cloud 사이트 설정에서 사용하도록 설정해야 하지만, Salesforce 조직에 로그인할 필요는 없습니다.
- Pulse의 Tableau Agent 기능은 Tableau Cloud 사이트 설정에서 사용하도록 설정해야 하고, Salesforce 조직에 연결되어 있어야 합니다.자세한 내용은 [AI용 Tableau Cloud 사이트 구성](#GenAI_config_SF_Tab) 및 [Tableau Pulse용 Tableau의 AI](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-ai)를 참조하십시오.
- 생성형 AI를 Tableau Cloud 웹 작성, Tableau Prep 및 Tableau Catalog와 같은 다른 기능과 함께 사용하려면 Tableau Cloud+ 또는 Tableau+가 있어야 하며, Tableau와 Salesforce 모두에서 구성이 필요합니다.지침은 [AI용 Tableau Cloud 사이트 구성](#GenAI_config_SF_Tab)을 참조하십시오.이러한 기능을 위해 Tableau의 AI를 설정하려면 다음이 필요합니다.
    
    - Tableau Cloud+ 또는 Tableau+가 있는 Tableau Cloud 사이트.자세한 내용은 [Tableau Cloud+ Edition 정보](https://help.tableau.com/current/online/ko-kr/to_tab_cloud_plus_features.htm) 또는 [Tableau+ 정보](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm)를 참조하십시오.
    - Einstein 생성형 AI가 설정된 Salesforce 조직.Tableau Cloud+ 또는 Tableau+를 구매하면 Salesforce 조직이 프로비저닝되지만 이미 보유하고 있는 경우 Einstein 생성형 AI에 대해 조직을 구성해야 합니다.아래 지침에 따라 진행하십시오.
    - Data Cloud 인스턴스.Tableau Cloud+ 또는 Tableau+를 구매하면 Data Cloud 인스턴스가 아직 없는 경우 이 인스턴스가 제공됩니다.
    - Tableau 및 Salesforce에 대한 적절한 사용 권한 및 자격 증명.관련 설명은 아래에 있습니다.
    
    자세한 지침은 아래의 [AI용 Tableau Cloud 사이트 구성](#GenAI_config_SF_Tab)을 참조하십시오.

### Tableau 및 Salesforce 연결에 필요한 사용 권한 및 자격 증명

Salesforce 조직을 Tableau 사이트에 연결하려면 다음 역할 및 사용 권한이 있는 사용자 자격 증명이 필요합니다.

- **Tableau**: _Tableau Cloud 사이트 관리자(Explorer 또는 Creator)_ 역할.이 사이트 역할 및 관련 사용 권한 설정에 대한 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm)을 참조하십시오.
- **Salesforce**: _응용 프로그램 사용자 지정 프로필_ 사용 권한.이 사용 권한에 대한 자세한 내용은 Salesforce 도움말에서 ['응용 프로그램 사용자 지정' 프로필 사용 권한이 있는 사용자 기능(영문)](https://help.salesforce.com/s/articleView?id=000386451&type=1)을 참조하십시오.
    
    Salesforce 조직에 연결하려 할 때 'API\_CURRENTLY\_DISABLED: 이 사용자에 대해 API가 사용되지 않도록 설정되었습니다'라는 오류가 발생하면, 시스템 > 시스템 권한에서 해당 사용자 프로필을 확인하고 API 사용 가능 확인란이 선택되어 있는지 확인하십시오.

**참고**: Tableau Cloud+ 또는 Tableau+ 고객을 대상으로 Salesforce 조직이 프로비저닝되는 경우 생성되는 관리자에게는 이미 응용 프로그램 사용자 지정 권한이 할당되어 있어야 합니다.이 사용 권한에 대한 자세한 내용은 Salesforce 도움말에서 [사용자 지정 사용 권한(영문)](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) 및 [사용자 지정 설정에 사용 권한 부여(영문)](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5)를 참조하십시오.

## AI용 Tableau Cloud 사이트 구성

Tableau에서 생성형 AI를 최대한 활용하려면 Salesforce와 Tableau Cloud 사이트 모두에서 구성을 변경해야 합니다.이는 여러 단계로 구성된 프로세스이며 다음 절차에서는 이 작업을 수행하는 방법을 설명합니다.이러한 옵션은 Tableau+ 고객에게 제공됩니다.

간단히 설명하자면, 구성은 크게 두 부분으로 구성되며, Salesforce에서 Einstein 생성형 AI를 설정한 다음 Tableau Cloud 사이트에서 설정합니다.

**참고**: Tableau+의 기존 Salesforce 인스턴스가 있는 경우 Salesforce 관리자와 협력하여 Salesforce 조직이 적절하게 구성되었는지 확인해야 합니다.Salesforce 관리자가 Salesforce 조직의 구성을 완료한 후, Tableau 관리자에게 필요한 사용 권한이 있는 Salesforce 사용자의 자격 증명 집합을 제공할 수 있습니다.그런 다음 Tableau 관리자가 이러한 자격 증명을 사용하여 Tableau의 AI 및 해당 Salesforce 조직에 대한 연결을 사용하도록 설정할 수 있습니다.

다음은 이러한 단계의 개요와 자세한 지침입니다.

- Salesforce에서 Einstein 생성형 AI 설정:
    
    [1단계: Salesforce 조직 활성화](#GenAI_activate_SForg).
    
    [2단계: Data Cloud 설계자 사용자 설정](#setup_dc_permissions).
    
    [3단계: Data Cloud 설정](#GenAI_enable_DC).
    
    [4단계: Salesforce 조직 구성](#configure_SF_org).

- [Tableau의 AI 구성](#GenAI_config_Tab)

### Salesforce에서 Einstein 생성형 AI 설정

Salesforce 조직에 대해 Einstein 생성형 AI를 설정하려면 다음 단계를 완료하십시오.

#### 1단계: Salesforce 조직 활성화

구매가 완료되면 아직 Salesforce 조직이 없는 경우 새 Salesforce 조직을 활성화하라는 초대장이 이메일로 전송됩니다.활성화하면 Salesforce 조직이 프로비저닝되고 Salesforce 조직의 사용자 생성이 완료됩니다.

**참고**: 기존 Salesforce 조직을 제공한 경우 Salesforce 관리자와 협력하여 Data Cloud 및 Einstein 생성형 AI의 사용을 설정하십시오.조직이 Data Cloud One Companion으로 구성된 경우 연결된 홈 조직에서 생성형 AI 설정 단계를 수행해야 합니다.자세한 내용은 Salesforce 도움말에서 [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) 콘텐츠를 참조하십시오.

#### 2단계: Data Cloud 설계자 사용자 설정

Data Cloud를 설정하려면 Data Cloud 설계자 사용 권한 집합이 있어야 합니다.설정 메뉴에서 Data Cloud 설정이 보이지 않으면 이 섹션의 단계를 완료하십시오.해당 설정이 보이면 다음 섹션으로 이동하여 Data Cloud를 설정하면 됩니다

Data Cloud 사용 권한 집합에 대한 자세한 내용은 Salesforce 도움말에서 [Data 360 표준 사용 권한 집합](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)을 참조하십시오.

![Salesforce 설정 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_data_cloud_setup2.png)

##### 사용자에게 Data Cloud 설계자 사용 권한 집합 추가

1. 오른쪽 상단에서 설정![Salesforce 설정 기어 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_icon_19x20.png) 아이콘을 선택합니다.
2. 드롭다운 메뉴에서 설정을 선택합니다.
    
    ![Salesforce 설정 메뉴 옵션입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_data_cloud_setup3.png)
3. Quick Find(빠른 찾기) 상자에 Users(사용자)를 입력한 다음 결과에서 **Users(사용자)**를 선택합니다.
    
    ![사용자 설정 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_users.png)
4. Users(사용자) 페이지에서 Data Cloud 사용 권한이 있어야 하는 사용자를 선택합니다.User name(사용자 이름), Alias(별칭) 또는 Username(사용자 이름)을 클릭하여 사용자 프로필을 열고 편집합니다.
    
    ![Salesforce의 관리자 목록 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_user_list.png)
5. 사용자에게 할당된 사용 권한 집합을 보려면 사용자 프로필 페이지에서 Permission Set assignments(사용 권한 집합 할당)를 마우스오버하고 Edit Assignments(할당 편집)를 선택합니다.사용자에게 이미 Data Cloud 설계자 또는 Data Cloud 마케팅 관리자 사용 권한 집합이 할당된 경우 처음 5개의 사용 권한 집합에 표시됩니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_user_permissions.png)
6. Permission Sets(사용 권한 집합) 페이지의 Available Permission Sets(사용 가능한 사용 권한 집합)에서 Data Cloud Architect(Data Cloud 설계자) 사용 권한을 선택한 다음 Add(추가) 화살표를 선택하여 Enabled Permissions Sets(사용된 사용 권한 집합)에 추가합니다.그런 다음 저장을 선택합니다.
    
    ![Salesforce의 사용 권한 집합 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_add_permissions.png)

이제 설정 메뉴에서 Data Cloud 설정이 표시되어야 합니다.

![Data Cloud 설정 메뉴 옵션이 하이라이트된 Salesforce 설정 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_data_cloud_setup.png)

#### 3단계: Data Cloud 설정

프로비저닝된 Salesforce 조직에서 Data Cloud를 사용하도록 설정합니다.사용자는 Data Cloud를 사용하도록 설정하기 위해 할당된 Data Cloud 설계자 사용 권한 집합을 보유해야 합니다.Salesforce에서 Data Cloud를 설정하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [Data 360 설정 및 켜기(영문)](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)를 참조하십시오.

1. Salesforce에서 Salesforce 조직에 로그인합니다.
2. 오른쪽 상단에서 설정![Salesforce 설정 기어 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_icon.png) 아이콘을 선택합니다.
3. 드롭다운 메뉴에서 Data Cloud 설정을 선택합니다.이 옵션이 표시되지 않으면 사용자에게 Data Cloud 사용 권한이 설정되지 않았을 수 있습니다.그러한 경우 [2단계: Data Cloud 설계자 사용자 설정](#setup_dc_permissions)의 단계를 따르십시오.
    
    ![Data Cloud 설정 메뉴 옵션이 하이라이트된 Salesforce 설정 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_data_cloud_setup.png)
4. Data Cloud 설정 페이지의 왼쪽 하단에서 Get Started(시작하기)를 선택하여 조직의 Data Cloud 프로비저닝을 시작합니다.이는 몇 분 정도 걸릴 수 있습니다.
    
    ![Salesforce 조직의 Data Cloud 설정 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_datacloud.png)

이 프로세스는 자동으로 실행됩니다.완료되면 페이지가 아래 페이지와 유사하게 보일 것입니다.

![초기 설정이 완료되면 Welcome to Data Cloud(Data Cloud 시작) 화면이 나타납니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_datacloud2.png)

#### 4단계: Salesforce 조직 구성

Einstein 생성형 AI를 설정하려면 Salesforce 조직을 설정해야 합니다.Einstein 트러스트 레이어를 켜고, 데이터 마스킹을 설정하고, Einstein 생성형 AI 데이터 수집 및 저장을 사용하도록 설정하려면 Data Cloud 설정을 완료해야 합니다.

다음을 수행해야 합니다.

- Einstein과 Data Cloud를 동기화하고 생성형 AI 기능을 사용할 수 있도록 Einstein 생성형 AI를 설정합니다.
- Einstein 트러스트 레이어를 설정하고 PII(개인 식별 정보)에 대한 데이터 마스킹을 설정합니다.
- (선택 사항) Einstein 생성형 AI 감사 및 피드백 데이터를 Data Cloud에 저장할 수 있도록 Einstein 데이터 수집 및 저장을 설정합니다.

자세한 내용은 Salesforce 도움말에서 [Einstein 생성형 AI 설정(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)을 참조하십시오.

##### Einstein 설정

1. Salesforce 조직에서 설정 페이지가 아직 표시되지 않았으면 페이지의 오른쪽 상단에 있는 설정![Salesforce 설정 기어 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_icon.png) 아이콘을 선택합니다.그런 다음 드롭다운 메뉴에서 설정을 선택합니다.
2. Quick Find(빠른 찾기) 상자에 Einstein Setup(Einstein 설정)을 입력한 다음 결과에서 Einstein Setup(Einstein 설정)을 선택합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_einstein.png)
3. Turn on Einstein(Einstein 설정)을 사용하도록 설정합니다.

![Einstein 생성형 AI, 트러스트 및 감사를 사용하도록 설정하는 옵션이 포함된 Einstein 설정 대화 상자](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_einstein_setup.png)

##### Einstein 트러스트 레이어 설정

Einstein 트러스트 레이어는 프롬프트를 LLM(대규모 언어 모델)으로 보내기 전에 프롬프트에서 민감한 정보를 식별하고 마스킹합니다.Einstein 트러스트 레이어는 데이터 마스킹을 사용하여 PII(개인 식별 정보)와 같은 민감한 데이터가 외부 LLM에 노출되지 않도록 보호합니다.생성형 AI에 대한 신뢰를 구축하고 최종 사용자 경험에 통합된 데이터 개인 정보 보호 제어를 맞춤 설정하려면 이 단계를 완료하십시오.

**참고**: Einstein 트러스트 레이어를 설정하고 데이터 마스킹을 구성하려면 먼저 Data Cloud 설정을 완료해야 합니다.

1. Einstein 설정 페이지의 Einstein Trust Layer 설정 구성 섹션에서 Einstein Trust Layer로 이동을 선택합니다.
2. Einstein Trust Layer(Einstein 트러스트 레이어) 페이지에서 Large Language Model Data Masking(대규모 언어 모델 데이터 마스킹)을 설정하고 조직에 PII 마스킹 옵션을 설정합니다.
    
    ![Einstein 트러스트 레이어 및 PII 마스킹 설정 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_trust_pii_2.png "Einstein 트러스트 레이어 PII 마스킹 설정입니다.")

##### Einstein 생성형 AI 데이터 수집 및 저장 설정

Salesforce 조직에서 생성형 AI 사용을 추적하고 AI 사용이 보안, 개인 정보 보호, 규정 및 AI 거버넌스 정책을 준수하는지 확인할 수 있습니다.이 기능을 사용하면 Data Cloud 크레딧이 소비될 수 있습니다.자세한 내용은 [Tableau의 AI 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage.htm)을 참조하십시오.

**참고**: Einstein 생성형 AI 데이터 수집 및 저장을 설정하려면 먼저 Data Cloud 설정을 완료해야 합니다.

1. Quick Find(빠른 찾기) 상자에 Einstein Audit(Einstein 감사)을 입력한 다음 결과에서 Einstein Audit, Analytics, and Monitoring Setup(Einstein 감사, 분석 및 모니터링 설정)을 선택합니다.
    
    ![Einstein 피드백 페이지를 검색하는 Salesforce 조직 설정의 빠른 찾기 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_feedback.png)
2. Einstein Audit, Analytics, and Monitoring Setup(Einstein 감사, 분석 및 모니터링 설정) 페이지에서 Audit and Feedback(감사 및 피드백)을 설정합니다.Einstein 생성형 AI 감사 데이터가 Data Cloud에 제공되기까지 몇 시간이 걸릴 수 있습니다.
    
    ![Salesforce 조직의 Einstein 피드백 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_sf_setup_feedback2.png)

### Tableau의 AI 구성

다음 절차에 따라 Tableau Cloud의 특정 기능에 대한 생성형 AI 기능을 사용하도록 설정합니다.일부 기능의 경우 단일 사용자 그룹에 대해 설정하거나 사이트의 모든 사용자에 대해 설정하도록 선택할 수 있습니다.자세한 내용은 [그룹 내 사용자에 대해 Tableau의 AI 설정](#AI_user_groups)을 참조하십시오.

**참고:** 이 기능은 Einstein 트러스트 레이어를 기반으로 구축된 생성형 AI를 사용합니다. 데이터는 사용자 환경에 원활하게 통합되는 데이터 및 개인 정보 보호 제어를 통해 안전하게 유지됩니다. 자세한 내용은 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 참조하십시오.

1. 사이트 관리자로 Tableau Cloud에 로그인합니다.
2. 생성형 AI 기능을 설정하려는 사이트에서 설정을 선택합니다.
3. (선택 사항) 기능별 AI 설정 섹션에서 동작![동작 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_menu_24x13.png)메뉴를 선택하고 Tableau Pulse: 핵심 메트릭 인사이트 요약과 Tableau Pulse: 질문에 대해 의미적으로 더 많이 일치하는 인사이트를 원하는 언어로 답변 받기 옆에 있는 설정을 선택합니다.이러한 기능을 사용하려면 Salesforce 조직이 필요하지 않습니다.
4. Salesforce 조직에 로그인합니다.
    
    - Salesforce에 연결을 선택합니다.
    - 로그인|Salesforce 페이지에서 Salesforce 조직의 Salesforce 사용자 자격 증명을 입력합니다.
        
        - Salesforce 사용자 ID에 Customize Application Profile(응용 프로그램 사용자 지정 프로필) 사용 권한을 할당해야 합니다.자세한 내용은 Salesforce 도움말에서 ['응용 프로그램 사용자 지정' 프로필 사용 권한이 있는 사용자 기능(영문)](https://help.salesforce.com/s/articleView?id=000386451&type=1)을 참조하십시오.
        - Salesforce 조직에 Einstein 생성형 AI가 설정되어 있어야 합니다.
        
        ![사용자 이름 및 비밀번호 필드와 파란색 로그인 단추가 있는 Salesforce 로그인 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_login_sf.png)
    - 액세스 허용 페이지에서 허용을 선택합니다.
    - Salesforce 조직에 성공적으로 연결되면 필요에 따라 연결을 편집, 테스트 또는 삭제할 수도 있습니다.
        
        ![연결 섹션이 표시된 Tableau의 AI 사이트 설정입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. 설정하려는 각 Tableau의 AI 기능에 대해 동작 ![동작 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_menu.png)메뉴를 선택한 다음 설정을 선택합니다.다음 기능 중에서 선택합니다.
    
    - Pulse의 Tableau Agent: 대화형 분석을 통해 더 심층적인 인사이트 제공: 사용자가 Pulse의 Tableau Agent를 사용하여 메트릭 그룹을 탐색할 수 있습니다.Pulse의 Tableau Agent는 통계 알고리즘을 사용하여 그룹화된 메트릭을 조사하고, 관련성 있고 흥미로우며 조사할 가치가 있는 인사이트를 표시합니다.이 기능에 대한 자세한 내용은 [Pulse의 Tableau Agent 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)을 참조하십시오.
        
        **참고:** Enhanced Q&A(Discover)의 이름이 Pulse의 Tableau Agent로 변경되었습니다.기능은 동일하게 유지됩니다.이름만 변경했을 뿐입니다.
    - 작성의 Tableau Agent: 대화형 UI를 사용하여 비주얼리제이션을 작성하거나 작업 완료: 사용자가 Tableau Cloud 웹 작성 및 Tableau Desktop(버전 2025.1 이상)에서 Tableau Agent의 도움을 받아 비주얼리제이션을 작성하고 계산을 만들고 이해할 수 있습니다.Tableau Agent에 대한 자세한 내용은 [Tableau Agent로 데이터 탐색](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm)을 참조하십시오.
    - 대시보드의 Tableau Agent: 대시보드 요약 및 인사이트를 제공하고, 사용자가 자연어로 데이터에 대한 질문을 할 수 있도록 돕는 기능: 대시보드 소비자가 대시보드에 대한 개요 또는 인사이트를 빠르게 얻고 기초 데이터 원본을 쿼리하여 데이터에 대해 질문할 수 있습니다.대시보드 작성자는 이러한 기능에 대한 액세스를 제어할 수 있을 뿐만 아니라 포함할 워크시트 및 인사이트를 구성할 수도 있습니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.
        
        **참고**: 대시보드의 Tableau Agent를 사용하려면 Tableau Agent를 사용하려는 모든 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한 기능이 사용자에게 필요합니다.전체 데이터 쿼리 사용 권한이 있어야 에이전트 작동에 필요한 기초 데이터에 액세스할 수 있습니다.관리자는 사용자가 Tableau Agent에서 직접 액세스 사용 권한을 요청할 수 있도록 하는 옵션을 구성할 수도 있습니다.자세한 내용은 [사용자가 대시보드의 Tableau Agent 액세스 권한을 요청하도록 허용](#request_permissions) 및 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.
    - Tableau Prep의 Tableau Agent: 데이터 정리 및 변환을 위한 단계 제안: 사용자가 Tableau Agent를 사용하여 데이터를 정리하고, 계산된 필드를 만들고, 흐름을 작성할 수 있습니다.이 기능은 Tableau Cloud의 Tableau Prep 웹 작성 및 Tableau Prep Builder(버전 2025.2 이상)에서 사용할 수 있습니다.Tableau Prep의 Tableau Agent에 대한 자세한 내용은 [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)을 참조하십시오.
    - Tableau Catalog의 Tableau Agent: 자산 설명의 초안 작성: 사용자가 데이터 원본, 통합 문서 및 테이블에 대한 설명을 자동으로 생성할 수 있습니다.Tableau Catalog의 생성형 AI에 대한 자세한 내용은 [웹 콘텐츠 관리](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm)를 참조하십시오.
    - Tableau Knowledge: AI 에이전트의 정확도를 높일 수 있도록 비즈니스 지식 관리 및 최적화: Tableau Knowledge를 사용하여 신뢰할 수 있는 Tableau Cloud 콘텐츠(통합 문서, 데이터 원본, 시트)와 조직의 컨텍스트 및 비즈니스 기본 설정을 결합한 연결된 지식 그래프를 만들 수 있습니다.자세한 내용은 Tableau Knowledge 정보를 참조하십시오.
        
        ![사용 가능한 AI 기능 목록이 표시된 Tableau의 AI 사이트 설정 섹션입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_agent_264.1.png)

#### 그룹 내 사용자에 대해 Tableau의 AI 설정

단일 사용자 그룹 또는 사이트의 모든 사용자에 대해 Tableau의 AI 기능을 설정할 수 있습니다.현재 이 옵션은 Pulse의 Tableau Agent(일부 기능), 작성의 Tableau Agent 및 Tableau Prep의 Tableau Agent 기능에서 사용할 수 있습니다.이러한 Tableau의 AI 기능에 사용할 사용자 그룹을 만드는 방법을 알아보려면 [그룹 만들기와 그룹에 사용자 추가](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm)를 참조하십시오.

1. Tableau의 AI에서 그룹 액세스를 설정하려는 기능의 동작![동작 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_menu_24x13.png)메뉴를 선택합니다.
2. 기능이 설정되어 있지 않으면 설정을 선택합니다.
3. 동작![동작 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_menu_24x13.png)메뉴를 다시 선택한 다음 사용자 그룹 선택을 선택합니다.
    
    ![사용자 그룹 선택 동작 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_group_menu.png)
4. 사용자 그룹 선택 대화 상자에서 단일 사용자 그룹을 선택한 다음 적용을 클릭합니다.이 사용자 그룹의 사용자만 선택한 기능 영역에 대해 Tableau Agent에 액세스할 수 있습니다.다른 모든 사용자는 Tableau Agent 아이콘을 클릭할 수 있지만 사용 권한 오류가 발생합니다.
    
    ![사용자 그룹 선택 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_select_user_groups.png)
5. 페이지 맨 위에서 저장을 클릭하여 사이트 설정을 저장합니다.

#### 사용자가 대시보드의 Tableau Agent 액세스 권한을 요청하도록 허용

대시보드의 Tableau Agent를 사용하려면 사용자에게 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한이 모두 부여되어 있어야 합니다.이러한 사용 권한이 없는 사용자가 Tableau Agent를 열 때 대시보드 뷰에서 직접 사용 권한을 요청하도록 허용할 수 있습니다.사용하도록 설정하면 사용자가 대시보드의 Tableau Agent를 열 때 액세스 요청 옵션이 표시됩니다.액세스 요청 이메일이 콘텐츠 소유자 또는 프로젝트 소유자에게 전송되며, 소유자가 필요한 사용 권한을 부여할 수 있습니다.

1. Tableau Cloud 사이트에 사이트 관리자로 로그인합니다.
2. 탐색 패널에서 설정을 클릭합니다.
3. 일반 탭에서 AI 기능에 대한 액세스 요청 섹션으로 스크롤합니다.
4. 사용자가 AI 액세스 및 전체 데이터 쿼리 권한을 요청할 수 있도록 허용 확인란을 선택합니다.
    
    ![AI 기능에 대한 액세스 요청 옵션을 사용하도록 설정하는 사이트 설정 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_dashboard_site_settings_request_access.png)
5. 설정 페이지 상단 또는 하단에서 저장을 클릭합니다.

## Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정

Tableau Cloud 무료 평가판에 등록하면 새로운 Tableau 사이트에서 Tableau의 AI를 테스트해볼 수 있습니다.평가판을 시작하려면 [등록 양식을 작성](https://www.tableau.com/ko-kr/products/trial)하거나 계정 담당자에게 문의하십시오.등록하면 새로운 Tableau Cloud 사이트에 대한 액세스 권한을 갖게 됩니다.

평가판 사용자의 경우 대부분의 구성이 자동으로 처리됩니다.평가판에서는 요청이 무료이지만, 시간당 요청할 수 있는 수에 제한이 있을 수 있습니다.

Tableau Cloud의 새로운 사이트 평가판에는 다음과 같은 Tableau의 AI 기능이 포함됩니다.

- Pulse의 Tableau Agent.질문을 할 때 표시되는 Tableau Pulse 인사이트 요약 및 Tableau Pulse 시맨틱 일치 기능은 Tableau+가 필요하지 않으므로, 해당 기능을 설정하기 위해 평가용 사이트가 필요하지 않습니다.
- 웹 작성, Tableau Desktop(버전 2025.1 이상) 및 Tableau Prep Builder(버전 2025.2 이상)의 Tableau Agent 기능.
- 대시보드의 Tableau Agent.

평가판을 사용하는 경우 다음 기능과 옵션을 사용할 수 없습니다.

- Tableau Catalog에서 Tableau Agent
- Tableau Knowledge
- 사용자 지정된 데이터 마스킹
- Data Cloud의 감사 추적

> [!TIP]
> 
> **팁:** 기존 Tableau 사이트에 Tableau의 AI 평가 기능 모두를 추가할 수는 없습니다.그러나 기존 사이트에서 Pulse의 Tableau Agent를 체험해 볼 수 있습니다.자세한 내용은 [기존 사이트에서 Tableau Agent 체험](#Try-AI-Discover)을 참조하십시오.

Tableau의 AI를 사용하려면 다음 단계를 완료하십시오.

1. 평가판 Tableau Cloud 사이트에 사이트 관리자로 로그인합니다.
2. 설정을 선택합니다.
3. Tableau의 AI 섹션의 기능별 AI 설정에서 동작![동작 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_actions_menu.png)메뉴를 선택한 다음 설정을 선택합니다.
    
    **참고**: 일부 기능의 경우 단일 사용자 그룹에 대해 설정하거나 사이트의 모든 사용자에 대해 설정하도록 선택할 수 있습니다.자세한 내용은 [그룹 내 사용자에 대해 Tableau의 AI 설정](#AI_user_groups)을 참조하십시오.
    
    ![평가판 사이트에 대해 AI 기능을 설정할 수 있는 Tableau의 AI 사이트 설정 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_admin_trials_264.1.png)
4. 다음 기능 중에서 선택합니다.
    
    - Tableau Pulse 인사이트 요약: 사용자가 팔로우하는 메트릭의 주요 인사이트 요약: 사용자가 개인화된 인사이트 요약을 확인하고 메트릭의 중요한 변경 사항에 대한 개요를 빠르게 얻을 수 있습니다.Tableau Pulse의 생성형 AI에 대한 자세한 내용은 [Tableau Pulse용 Tableau의 AI](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-ai-in-tableau-pulse)를 참조하십시오.
    - Tableau Pulse 시맨틱 일치: Ask Q&A에서 어떤 언어로든 더 정확성이 높은 인사이트 제공: 사용자가 Ask Q&A를 사용하여 단일 메트릭을 탐색할 때 원하는 언어로 최상의 시맨틱 결과를 얻을 수 있습니다.이 기능에 대한 자세한 내용은 [Tableau에서 Ask Q&A의 더 나은 시맨틱 일치 기능 켜기](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)를 참조하십시오.
    - Pulse의 Tableau Agent: 대화형 분석을 통해 더 심층적인 인사이트 제공: 사용자가 Pulse의 Tableau Agent를 사용하여 메트릭 그룹을 탐색할 수 있도록 하고, 관련성 있고 흥미로우며 조사할 가치가 있는 인사이트를 표시합니다.이 기능에 대한 자세한 내용은 [Pulse의 Tableau Agent 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)을 참조하십시오.
    - 작성의 Tableau Agent: 대화형 UI를 사용하여 비주얼리제이션을 작성하거나 작업 완료: 사용자가 Tableau Agent의 도움을 받아 비주얼리제이션을 작성하고 계산을 만들고 이해할 수 있습니다.Tableau Cloud 웹 작성의 Tableau Agent에 대한 자세한 내용은 [Tableau Agent로 데이터 탐색](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm)을 참조하십시오.
    - 대시보드의 Tableau Agent: 대시보드 요약 및 인사이트를 제공하고, 사용자가 자연어로 데이터에 대한 질문을 할 수 있도록 돕는 기능: 대시보드 소비자가 대시보드에 대한 개요 또는 인사이트를 빠르게 얻고 기초 데이터 원본을 쿼리하여 데이터에 대해 질문할 수 있습니다.대시보드 작성자는 이러한 기능에 대한 액세스를 제어할 수 있을 뿐만 아니라 포함할 워크시트 및 인사이트를 구성할 수도 있습니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.이 기능을 설정하려면 먼저 프로그램에 참여해야 합니다.
        
        **참고**: 대시보드의 Tableau Agent를 사용하려면 Tableau Agent를 사용하려는 모든 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한 기능이 사용자에게 필요합니다.전체 데이터 쿼리 사용 권한이 있어야 에이전트 작동에 필요한 기초 데이터에 액세스할 수 있습니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.
    - Tableau Prep의 Tableau Agent: 데이터 정리 및 변환을 위한 단계 제안: 사용자가 Tableau Agent를 사용하여 데이터를 정리하고, 계산된 필드를 만들고, 흐름을 작성하는 데 도움을 줄 수 있습니다.이 기능은 Tableau Cloud의 Tableau Prep 웹 작성 및 Tableau Prep Builder(버전 2025.2 이상)에서 사용할 수 있습니다.Tableau Prep의 Tableau Agent에 대한 자세한 내용은 [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)을 참조하십시오.
5. Tableau 통합 문서, 대시보드 또는 Tableau Prep 흐름으로 이동하고 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 선택하여 Tableau Agent 패널을 열고 요청을 입력합니다.Tableau Prep Builder에서 아이콘을 보려면 사용자가 Tableau의 AI를 설정한 상태로 Cloud 사이트에 로그인해야 합니다.

**중요**: 평가판이 만료된 후 프로덕션 사이트에서 Tableau의 AI를 사용하려면 Tableau Cloud+ 또는 Tableau+를 구매하고 Einstein 생성형 AI가 설정된 Salesforce 조직에 연결하고 이 항목에 설명된 구성 단계를 완료해야 합니다.

## 기존 사이트에서 Tableau Agent 체험

AI 체험하기 사이트 설정을 사용하여 기존 Tableau 사이트에서 Pulse의 Tableau Agent를 체험해 볼 수 있습니다.이 무료 평가판은 60일 동안 사용할 수 있으며 Pulse의 Tableau Agent로만 제한됩니다.자세히 알아보려면 [Pulse의 Tableau Agent 체험](https://help.tableau.com/current/online/ko-krs/tableau_gai_trial.htm)을 참조하십시오.Pulse의 Tableau Agent 이전 명칭은 Enhanced Q&A(Discover)였습니다.

> [!TIP]
> 
> **팁:** 기존 Tableau 사이트에서 AI 체험하기는 웹 작성 또는 대시보드용 Tableau Agent에 대한 액세스를 제공하지 않습니다.다른 Tableau의 AI 기능을 사용해 보려면 Tableau Cloud 새 사이트 평가판에 등록해야 합니다.자세한 내용은 [Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정](#GenAI_trial)을 참조하십시오.

Tableau+가 없지만 기존 Tableau Cloud 사이트가 있는 경우 'AI 체험하기' 사이트 설정을 사용하여 Tableau Agent를 체험해 볼 수 있습니다.

다음 Tableau의 AI 기능을 사용해 볼 수 있습니다.

- Pulse의 Tableau Agent
- Tableau Prep의 Tableau Agent(버전 2026.3.1 이상)

이 무료 평가판은 60일 동안 사용할 수 있으며 이러한 Tableau Agent 기능으로만 제한됩니다.Pulse의 Tableau Agent 이전 명칭은 Enhanced Q&A(Discover)였습니다.자세히 알아보려면 [Pulse의 Tableau Agent 체험](https://help.tableau.com/current/online/ko-krs/tableau_gai_trial.htm)을 참조하십시오.Tableau Prep의 Tableau Agent에 대한 자세한 내용은 [Prep의 Tableau Agent 무료 체험](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm#try-tableau-agent-in-prep-for-free)을 참조하십시오.

### 평가판 시작

**참고**: 평가판을 시작하기 전에 사이트에 Tableau Pulse가 이미 설정되어 있는지 확인하십시오.Tableau Pulse를 설정하는 방법을 알아보려면 [사이트에서 Tableau Pulse 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm)을 참조하십시오.

평가판이 시작된 후에는 평가판을 일시 중지할 수 있는 방법이 없습니다.평가판을 시작하면 사이트에서 Pulse의 Tableau Agent 및 Tableau Prep의 Tableau Agent가 자동으로 설정됩니다.평가판을 시작한 후 개별 기능을 해제할 수 있습니다.하지만 평가판은 전체 60일 동안 계속 실행됩니다.

1. Tableau Cloud 탐색 패널에서 설정을 선택합니다.
2. Tableau의 AI > AI 체험하기에서 무료 평가판 시작을 선택합니다.
3. 설정 페이지 맨 위에서 저장을 선택합니다.
    
    ![무료로 AI를 체험하기 위한 Tableau의 AI 사이트 설정입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

평가판에 필요한 추가 구성은 없습니다.Tableau의 AI는 Salesforce의 Einstein 생성형 AI로 구동되지만 평가 기간 동안 Tableau 사이트를 Salesforce에 연결할 필요는 없습니다.평가판은 공유 Salesforce 조직에 자동으로 연결됩니다.

### 평가판을 특정 사용자로 제한

기본적으로 Tableau Pulse 및 Tableau Prep의 Tableau Agent는 사이트의 모든 사용자가 사용할 수 있습니다.일부 사용자만 Tableau Prep의 Tableau Agent를 테스트할 수 있도록 하려면 특정 사용자 그룹으로 액세스를 제한하면 됩니다.

1. Tableau Cloud 탐색 패널에서 설정을 선택합니다.
2. Tableau의 AI > 기능별 AI 설정에서 해당 기능의 동작(...) 메뉴를 선택합니다.
3. 사용자 액세스를 선택합니다.
4. 액세스를 제한할 사용자 그룹을 선택한 후 적용을 선택합니다.
    
    ![사용자 그룹 선택 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_site_setting_select_user_groups.png)
5. 설정 페이지 맨 위에서 **저장**을 선택합니다.