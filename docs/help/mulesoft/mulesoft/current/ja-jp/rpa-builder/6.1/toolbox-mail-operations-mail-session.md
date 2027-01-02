---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 09196bc7f38789e9129dad3aa7086203268f5a478efb14f931f18845738240fa
title: Mail Session
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-mail-operations-mail-session.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-mail-operations-mail-session
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4968fe5378d40318dce48b70677382f590130039f614f3bba47524ecc8c5e02
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Mail Session

_Mail Session_​ アクションステップは、Excel Session と同様に、すべてのメール操作の包括的な要素です。

メール操作は、メールの読み取り (Read Mail)、メールの送信 (Send Mail)、およびメールの変更 (Set Mail) で構成されます。メールの変更では、たとえば、メールの状況を​_未読_​に設定したり、メールを別のフォルダーに移動したりします。

_Mail Session_​ アクションステップでは、メールサーバーへの接続を確立できます。

## [](#プロパティ)プロパティ

**受信メール操作の設定**

**Encryption used (使用された暗号化)**​ (暗号化) 使用された暗号化プロトコル (SSL/TLS または STARTTLS) が表示されます。

**Operation mode (操作モード)**​ メールセッションでアクティブ化された領域が表示されます。ウィザードでは 3 つの異なるモードを選択できます。

**Protocol used (使用されたプロトコル)**​ (メールプロトコル) 使用された通信プロトコル (IMAP、Exchange、または POP3) が表示されます。

**Server address (サーバーアドレス)**​ (String (文字列)) ウィザードで入力されたサーバーアドレスが表示されます。

**Server Port (サーバーポート)**​ (Integer (整数)、デフォルト: 143) 選択されたポートが表示されます。

**送信メール操作の設定**

**Send Mails (メールを送信)**​ (String (文字列)) このチェックボックスを選択した場合、SMTP メールセッションが確立されます。

**Send test mail to (テストメールの送信先)**​ (String (文字列)) テストメールの送信先のメールアドレス。

**SMTP Server address (SMTP サーバーアドレス)**​ (String (文字列)) 選択された SMTP メールサーバーの URL が表示されます。

**SMTP Server Port (SMTP サーバーポート)**​ (Integer (整数)) 選択されたポートが表示されます。

**Use Different Credentials (異なるログイン情報を使用)**\*​ (Boolean (ブール)) ここでチェックマークを設定すると、送信メールには、\[Incoming Mail - User account (受信メール - ユーザーアカウント)\] で指定されたログイン情報とは異なるログイン情報を設定できます。

## [](#インバウンド変数)インバウンド変数

**Incoming Mail (受信メール)**

**Server address (サーバーアドレス)**

**Server port (サーバーポート)**​ (Integer (整数)) 選択されたポートが表示されます。

**User account (ユーザーアカウント)**​ サーバーへのログインに必要なログインデータ。

**Outgoing Mail (送信メール)**

**SMTP Server address (SMTP サーバーアドレス)**​ (String (文字列)) 選択された SMTP メールサーバーの URL が表示されます。

**SMTP User account (SMTP ユーザーアカウント)**​ SMTP サーバーへのログインに必要なログインデータ。

**Use Different Credentials (異なるログイン情報を使用)**\*​ (Boolean (ブール)) ここでチェックマークを設定すると、送信メールには、\[Incoming Mail - User account (受信メール - ユーザーアカウント)\] で指定されたログイン情報とは異なるログイン情報を設定できます。

## [](#アウトバウンド変数)アウトバウンド変数

_Mail Session_​ アクションステップには、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

ウィザードは ​**\[Operation Mode (操作モード)\]**​、​**\[Incoming Mail (受信メール)\]**​、および ​**\[Outgoing Mail (送信メール)\]**​ のセクションに分割されます。

\[Operation mode (操作モード)\] では、Mail Session で正確に何を実行するかと、Mail Session でどの領域をアクティブ化するかを決定します。次のモードを使用できます。

- **Read and send mails (メールの読み取りおよび送信)**​ \[Incoming Mail (受信メール)\] 領域と \[Outgoing Mail (送信メール)\] 領域を設定できます。つまり、メールの読み取りと送信ができます。
- **Read mails from inbox (受信ボックスからメールを読み取り)**​ ここでは、\[Incoming Mail (受信メール)\] セクションのみを編集できます。つまり、メールの読み取りのみが可能です。
- **Send mails via SMTP (SMTP を介してメールを送信)**​ ここでは、\[Outgoing Mail (送信メール)\] セクションのみを編集できます。この場合、メールが送信されるのみです。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><em>[Send mails via SMTP (SMTP を介してメールを送信)]</em>​ モードを選択した場合、Mail Session で Read Mail アクションステップは使用できません。 これは、​<em>[Read mails from inbox (受信ボックスからメールを読み取り)]</em>​ モードを選択した場合も該当します。この場合、Send Mail アクションステップは使用できません。</td></tr></tbody></table>

\[Incoming Mail (受信メール)\] 領域では、メールサーバーからメールをインポートするために必要なすべての設定を行うことができます。ここには、​**\[Test Connection (接続をテスト)\] ボタン**​もあります。これを使用して、メールサーバーへの接続を確立できるかどうかをテストできます。

**\[Send mails (メールを送信)\]**​ チェックボックスをオンにした場合、\[Outgoing Mail (送信メール)\] 領域が開きます。メールを送信する場合、ここで SMTP メールサーバー設定を入力します。ログインデータが \[Incoming Mails (受信メール)\] とは異なる場合、​_\[Use different credentials (異なるログイン情報を使用)\] または \[Use no authentication (認証を使用しない)\]_​ オプションを選択します。その後、異なるログインデータを入力できます。​_\[Use no authentication (認証を使用しない)\]_​ では、ユーザー名のみが必要です。

**\[Send test mail (テストメールを送信)\]**​ ボタンを使用して、SMTP サーバーへの接続を確認し、テストメールを送信できます。メールアドレスは ​**\[Send test mail to (テストメールの送信先)\]**​ で入力します。

## [](#関連情報)関連情報

- [Read Mail](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-mail-operations-read-mail)
- [Send Mail](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-mail-operations-send-mail)
- [Set Mail](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-mail-operations-set-mail)