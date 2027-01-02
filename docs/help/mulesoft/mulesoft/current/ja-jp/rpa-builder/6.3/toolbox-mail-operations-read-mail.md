---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6427388b3977de97938269492332768b4686587b0eae62c6bf55bdd044995b2
title: Read Mail
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-mail-operations-read-mail.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-mail-operations-read-mail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3a7a9d5639ae3ff6ad683666d5969db04b93832610d3b2598633f3afb570ca6
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Read Mail

_Read Mail_​ アクションステップでは、メールボックスからメールを読み取ることができます。検索を簡素化する絞り込み機能を使用して結果を容易に制限できます。

_Read Mail_​ アクションステップは Excel Controlled Loop と同様に機能し、他のアクションステップをバンドルして、見つかったメールをさらに処理することができます。

Read Mail アクションステップを使用すると、メールのコンテンツ全体を個々のアウトバウンド変数として使用できます。

Read Mail アクションステップは Mail Session 内でのみ使用できます。メールサーバーへの接続に必要な情報は Mail Session で入力します。

次の絞り込み機能を使用できます。

- Body (本文)
- Mail info (メール情報)
- Read/ Unread (既読/未読)
- Recipient (To:) (受信者 (To:))
- Recipient (Cc:) (受信者 (Cc:))
- 送信者
- Subject (件名)
- Text Search (テキスト検索)

## [](#プロパティ)プロパティ

**Read Mail 設定**

**Attachment folder path (添付ファイルフォルダーパス)**​ メールの添付ファイルが保存されるフォルダーへのパス。

**Body (本文)**​ メールの本分に含めるテキスト。

**Create attachment folder (添付ファイルフォルダーを作成)**​ ここでチェックマークを設定すると、フォルダーがまだ存在しない場合に作成されます。このフォルダーには、メールの添付ファイルが保存されます。

**Folder name (フォルダー名)**​ Read Mail アクションステップの ​_\[Inbox Folder Name (受信箱フォルダー名)\]_​ で指定されたフォルダーの名前。

Mail Session で指定したメールボックスにフォルダーが実際に存在することを確認する必要があります。

Mail Session で IMAP プロトコルを選択しており、受信ボックスのサブフォルダーを呼び出す必要がある場合は、常に \[Folder Name (フォルダー名)\] で完全パス (Inbox/MuleSoft/Alerts など) を指定する必要があります。

MuleSoft フォルダーが ​_Inbox_​ と同じレベルにある場合、パス名として MuleSoft/Alerts を使用できます。

Outlook のドイツ語バージョンを使用しているか英語バージョンを使用しているかにかかわらず、IMAP では、パスは常に Inbox で開始する必要があり、「Posteingang」で開始することは​**できません**​。

ただし、POP3 では、受信ボックスのフォルダー構造はサポートされないため、ここでフォルダーは指定できません。

**Mail info (メール情報)**​ 異なる Read Mail アクションステップから取得され、ここでインバウンド変数として組み込むことができる特定のメールの ID。

**Maximum emails to read (読み取るメールの最大数)**​ 読み取るメールの最大数が表示されます。最大 99 個のメールを読み取ることができます。

**Read (既読)**​ すでに読み取られたメールのみが表示されます。

**Recipient (Cc:) (受信者 (Cc:))**​ Cc 内の受信者アドレスが検索されます。

**Recipient (To:) (受信者 (To:))**​ 受信者アドレスが検索されます。

**Save attachments (添付ファイルを保存)**​ このチェックボックスがオンの場合、見つかったメールの添付ファイルが、指定されたフォルダーに保存されます。メールごとに個別のフォルダーが生成されます。このサブフォルダーへのパスはアウトバウンド変数として使用できます。

**Sender (送信者)**​ 入力されたテキストが送信者アドレスに含まれます。

**Sort mode (並び替えモード)**​ (デフォルト: Newest first (新しい順)) 見つかったメールを並び替える順序を指定します。\[Newest first (新しい順)\] と \[Oldest first (古い順)\] のいずれかを選択できます。

**Subject (件名)**​ このテキストはメールの件名でのみ検索されます。

**Text search (テキスト検索)**​ このテキストがメール全体で検索されます。

**Unread (未読)**​ 未読のメールのみが表示されます。

## [](#インバウンド変数)インバウンド変数

**Folder name (フォルダー名)**​ Read Mail アクションステップの ​_\[Inbox Folder Name (受信箱フォルダー名)\]_​ で指定されたフォルダーの名前。

**Body (本文)**​ メールの本分に含めるテキスト。

**Mail info (メール情報)**​ 異なる Read Mail アクションステップから取得され、ここでインバウンド変数として組み込むことができる特定のメールの ID。

**Recipient (To:) (受信者 (To:))**​ 受信者アドレスが検索されます。

**Recipient (Cc:) (受信者 (Cc:))**​ Cc 内の受信者アドレスが検索されます。

**Sender (送信者)**​ 入力されたテキストが送信者アドレスに含まれます。

**Subject (件名)**​ このテキストはメールの件名でのみ検索されます。

**Text search (テキスト検索)**​ このテキストがメール全体で検索されます。

**Maximum emails to read (読み取るメールの最大数)**​ 読み取るメールの最大数が表示されます。最大 99 個のメールを読み取ることができます。

**Attachment folder path (添付ファイルフォルダーパス)**​ メールの添付ファイルが保存されるフォルダーへのパス。

## [](#アウトバウンド変数)アウトバウンド変数

**IsSucceeded**​ メールの絞り込みが成功したかどうかを示します。

**Sender (送信者)**​ 現在の反復メールの送信者を指定します。

**Recipients (受信者)**​ 現在の反復メールの受信者を指定します。

**Cc**​ 現在の反復メールのカーボンコピー受信者を指定します。

**Subject (件名)**​ 現在の反復メールの件名を指定します。

**BodyText**​ 現在の反復メールの HTML テキストの本文を指定します。 これを使用できない場合は、メールのテキストのみを指定します。

**AttachmentsLocalFolder**​ 現在の反復メールの添付ファイルの現在のサブフォルダーを指定します。

**Date (日付)**​ 現在の反復メールの受信日を指定します。

**MailCount**​ 見つかったメールの合計数を示します。

## [](#ウィザード)ウィザード

[プロパティ](#プロパティ)​を参照してください。