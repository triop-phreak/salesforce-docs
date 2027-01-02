---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa50d55f7e6cecda210559e51388cef2042c69fdcce0f38a8458a91c82e76768
title: HTTP Connector の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/http-connector/1.6/http-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/http-connector/1.6/http-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a8c31c27b2df7f41c120745de5573beb5e96a09f075645feaceeb3de72b9238
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.6"
latest: false
---
# HTTP Connector の例

HTTP 用 Anypoint Connector (HTTP Connector) を最大限活用するには、次の Anypoint Studio でのコネクタの設定例を参照してください。

## [](#http-connector-studio-の例)HTTP Connector (Studio) の例

次の例は、Anypoint Studio でコネクタを設定する方法を示しています。

- [ブラウザーからのアプリケーションの開始](https://docs.mulesoft.com/jp/http-connector/1.6/http-start-app-brows-task)
    
    ブラウザーからアプリケーションを開始するように HTTP ​**Listener**​ 操作を設定します。
- [REST サービスのコンシューム](https://docs.mulesoft.com/jp/http-connector/1.6/http-consume-web-svc-task)
    
    REST サービスをコンシュームするように HTTP ​**Listener**​ 操作と HTTP ​**Request**​ 操作の両方を設定します。
- [静的リソースの読み込み](https://docs.mulesoft.com/jp/http-connector/1.6/http-load-static-res-task)
    
    静的リソースを読み込むように HTTP ​**Listener**​ 操作と HTTP ​**Load static resource**​ 操作の両方を設定します。
- [異なるパスへの HTTP 要求の転送](https://docs.mulesoft.com/jp/http-connector/1.6/http-conn-route-diff-paths-task)
    
    HTTP 要求を別のパスにルーティングするように HTTP ​**Listener**​ 操作と ​**Logger**​ コンポーネントを設定します。
- [HTTP メソッドに基づく要求の転送](https://docs.mulesoft.com/jp/http-connector/1.6/http-route-methods-based-task)
    
    HTTP メソッドに基づいて要求をルーティングするように HTTP ​**Listener**​ ソースを設定します。
- [フォームの投稿](https://docs.mulesoft.com/jp/http-connector/1.6/http-post-form-task)
    
    HTTP 要求を送信してフォームを投稿するように HTTP ​**Listener**​ ソース、​**Choice Router**​ コンポーネント、​**Set Payload**​ コンポーネントを設定します。
- [HTTP エラー状況と理由の設定](https://docs.mulesoft.com/jp/http-connector/1.6/http-error-status-reason-phrase-task)
    
    ユーザーログイン検証要求のエラー状況コードと理由を示す語句を設定するように HTTP ​**Listener**​ ソース、​**Validation Module**​ コンポーネント、​**Set Payload**​ コンポーネント、​**Error Handler**​ コンポーネントを設定します。