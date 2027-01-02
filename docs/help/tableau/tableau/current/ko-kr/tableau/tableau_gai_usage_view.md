---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef88ef210febd84a57a9d4a1d3d8d8e61a5961acec96dddd56fd7efb23309bf2
title: 크레딧 소비량 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3327f7a9cb962e39f4122c62e28ada28803f681b5303ef27068b43e9f7949c7
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 크레딧 소비량 보기

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**참고**: 2025년 10월부터 Tableau의 AI에서 사용하는 AI에 대해 더 이상 Einstein Request 크레딧이 소비되지 않습니다. Data 360 서비스와 같은 다른 서비스는 계속해서 다른 유형의 크레딧을 소비할 수 있습니다. 자세한 내용은 [Einstein Request 및 Flex Credit Rate Card 업데이트 FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1)를 참조하십시오.

Tableau에서 생성형 AI 기능을 사용할 때, Einstein 데이터 수집 및 저장(감사 추적이라고도 함) 기능을 사용하고 있다면 Data 360 크레딧이 소비될 수 있습니다. 이 기능에 대한 자세한 내용은 Salesforce 도움말에서 [생성형 AI 감사 및 피드백 데이터](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)를 참조하십시오.

사용량을 추적하려면 다음 옵션을 사용하면 됩니다.

**Salesforce Data 360에서**:

- 디지털 지갑을 사용하면 소비된 Data 360 크레딧 총 수와 남은 요청 수를 확인할 수 있습니다.
    
    **참고**: 디지털 지갑에 Einstein Request 잔액이 아직 남아 있을 수도 있습니다. 하지만 2025년 10월 6일부터 Tableau의 AI 기능에 Einstein Request가 더 이상 소비되지 않습니다.
- 미리 구축된 대시보드를 보면 기능 영역별 사용자 수, 요청 수, 주간 토큰 사용량, 사용자 피드백을 확인할 수 있습니다.

**Tableau에서**:

- Data 360에 연결하고 디지털 지갑 테이블의 데이터를 사용하여 비주얼리제이션을 작성합니다. Tableau에서 디지털 지갑 데이터 테이블에 연결하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [Tableau에서 디지털 지갑 데이터 쿼리](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&language=ko)를 참조하십시오.

## 디지털 지갑에서 크레딧 소비량 보기

디지털 지갑은 Salesforce 조직을 위해 Data 360에서 제공되는 무료 계정 관리 도구입니다. 이는 실시간에 가까운 데이터와 도구를 제공하여 소비 사용량을 관리하는 데 도움이 됩니다. 디지털 지갑 홈 페이지에서 소비된 크레딧 수와 남은 크레딧에 대한 요약을 확인할 수 있습니다. 또한 세부 정보로 드릴다운하여 유형, 요일 및 시간별로 사용량을 분류한 내용을 볼 수 있습니다. 디지털 지갑에 대한 자세한 내용은 Salesforce 도움말에서 [디지털 지갑 정보](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&language=ko)를 참조하십시오.

![Salesforce Data Cloud의 디지털 지갑 요약 페이지입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_digital_wallet_summary.png)

### 사용 권한

Salesforce 조직에서 디지털 지갑에 액세스하려면 소비량 보기 사용 권한을 할당받아야 합니다. 사용자 프로필이 시스템 관리자인 경우 이 사용 권한은 기본적으로 활성화되어 있으며, 디지털 지갑 소비량 카드에 액세스하여 크레딧 소비 사용량을 볼 수 있습니다.

시스템 관리자는 사용자 지정 사용 권한 집합에 소비량 보기 사용 권한을 추가할 수 있습니다. 그런 다음 해당 사용 권한 집합을 다양한 프로필과 개별 사용자에게 적용할 수 있습니다. 사용자 지정 사용 권한에 대한 자세한 내용은 Salesforce 도움말에서 [사용자 정의 권한](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&language=ko)을 참조하십시오.

또한 사용자 프로필에 소비량 보기 사용 권한을 추가하여 해당 프로필 유형의 모든 사용자에게 액세스 권한을 부여할 수도 있습니다. 디지털 지갑 사용 권한에 대한 자세한 내용은 Salesforce 도움말에서 [디지털 지갑 권한](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&language=ko)을 참조하십시오.

사용자 프로필에 대해 이 사용 권한을 활성화하려면 다음을 수행합니다.

1. Salesforce 조직의 오른쪽 상단에서 설정 ![Salesforce 설정 기어 아이콘](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_setup_icon_19x20.png) 아이콘을 선택합니다.
2. 드롭다운 메뉴에서 설정을 선택합니다.
    
    ![Salesforce 설정 메뉴 옵션입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_data_cloud_setup3.png)
