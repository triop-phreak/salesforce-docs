---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5589ea3d93ac29c26c8b25c6f07329571ae4d7240eee727b3dcfbf87af34a1e2
title: Microsoft 共有メールボックス用の SMTP OAuth の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0afe7183fb8126bc8b4b149e0dcfa92a7d57a99013dd3d9a1450d2bf1db7f59
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[メイン コンテンツに進む](#main-content)

# Microsoft 共有メールボックス用の SMTP OAuth の構成

Tableau Server バージョン 2025.1.11 以降では、OAuth を使用した SMTP により、システム障害についてサーバー管理者にメールを送信したり、サブスクリプション登録されたビューやデータに基づくアラートについてサーバー ユーザーにメールを送信したりできます。OAuth を使用した SMTP を構成した後は、ステップを完了して通知を構成しますが ([サーバー イベント通知の構成](https://help.tableau.com/current/server-linux/ja-jp/email.htm))、その後サーバーを起動または再起動するとメール通知が起動し、通知が正しく設定されていることを確認できます。

OAuth を使用した SMTP の構成では、Tableau Server のサービスを再起動する必要があります。

## OAuth を使用した SMTP

この例では、Microsoft 365 の共有メールボックスに代わって、OAuth (クライアント認証資格情報) を使用して構成された SMTP 経由でメールを送信するように Tableau Server を構成する方法を説明します。

免責事項: このドキュメントは、必要な外部構成ステップの概要を簡単に説明していますが、Tableau Server での構成に焦点を当てています。外部の共有メールボックスは、ユーザーが責任を持って正しく構成する必要があります。詳細な手順については、[Microsoft のドキュメント](https://learn.microsoft.com/ja-jp/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "OAuth を使用した IMAP、POP、SMTP アプリケーションの認証")を参照してください。

### OAuth を使用して SMTP を構成するための Microsoft での外部ステップ

実行する必要がある外部構成ステップには、次の一部またはすべてを含める場合があります。

1. Microsoft Entra にアプリを登録します。ステップには、アプリ登録の作成、API パーミッションの追加、クライアント シークレットの作成が含まれます。
2. 必要な PowerShell モジュールをインストールして接続しています。
3. Entra アプリのサービス プリンシパルを取得します。
4. Exchange Online サービス プリンシパルを作成します。
5. 共有メール ボックスを作成します (存在しない場合)。
6. アプリへのパーミッションの割り当て: \[フル アクセス\] (オプション) および \[差出人として送信\] (必須)。
7. SMTP 認証を有効にします。

### Microsoft Office 365 で SMTP OAuth を使用するための Tableau Server の構成

1. Tableau Server で OAuth を有効にします。
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. SMTP を構成します。
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. クライアント認証資格情報を構成します。
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. `tsm pending-changes apply` コマンドを実行して変更を適用します。[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply) を参照してください。
5. `tsm email test-smtp-connection` を実行し、接続構成を表示して検証します。[tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/ja-jp/cli_email.htm#tsm) を参照してください。