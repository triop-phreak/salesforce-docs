---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb097b2301f427809dd6cdb05da7de170e7b8307bf679119c7caaaec248cf205
title: アウトバウンドメッセージのルーティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/outbound-message-routing.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-routing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 943553a66f79e2e46829db17b10af2293fa385056f1ca87a766b849dda83d449
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# アウトバウンドメッセージのルーティング

Anypoint Partner Manager のアウトバウンドメッセージルーティングフレームワークでは、受信エンドポイントをいろいろな方法で実装できます。次のような方法が可能です。

- 事前出荷通知や請求書など、バックエンドからの異なる種別のアプリケーションメッセージを単一エンドポイントで受信する。
- バックエンドからのメッセージ種別ごとに専用のエンドポイントを使用する。
- バックエンドシステムからアプリケーションメッセージを受信する受信エンドポイントをバランスよく混在させて実装してください。

エンドポイントでメッセージを受信すると、Partner Manager はメッセージ種別、パートナーリファレンス ID、ホストリファレンス ID の設定に基づいて、ペイロードを適切なメッセージフローにルーティングします。

1. 次の条件を使用してメッセージ種別を識別します。
    
    - HTTP または HTTPS エンドポイントの相対パス
    - SFTP エンドポイントのファイル名。次の規則に従います。
        
        `<message-type>_<endpoint-information>.<file-type>`​。
        
        たとえば、メッセージ種別 ID が ar-invoice であれば、ファイル名は ​`ar-invoice_20210217_1055_000.json`​ になります。
2. メッセージ種別の定義中に指定されたスキーマに対してペイロードを検証します。
3. 指定された DataWeave マップを使用してパートナーリファレンス ID、ホストリファレンス ID (省略可能)、ビジネスキーを取得します。
    
    パートナーリファレンス ID とホストリファレンス ID は、トランザクションを処理するメッセージフローを指定します。

![アウトバウンドメッセージのルーティング方法を示しているフローチャート](/mulesoft/current/ja-jp/partner-manager/latest/_images/pm-outbound-message-routing.png)

## [](#関連情報)関連情報

- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [メッセージフロー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/manage-message-flows)
- [トランスミッションアクティビティの追跡](https://docs.mulesoft.com/jp/partner-manager/latest/activity-tracking)