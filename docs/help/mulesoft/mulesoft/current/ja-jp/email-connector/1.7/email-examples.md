---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb16d7055c316532a0976117117f65ed724a8120bae4a6ea66f9594fbd2df2f6
title: Email Connector の例 1.6
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/email-connector/1.7/email-examples.md
canonical_url: https://docs.mulesoft.com/jp/email-connector/1.7/email-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: acaf67f56c0582ed8250e00569a14b52a3ba48f17f15f1e32baf112e44113656
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.7"
latest: true
---
# Email Connector の例 1.6

メール用 Anypoint Connector (Email Connector) を最大限活用するには、次の例を参照してコネクタを設定してください。

- [メールと添付ファイルの送信](https://docs.mulesoft.com/jp/email-connector/1.7/email-send)
    
    SMTP または SMTPS サーバー経由でメールと添付ファイルを送信するように ​**Send**​ 操作を設定します。
- [メールのリスト](https://docs.mulesoft.com/jp/email-connector/1.7/email-list)
    
    メールのリストを作成するように Email Connector と IMAP または POP3 プロトコルを設定します。
- [Gmail への接続](https://docs.mulesoft.com/jp/email-connector/1.7/email-gmail)
    
    Gmail アカウントに接続するように Email Connector と IMAP、POP3、および SMTP プロトコルを設定します。
- [新規メール受信時のフローのトリガー](https://docs.mulesoft.com/jp/email-connector/1.7/email-trigger)
    
    IMAP または POP3 メールボックスのすべてのメールを取得して、見つかった未読メールごとに新しいメッセージを生成するように ​**On New Email - IMAP**​ または ​**On New Email - POP3**​ ソースを設定します。また、これらのソースで ​**\[Delete After Retrieve (取得後に削除)\]**​、​**\[Enable Watermark (ウォーターマークの有効化)\]**​、​**\[IMAP Matcher (IMAP マッチャー)\]**​ または ​**\[POP3 Matcher (POP3 マッチャー)\]**​、​**\[Attachment Naming Strategy (添付ファイル命名戦略)\]**​、および ​**\[Enable Remote Search (リモート検索の有効化)\]**​ パラメーターを設定します。
- [添付テキストファイルを本文メッセージとして解析するための設定](https://docs.mulesoft.com/jp/email-connector/1.7/email-attachment)
    
    システムプロパティの ​`parsing.text.attachment.as.body`​ を設定することで、メッセージに添付ファイルしか存在しない場合に添付テキストファイルを解析する方法を変更できます。
- [IMAP/S 接続プロバイダーのフォルダー間でのメッセージの移動](https://docs.mulesoft.com/jp/email-connector/1.7/email-move-folder)
    
    IMAP および IMAPS 接続プロバイダーのフォルダー間でメッセージを移動するように ​**Move to folder**​ 操作を設定します。
- [Email Connector を使用したメッセージの計数](https://docs.mulesoft.com/jp/email-connector/1.7/email-connector-count-messages)
    
    指定したメールボックスフォルダー内のメッセージの総量を取得する ​**Count messages - IMAP**​ および ​**Count messages - POP3**​ 操作を設定します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)