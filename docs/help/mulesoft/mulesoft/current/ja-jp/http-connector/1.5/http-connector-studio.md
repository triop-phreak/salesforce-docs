---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 978ae232855d102f81ad64e30b77ae9304f974ac91564619b95a1a17f16dec5d
title: HTTP Connector の概要 (Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/http-connector/1.5/http-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/http-connector/1.5/http-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc83df7e3640ef5a69ade72bd57d003a4ff7fd210fe03c48f9e2d3eb0589d360
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.5"
latest: false
---
# HTTP Connector の概要 (Studio)

HTTP Connector は、HTTP または HTTPS プロトコルを使用して次のいずれかの操作を実行します。

- リスナー
    
    HTTP 要求を受信すると Mule フローの実行を開始します。
- Request
    
    HTTP サービスをコンシュームします。
- 基本セキュリティ条件
    
    サービスへの要求を保護し、認証します。
- 静的リソースの読み込み
    
    スクリプトなどのリソースをファイルシステムからアプリケーションに取り込み、リスナーで返せるようにします。

Mule パレットから、\[HTTP Connector Listener (HTTP Connector リスナー)\] 操作を新しいフローにドラッグします。ホスト、ポート、パスを設定するまで、エラー状態が発生します。次のように、2 つの HTTP Connector インスタンスを使用する HTTP サービスのコンシュームをアプリケーションに簡単に設定できます。

- リスナー設定: パス = ​`/somepath`​ (例)
- Request 設定: パスまたは URL = コンシュームする HTTP サービスの URL

アプリケーションを実行し、ブラウザーに ​`/somepath`​ で終わる URL を入力します。リスナーが要求を検出し、フローが実行されます。

トランスポートレベルセキュリティ (TLS) を使用して HTTPS 要求の送受信を行うように、HTTP Connector を設定できます。

## [](#関連情報)関連情報

- [HTTP Connector XML リファレンス](https://docs.mulesoft.com/jp/http-connector/1.5/http-connector-xml-reference)
- [HTTP Connector リファレンス](https://docs.mulesoft.com/jp/http-connector/1.5/http-documentation)