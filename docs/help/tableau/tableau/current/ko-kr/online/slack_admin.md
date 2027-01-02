---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10a10ced66347f9c0b30a7bc5122675ee4a9700528de151f03a00e6097df853d
title: Tableau와 Slack 통합
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/slack_admin.md
canonical_url: https://help.tableau.com/current/online/ko-kr/slack_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 874c4643eb29fdcffbb97b8d4f879791fe9ea5b8ef6c910b34266563e9082eab
description: Integrate a Tableau site with a Slack workspace.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau와 Slack 작업 영역 통합

버전 2021.3부터 Tableau Server와 Tableau Cloud는 Slack용 Tableau 앱 통합을 지원합니다. 따라서 Slack 작업 영역에서 작업하는 동안 Tableau 스냅샷을 공유하여 협업하고, Tableau 콘텐츠를 검색하고, Tableau 데이터에 대한 알림을 수신할 수 있습니다.

Slack용 Tableau 앱을 사용하면 Tableau 사이트를 Slack 작업 영역에 연결할 수 있습니다. 사용하도록 설정된 후 Tableau 사용자는 다음을 수행할 수 있습니다.

- Slack에서 팀 동료가 콘텐츠를 공유할 때, 댓글에 언급될 때 또는 데이터 기반 알림에서 데이터가 지정된 임계값을 충족하는 경우 알림을 볼 수 있습니다. Tableau Cloud의 사이트 관리자 또는 Tableau Server의 서버 관리자가 사이트에서 알림을 사용하도록 설정한 경우 사용자는 Slack에서 [계정 설정](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm)을 구성하여 수신할 알림을 제어할 수 있습니다.
- Tableau URL을 Slack에 붙여 넣으면 비주얼리제이션의 미리 보기를 볼 수 있으므로 Slack에서 직접 데이터 관련 콘텐츠를 컨텍스트와 함께 공유할 수 있습니다.
- Slack DM 및 채널에서 Tableau 뷰 또는 통합 문서를 검색할 수 있습니다.
- Slack용 Tableau 앱에서 최근 항목 및 즐겨찾기에 액세스할 수 있습니다.

