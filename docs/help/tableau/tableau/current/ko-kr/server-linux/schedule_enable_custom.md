---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3827dc6fda5bff6286cc62a1edc7cf06216f92ad37ce3b90ab4d1f8a52c7a4eb
title: 사용자 지정 구독 일정 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef3f6fac2da88aab3837787f2712f4572227b7e8342daaec1adafe17b21b1c9a
description: Enable custom subscription schedules per site on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 구독 일정 사용

사용자 지정 구독 일정을 사용하면 서버 관리자가 정의한 고정된 일정을 사용하는 대신 사용자가 정의한 일정에 따라 이메일 메시지를 받을 수 있습니다. 사용자 지정 구독 일정은 2017년 3월부터 Tableau Cloud 사용자에게 제공되었으며 Tableau Server 버전 2018.2에서는 각 사이트에서 이러한 일정을 사용하도록 설정할 수 있습니다. 사용자 지정 구독 일정을 사용하도록 설정하면 이 변경을 수행하는 모든 사이트의 설정이 영구적으로 변경됩니다. 사용자 지정 일정을 사용하도록 설정하지 않은 모든 사이트에는 서버 관리자가 정의한 고정된 일정이 유지됩니다.

## 사용자 지정 일정 사용

하나 이상의 사이트에서 사용자 지정 일정을 사용하도록 설정하려면 먼저 Tableau Server에서 사용자 지정 일정을 사용하도록 설정한 다음 해당 서버에 있는 하나 이상의 사이트에서 사용자 지정 일정을 사용하도록 설정해야 합니다. Tableau Server에서 구독 사용에 대한 자세한 내용은 [구독을 위한 사이트 설정](https://help.tableau.com/current/server-linux/ko-kr/subscribe.htm)을 참조하십시오.

**1단계: Tableau Server에서 사용자 지정 일정을 사용하도록 설정**

명령 프롬프트에서 Tableau 관리자 권한을 사용하여 다음 명령을 실행합니다.

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

이 작업을 수행하면 Tableau Server가 다시 시작됩니다.

**2단계: 사이트에서 사용자 지정 일정을 사용하도록 설정**

1. 웹 브라우저를 사용하여 서버 관리자로 Tableau Server에 로그인합니다.
    
    ```
    https://<hostname>/#/login
    ```
2. 사이트의 **사이트 설정** 페이지로 이동한 다음 사용자 지정 일정을 사용하도록 설정합니다.
    
    1. **모든 사이트**를 클릭하고 드롭다운 목록에서 사이트 하나를 선택합니다.
    2. **설정**을 클릭합니다.
    3. **일반** 탭의 **구독** 아래에서 **관리자가 만든 고정된 일정에서 사용자가 만든 사용자 지정 일정으로 영구적으로 변환** 확인란을 선택합니다. **이 작업은 실행 취소할 수 없습니다**.
    4. **저장**을 클릭합니다.

사용자 지정 일정이 사이트에서 사용되면 구독의 모든 고정된 일정이 해당하는 사용자 지정 일정으로 변환됩니다.