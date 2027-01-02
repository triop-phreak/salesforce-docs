---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a49e7dc14b153fa731c80aa5ac4184c6a1d1ae0bba93e82f73451766002422b6
title: Email Connector の例 1.4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/email-connector/1.4/email-examples.md
canonical_url: https://docs.mulesoft.com/jp/email-connector/1.4/email-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 51c5aa77e1cf0968e227da2d646d0300af1e5adc8ab26560cfab60a637a872e6
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.4"
latest: false
---
# Email Connector の例 1.4

メール用 Anypoint Connector (Email Connector) を最大限活用するには、次の例を参照してコネクタを設定してください。

- [メールと添付ファイルの送信](https://docs.mulesoft.com/jp/email-connector/1.4/email-send)
    
    SMTP または SMTPS サーバー経由でメールと添付ファイルを送信するように ​**Send**​ 操作を設定します。
- [メールのリスト](https://docs.mulesoft.com/jp/email-connector/1.4/email-list)
    
    メールのリストを作成するように Email Connector と IMAP または POP3 プロトコルを設定します。
- [Gmail への接続](https://docs.mulesoft.com/jp/email-connector/1.4/email-gmail)
    
    Gmail アカウントに接続するように Email Connector と IMAP、POP3、および SMTP プロトコルを設定します。
- [新規メール受信時のフローのトリガー](https://docs.mulesoft.com/jp/email-connector/1.4/email-trigger)
    
    IMAP または POP3 メールボックスのすべてのメールを取得して、見つかった未読メールごとに新しいメッセージを生成するように ​**On New Email - IMAP**​ または ​**On New Email - POP3**​ ソースを設定します。また、これらのソースで ​**\[Delete After Retrieve (取得後に削除)\]**​、​**\[Enable Watermark (ウォーターマークの有効化)\]**​、​**\[IMAP Matcher (IMAP マッチャー)\]**​ または ​**\[POP3 Matcher (POP3 マッチャー)\]**​、​**\[Attachment Naming Strategy (添付ファイル命名戦略)\]**​、および ​**\[Enable Remote Search (リモート検索の有効化)\]**​ パラメーターを設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)