자세한 내용은 [Slack용 Tableau 앱을 사용하여 알림 수신, 검색 및 공유](https://help.tableau.com/current/pro/desktop/ko-kr/slack_tableau.htm)를 참조하십시오.

**참고:** 사이트에서 기능이 해제되어 있으면 일부 알림 기본 설정을 사용하지 못할 수 있습니다. 예를 들어, 사용자 표시 유형 설정이 제한됨으로 설정되어 있으면 알림이 해제됩니다. 자세한 내용은 [사이트 설정 참조](https://help.tableau.com/current/online/ko-kr/sites_add.htm) 및 [사이트 사용자 표시 유형 관리](https://help.tableau.com/current/online/ko-kr/user_visibility.htm#user)를 참조하십시오.

Slack을 Tableau 사이트와 통합하려면 Tableau 사이트에서 필요한 일부 구성 단계를 수행하고 연결하려는 Slack 작업 영역에서 일부 단계를 수행해야 합니다. 이 개요는 Tableau Cloud의 Tableau 사이트 관리자 또는 Tableau Server의 Tableau Server 관리자 및 Slack 작업 영역 관리자를 위한 단계를 제공합니다.

**요구 사항**

Slack에서 Tableau를 사용하도록 설정하려면 Slack 작업 영역 관리자와 Tableau Cloud의 Tableau 사이트 관리자 또는 Tableau Server의 Tableau Server 관리자가 필요합니다.

## Slack 작업 영역에 Tableau Cloud 사이트 연결

Tableau Cloud 사이트 관리자는 하나 이상의 Tableau Cloud 사이트를 단일 Slack 작업 영역에 연결할 수 있습니다. 그러나 Tableau 사이트를 둘 이상의 Slack 작업 영역에 연결할 수는 없습니다. 연결은 다음과 같은 작업으로 구성됩니다.

- **Tableau 사이트 관리자**: Tableau의 사이트 설정을 통해 Slack 작업 영역에 대한 사용 권한을 요청합니다.
- **Slack 작업 영역 관리자**: Slack 작업 영역 액세스 권한에 대한 Tableau 관리자의 요청을 승인하여 Slack용 Tableau 앱을 Slack 작업 영역에 추가합니다.
- **Tableau 사이트 관리자**: Tableau 사이트를 Slack에 연결합니다.

### 1단계: Slack 작업 영역에 대한 사용 권한 요청

**Tableau 사이트 관리자**

1. Slack에 연결하려는 사이트에 로그인합니다. 사이트의 **설정** 페이지에서 **통합** 탭을 선택합니다.  
    ![Tableau 사이트 설정의 통합 탭](/tableau/current/ko-kr/online/ko-kr/Img/slack_settings.png)
2. **Slack 연결**에서 **Slack에 연결**을 선택합니다.  
    표시되는 메시지에 따라 Slack 작업 영역에 로그인합니다.
3. Slack용 Tableau 앱 설치를 요청합니다. 이 요청은 Slack 작업 영역 관리자에게 전달됩니다. 필요한 경우 작업 영역 관리자에 대한 메시지를 추가할 수 있습니다.
4. **제출**을 선택합니다.
    
    Slack 관리자가 요청에 대한 알림을 수신합니다. 이 프로세스에 대한 자세한 내용은 Slack 설명서에서 [앱을 대규모로 안전하게 관리하는 5가지 단계](https://slack.com/intl/ko-kr/resources/slack-for-admins/app-management)를 참조하십시오.
    
    요청이 승인되면 Slackbot(Slack의 알림 센터)이 알려줍니다.

### 2단계: Slack 작업 영역에 Slack용 Tableau 앱 추가

**Slack 작업 영역 관리자**

앱 관리에서 Tableau 사이트 관리자의 요청을 승인하여 Slack용 Tableau 앱을 Slack 작업 영역에 추가합니다.

자세한 내용은 Slack 설명서에서 [앱을 대규모로 안전하게 관리하는 5가지 단계](https://slack.com/intl/ko-kr/resources/slack-for-admins/app-management)를 참조하십시오.

### 3단계: Tableau 사이트를 Slack에 연결

**Tableau 사이트 관리자**

Slack 작업 영역 관리자가 Tableau 응용 프로그램을 승인한 후 Tableau 관리자가 Tableau 사이트에 대한 앱 연결을 완료할 수 있습니다.

1. 사이트의 **설정** 페이지에서 **통합** 탭을 선택합니다.  
    ![Tableau 사이트 설정의 통합 탭](/tableau/current/ko-kr/online/ko-kr/Img/slack_settings.png)
2. **Slack 연결**에서 **Slack에 연결**을 선택합니다.
3. 표시되는 메시지에 따라 Slack 작업 영역에 로그인합니다.
4. **허용**을 선택하여 Tableau 사이트에 Slack 작업 영역에 대한 액세스 권한을 제공합니다.

이제 Tableau 사이트와 Slack 작업 영역이 연결되었습니다.

## Slack에서 Tableau 사이트 연결 끊기

사이트 관리자는 사이트 설정의 **통합** 탭에서 **Slack과의 연결 끊기**를 선택하여 Slack 작업 영역에서 Tableau 사이트 연결을 끊을 수 있습니다. 사용자는 당분간 알림을 계속해서 수신하게 됩니다. 2단계에서 추가한 OAuth 클라이언트 정보가 보존되므로 필요한 경우 새 작업 영역에 연결하는 데 사용할 수 있습니다.

Slack 사용자는 Slack용 Tableau 앱의 **홈** 탭에서 **Tableau와의 연결 끊기**를 선택하여 Slack에서 연결을 끊을 수 있습니다.

## Slack용 Tableau 앱 업데이트

Slack용 Tableau 앱의 새 버전이 제공되면 앱 성능을 유지하고 새로운 기능을 사용할 수 있도록 응용 프로그램을 업데이트하라는 권장 메시지가 표시됩니다.

Slack용 Tableau 앱을 업데이트하려면:

1. 사이트의 **설정** 페이지에서 **통합** 탭을 선택합니다.  
    ![Tableau 사이트 설정의 통합 탭](/tableau/current/ko-kr/online/ko-kr/Img/slack_settings.png)
2. **Slack 연결**에서 **Slack에 연결**을 선택합니다.
3. **업데이트**를 선택합니다.

**참고:** 모든 Tableau 관리자에 의해 적용된 앱 업데이트는 동일한 작업 영역에 연결된 모든 Tableau 사이트에 영향을 미칩니다.

## Slack용 Tableau 앱 문제 해결

모범 사례는 [Slack 작업 영역에 대한 앱 승인을 관리하는](https://slack.com/help/articles/222386767-Manage-app-approval-for-your-workspace) 것입니다. 그러나 Slack 작업 영역에서 관리자가 아닌 사용자가 앱을 제거하도록 허용하는 경우 사용자가 사이트의 Slack용 Tableau 앱을 제거할 수 있습니다. 이 시나리오에서는 다른 사용자에게 Slack용 Tableau 앱이 표시되지만 해당 기능은 예상대로 작동하지 않습니다. 이 문제를 해결하려면 Slack 관리자에게 Slack용 Tableau 앱을 제거했다가 다시 설치하도록 하십시오. 그런 다음 관리자가 단계에 따라 Slack을 Tableau 사이트에 연결하도록 하십시오.

Tableau 링크의 미리 보기가 Slack에서 펼쳐지지 않으면 [사용 권한 범위(영문)](https://api.slack.com/scopes)를 참조하여 **files:read** 토큰이 Slack용 Tableau 앱의 **Bot**을 허용하는지 확인합니다.