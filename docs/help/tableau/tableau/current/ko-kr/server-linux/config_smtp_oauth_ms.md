---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3c2ba857ebfedf04f865d6f85010a25ae46bfab33ae651e2bc01d3c8a16bb65
title: 공유 Microsoft 사서함에 대한 SMTP OAuth 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1207cbc8dbc45c8fa49eeefdfb9089d7297ecff36d818d7806c538abec806482
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 공유 Microsoft 사서함에 대한 SMTP OAuth 구성

Tableau Server 버전 2025.1.11부터 OAuth와 함께 SMTP를 사용하여 서버 관리자에게 시스템 장애에 대한 이메일을 보내고, 서버 사용자에게 구독한 뷰 및 데이터 기반 알림에 대한 이메일을 보낼 수 있습니다.OAuth 기반 SMTP를 구성한 후 알림을 구성하는 단계([서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm))를 완료한 다음 서버를 시작하거나 다시 시작하면 이메일 알림이 트리거되어 알림을 올바르게 설정했는지 확인할 수 있습니다.

OAuth 기반 SMTP를 구성하려면 Tableau Server 서비스를 다시 시작해야 합니다.

## OAuth 기반 SMTP

이 예에서는 Microsoft 365 공유 사서함을 대신하여 OAuth(클라이언트 자격 증명)로 구성된 SMTP를 사용해 이메일을 보내도록 Tableau Server를 구성하는 방법에 대해 설명합니다.

고지 사항: 이 설명서에는 필요한 외부 구성 단계에 대한 간략한 개요가 포함되어 있지만 Tableau Server의 구성에 초점이 맞춰져 있습니다.외부 공유 사서함을 올바르게 구성하는 것은 사용자의 책임입니다.자세한 지침은 [Microsoft 설명서](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "OAuth를 사용하여 IMAP, POP, SMTP 응용 프로그램 인증")에서 확인할 수 있습니다.

### Microsoft에서 OAuth 기반 SMTP를 구성하기 위한 외부 단계

수행해야 하는 외부 구성 단계에는 다음 항목의 일부 또는 전부가 포함될 수 있습니다.

1. Microsoft Entra에 앱을 등록합니다.앱 등록 만들기, API 사용 권한 추가, 클라이언트 암호 만들기 등의 단계가 포함됩니다.
2. 필요한 PowerShell 모듈을 설치하고 연결합니다.
3. Entra 앱 서비스 사용자를 가져옵니다.
4. Exchange Online 서비스 사용자를 만듭니다.
5. 공유 사서함을 만듭니다(존재하지 않는 경우).
6. 전체 액세스(선택 사항), 다른 사람 이름으로 보내기(필수) 등의 사용 권한을 앱에 할당합니다.
7. SMTP 인증을 사용하도록 설정합니다.

### Microsoft Office 365에서 SMTP OAuth를 사용하도록 Tableau Server 구성

1. Tableau Server에서 OAuth를 사용하도록 설정합니다.
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. SMTP를 구성합니다.
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. 클라이언트 자격 증명을 구성합니다.
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. `tsm pending-changes apply` 명령을 실행하여 변경 내용을 적용합니다.자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.
5. `tsm email test-smtp-connection`을 실행하여 연결 구성을 보고 확인합니다.자세한 내용은 [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/ko-kr/cli_email.htm#tsm)를 참조하십시오.