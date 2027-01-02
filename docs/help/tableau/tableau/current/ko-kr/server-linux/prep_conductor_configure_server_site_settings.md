---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e37fe522abb6aae2c07e64d3ddb97fdc121282e3fb6dc538ff21f465ba4c05d6
title: "2단계: Tableau Server에 대한 흐름 설정 구성"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_configure_server_site_settings.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_configure_server_site_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed46c45b1fdd378140410d08c09aa3c1f1d134eb0f06e4b3fd201076e7fc03b2
description: Configure flow publishing, scheduling, and notification settings on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 2단계: Tableau Server에 대한 흐름 설정 구성

이 항목에서는 Tableau Server에 대해 구성할 수 있는 다양한 흐름 설정에 대해 설명합니다. 흐름에 대해 웹 작성을 사용하도록 설정하는 데 필요한 다양한 설정에 대한 자세한 내용은 [웹에서 흐름 만들기 및 상호 작용](https://help.tableau.com/current/server-linux/ko-kr/web_author_flows.htm)을 참조하십시오.

## 게시, 예약 및 자격 증명 설정

데이터 관리 제품 키를 사용하여 Tableau Prep Conductor를 활성화하면 전체 Tableau Server 설치에서 Tableau Prep Conductor를 사용할 수 있게 됩니다. 사이트 설정을 추가로 수정하고 사용자 지정할 수 있습니다.

모든 사이트 또는 개별 사이트에 대한 흐름 관련 설정을 구성하려면 다음 지침을 사용합니다.

Tableau Server 관리 페이지에 로그인하려면 다음 지침을 사용합니다.

- Windows: [Tableau Server 관리 페이지](https://help.tableau.com/current/server/ko-kr/sign_in_server_admin.htm)
- Linux: Tableau Server 관리 페이지

**사이트에 대한 흐름 게시 및 예약 허용 여부 구성:**

1. **Enable users to publish and schedule flows(사용자의 흐름 게시 및 예약 허용):** 이 설정은 Tableau Prep Conductor를 사용하도록 설정할 때 기본적으로 설정됩니다. 사이트가 여러 개인 경우 개별 사이트에 대해 선택적으로 Tableau Prep for Server 사용을 해제할 수 있습니다. 흐름을 허용하는 사이트에 대해 이 설정을 사용하지 않도록 설정하는 경우 [Tableau Prep Conductor를 사용하지 않도록 설정할 때의 결과](#Implicat)에서 자세한 내용을 참조하십시오.
    
    **설정** 아래의 **일반** 페이지에서 **Tableau Prep Conductor** 섹션으로 스크롤한 다음 **사용자가 흐름을 예약하고 모니터링할 수 있도록 허용** 확인란을 선택 취소합니다.
2. **사용자가 연결된 작업을 사용하여 흐름 실행을 함께 연결할 수 있도록 허용(버전 2021.3 이상):** 사용자가 흐름 작업을 순서대로 실행하도록 예약할 수 있습니다. 버전 2022.1부터 이 옵션은 기본적으로 사용됩니다. 이전 버전에서는 관리자가 이 기능을 먼저 사용하도록 설정해야 했습니다.
    
    사이트가 여러 개인 경우 개별 사이트에 대해 연결된 작업을 선택적으로 해제할 수 있지만 먼저 서버 설정 수준에서 이 옵션을 사용하도록 설정해야 합니다.
    
    연결된 작업이 예약된 후 이 설정이 해제되면 실행 중인 모든 작업이 완료되고 예약되어 있는 연결된 작업이 숨겨지며 예약된 작업 탭에 더 이상 표시되지 않습니다.
3. **자격 증명 내장**
    
    **\-게시자가 데이터 원본, 흐름 또는 통합 문서에 자격 증명을 내장하도록 허용**: 이 설정은 게시자가 게시된 흐름에 암호를 연결하는 것을 허용하여 웹 사용자를 자동으로 인증할 수 있도록 합니다.
    
    **\-게시자가 흐름 실행 및 데이터 추출 새로 고침 일정을 예약하도록 허용**: 이 옵션은 위의 설정을 사용하는 경우에만 사용할 수 있습니다. 이 설정을 사용하도록 설정하면 게시자가 게시 대화 상자에서 예약 옵션을 볼 수 있습니다.

### Tableau Prep Conductor를 사용하지 않도록 설정할 때의 결과

Tableau Prep Conductor를 한동안 사용하다가 사용하지 않도록 설정하면 흐름, 예약, 작업 및 흐름과 관련된 기타 항목을 볼 수 없게 됩니다. 다음 표에는 Tableau Prep for Server의 사용을 완전히 해제하거나 특정 사이트에 대해서만 해제하는 경우 볼 수 있는 항목과 볼 수 없는 항목에 대한 자세한 정보가 나와 있습니다.

<table class="simple-table" style="width: 100%;"><colgroup><col><col><col><col style="width: 139px;"></colgroup><tbody><tr><td>&nbsp;</td><td><b>서버 수준에서 Prep 사용 안 함</b></td><td><b>서버 수준에서 Prep을 사용하고 사이트에서는 사용 안 함</b></td><td><b>서버 및 사이트에 대해 Prep 사용</b></td></tr><tr><td><b>흐름 표시</b></td><td>예</td><td>예</td><td>예</td></tr><tr><td><b>서버 뷰에서 작업/예약 표시</b></td><td>아니요</td><td>예</td><td>예</td></tr><tr><td><b>사이트 뷰에서 작업/예약 표시</b></td><td>아니요</td><td>아니요</td><td>예</td></tr><tr><td><b>사이트 설정 표시(서버 관리자만 해당)</b></td><td>예(사용 안 함)</td><td>예</td><td>예</td></tr><tr><td><b>TSM 상태 표시</b></td><td>예(Tableau Prep Conductor는 표시되지 않음)</td><td>예</td><td>예</td></tr><tr><td><b>TSM 설정 표시</b></td><td>예(사용 안 함)</td><td>예</td><td>예</td></tr></tbody></table>

> [!IMPORTANT]
> 
> **중요**: 예약된 작업은 해당 사이트에 대해 Tableau Prep Conductor를 사용하지 않도록 설정한 경우에도 계속해서 실행되지만 결국 실패합니다.

## 흐름 실패에 대한 알림 구성

흐름 소유자에게 흐름 실행 실패에 대한 이메일 알림을 보내도록 Tableau Server를 구성할 수 있습니다. 예약된 작업, 연결된 작업을 통해 흐름을 실행하는 경우 또는 **지금 실행** 메뉴 옵션을 사용하여 수동으로 실행하는 경우 실패가 발생하면 이 알림이 전송됩니다. 먼저 서버 전체 설정을 사용하도록 설정한 다음 사이트 수준에서 구성해야 합니다.

### 서버 전체 이메일 알림을 사용하려면

아래에 설명된 것과 같이 TSM(Tableau 서비스 관리자) 웹 인터페이스 또는 TSM CLI를 사용할 수 있습니다.

TSM 웹 인터페이스 사용

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-컴퓨터-이름>:8850.
2. 구성 탭에서 알림을 클릭한 다음 이메일 서버를 클릭합니다.
3. 이메일 서버 정보를 입력합니다.
4. **이벤트** 탭을 클릭합니다.
5. **콘텐츠 업데이트**에서 **Send emails when flow runs, encryption jobs, or scheduled refreshes fail(흐름 실행, 암호화 작업 또는 예약된 새로 고침이 실패하는 경우 이메일 보내기)**가 기본적으로 설정되지 않은 경우 이를 선택합니다.
6. 구성 정보를 입력한 후 보류 중인 변경 내용 저장을 클릭합니다.
7. 변경 내용 적용 후 다시 시작을 클릭합니다.

TSM CLI 사용

tsm configuration set 명령을 사용하여 알림 값을 개별적으로 설정할 수 있습니다.

Windows: [tsm configuration](https://help.tableau.com/current/server/ko-kr/cli_configuration_tsm.htm#tsm-configuration-set)

Linux: [tsm configuration](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration_tsm.htm#tsm-configuration-set)

#### 알림 값 설정

tsm configuration set 명령을 다음 구문으로 사용합니다.

흐름 실패 알림을 사용하도록 설정하려면 다음 명령을 실행합니다.

`tsm configuration set -k backgrounder.notifications_enabled -v true`

**참고:** 이 명령을 실행하면 추출 새로 고침 실패와 흐름 실패에 대해 이메일 알림이 사용됩니다.

값 설정을 완료한 후 다음 명령을 실행해야 합니다.

`tsm pending-changes apply`

pending-changes apply 명령은 Tableau Server가 실행 중인 경우 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 메시지가 표시되지만 이 경우 다시 시작은 없습니다. --ignore-prompt 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다.

### 사이트에 대한 알림을 구성하려면:

**설정**의 **일반** 페이지에서 알림 관리 설정으로 스크롤하고 사이트 사용자에게 보내려는 알림 유형을 선택합니다.

이메일, Tableau 사이트 또는 Slack 작업 영역(관리자가 사이트를 Slack에 연결한 경우)을 통해 알림을 받을 수 있습니다. 자세한 내용은 [사이트 설정 참조](https://help.tableau.com/current/server/ko-kr/sites_add.htm)를 참조하십시오.

![사이트 구성 알림 센터](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_notification_center22_1.png)

**참고:** 2020.4 이하에서 2021.1 이상으로 업그레이드하는 경우 알림 설정을 다시 만드십시오. 이전 알림 설정은 알림 관리 설정으로 자동 이동되지 않습니다.

## 다음 단계

[3단계: 흐름 작업에 대한 일정 만들기](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_create_schedule_definitions.htm)

### 이 작업을 수행할 수 있는 사용자

Tableau Server 관리자는 서버 및 사이트 수준 설정을 구성할 수 있습니다. Tableau 사이트 관리자는 사이트 수준 설정을 구성할 수 있습니다.