3. Quick Find(빠른 찾기) 상자에 Users(사용자)를 입력한 다음 결과에서 **Profiles(프로필)**를 선택합니다.
    
    ![프로필 옵션을 보여주는 Salesforce 설정 사용자 메뉴입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Profiles(프로필) 페이지에서 소비량 보기 사용 권한이 있는 사용자 유형의 Profile Name(프로필 이름)을 선택합니다. Profile Name(프로필 이름)을 클릭하면 해당 프로필을 사용하는 모든 사용자의 사용 권한을 열어서 편집할 수 있습니다.
    
    ![Salesforce 사용자 프로필 페이지입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_setup_profiles.png)
5. 사용자의 Profiles(프로필) 페이지에서 System(시스템) 섹션까지 아래로 스크롤한 다음, System Permissions(시스템 사용 권한)을 선택합니다.
    
    ![Salesforce 사용자 프로필 설정 페이지입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_setup_sys_permissions.png)
6. System Permissions(시스템 사용 권한) 페이지에서 편집을 클릭합니다.
    
    ![Salesforce 시스템 사용 권한 편집 옵션입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. View Consumption(소비량 보기) 사용 권한으로 스크롤하고 Enabled(사용) 확인란을 선택합니다. 그런 다음 저장을 클릭합니다.
    
    ![Salesforce 사용자 프로필 페이지에서 '소비량 보기' 시스템 사용 권한이 활성화된 모습입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_set_user_permission_dw.png)

### 디지털 지갑 보기

앱 실행기의 소비량 카드를 통해 Salesforce 조직의 디지털 지갑으로 이동할 수 있습니다. 디지털 지갑에 액세스하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [디지털 지갑 액세스](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&language=ko)를 참조하십시오.

1. Salesforce 조직의 오른쪽 상단에서 앱 실행기를 클릭합니다.
2. 검색 상자에 Consumption Cards(소비량 카드)를 입력한 후 결과에서 선택합니다.
    
    ![검색 상자에 소비량 카드가 표시된 Salesforce 앱 실행기입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_view_dw.png)

## 미리 구축된 대시보드로 소비 사용량 모니터링

Einstein Generative AI Audit & Feedback(Einstein 생성형 AI 감사 및 피드백) 대시보드를 사용하여 Tableau 생성형 AI 기능의 사용을 모니터링할 수 있습니다. 주간 요청 수, 사용자 참여, 사용자 피드백, 토큰 소비량을 보고 분석할 수 있습니다.

이 대시보드에 액세스하고 사용하려면 먼저 Salesforce 조직에서 Einstein generative AI data collection and storage(Einstein 생성형 AI 데이터 수집 및 저장)을 사용하도록 설정해야 합니다. Einstein 생성형 AI 데이터 수집 및 저장을 설정하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [Salesforce 조직 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-your-salesforce-org) 및 [Einstein 생성형 AI 데이터 수집 및 저장 설정(영문)](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&language=ko)을 참조하십시오.

**참고**: 대시보드에 결과가 표시되지 않으면 Tableau의 AI 사이트 설정을 확인하고 Salesforce 조직에 로그인하여 Tableau Cloud 웹 작성, Tableau Prep 또는 Tableau Catalog에 대해 Tableau의 AI를 설정했는지 확인하십시오. [Tableau의 AI 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-tableau-ai)을 참조하십시오. 결과는 24시간 이내에 나타납니다.

![Einstein 생성형 AI 감사 및 피드백 대시보드입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Data 360에서 감사 및 피드백 대시보드를 보려면 다음을 수행합니다.

1. Salesforce 조직에서 App Launcher(앱 실행기)를 클릭하고 검색 필드에 Data Cloud를 입력합니다.
    
    ![앱 목록이 표시된 Salesforce의 앱 실행기 메뉴입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_data_cloud.png)
2. Data 360의 오른쪽 상단에서 드롭다운을 선택하고 목록에서 대시보드를 선택합니다.
    
    ![Salesforce Data Cloud 더 보기 메뉴입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_data_cloud_more_menu.png)
3. 대시보드의 왼쪽 패널에서 FOLDERS(폴더) 아래의 All Folders(모든 폴더)를 클릭합니다.
    
    - 검색 상자에 Einstein을 입력합니다.
    - Einstein Generative AI Audit & Feedback(Einstein 생성형 AI 감사 및 피드백)을 클릭합니다.
        
        ![Einstein 생성형 AI 대시보드 폴더를 보여주는 Salesforce 조직 모든 대시보드 폴더입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_dashboards_all_folders.png)
4. Einstein Generative AI Audit & Feedback(Einstein 생성형 AI 감사 및 피드백) 폴더에서 Einstein Generative AI Audit & Feedback(Einstein 생성형 AI 감사 및 피드백)을 클릭합니다.
    
    ![Einstein 생성형 AI 감사 및 피드백 대시보드 링크입니다.](/tableau/current/ko-kr/tableau/ko-kr/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

대시보드가 열리고 Recent(최근 항목) 목록에 추가됩니다.