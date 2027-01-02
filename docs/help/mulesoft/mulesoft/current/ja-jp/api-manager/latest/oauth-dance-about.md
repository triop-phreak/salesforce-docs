---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e2066640f769d721bfcbffe12b0ba999749599f7ade49e13ad7f1726f80563c
title: OAuth 2.0 ダンスと OAuth 2.0 アクセストークン適用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/oauth-dance-about.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/oauth-dance-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4a5fe50513155c90096d47e80d38bba9e396eca0f5389fc055a75a2047dc63fb
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# OAuth 2.0 ダンスと OAuth 2.0 アクセストークン適用

OAuth ダンスは、Mule OAuth 2.0 プロバイダー、API、およびクライアントアプリケーションによって実行される認証プロセスです。こ認証プロセスは、RFC 6749 に準拠しています。

## [](#oauth-ダンス認証フロー)OAuth ダンス認証フロー

次のスクリーンショットは、OAuth ダンス認証フローを示しています。

![oauth+policy1](/mulesoft/current/ja-jp/api-manager/latest/_images/mule-oauth-provider-dance.png)

1. トークン要求はプロバイダーに送信され、必要に応じてクライアントアプリケーションのログイン情報が指定されます。
    
    ログイン情報は、Anypoint Platform によって生成されるクライアント ID とクライアントシークレットに対応します。
2. Mule OAuth 2.0 プロバイダーがトークンを返します。
3. HTTP 要求が、OAuth 2.0 アクセストークン適用ポリシーの適用先の保護されたリソースに対して実行されます。
    
    保護されたリソースが自動検出によって API 定義にリンクされます。
4. OAuth 2.0 アクセストークン適用ポリシーがこの要求を傍受し、プロバイダーにトークンを検証するように伝えます。
5. トークンが正しく検証された場合:
    
    1. トークンは許可リスト登録され、有効期限が切れるまで保持されます。
        
        以降のこのトークンが含まれる要求は、OAuth プロバイダーに対して検証されません。
    2. クライアントアプリケーションのログイン情報に関連付けられたクライアント ID が検証され、アプリケーションに API とのアクティブなコントラクトがあることが確認されます。
        
        これは OpenAM プロバイダーには適用されません。
6. 要求がリソースに転送されます。
7. HTTP 応答が生成されます。

リクエスターは、クライアントアプリケーションのログイン情報へのアクセス権を直接取得するのではなく、OAuth プロバイダーから認証されます。クライアントアプリケーションオーナーがログイン情報を所有し、プロバイダーに API とのやりとりを許可します。保護されたリソースは、ユーザーが有効なアクセストークンを持っているため、認証済みと判断します。

## [](#curl-を使用した保護されたリソースへの-http-要求の例)curl を使用した保護されたリソースへの HTTP 要求の例

次の例では、保護されたリソースが「http://localhost:8081/simple」に設定されています。

### [](#http-認証ヘッダーを使用)HTTP 認証ヘッダーを使用

```console
curl -H "Authorization:Bearer <access token>"  "http://localhost:8081/simple" -vvv
```

### [](#http-クエリパラメーターを使用)HTTP クエリパラメーターを使用

```console
curl "http://localhost:8081/simple/?access_token=<access token>" -vvv
```

## [](#関連情報)関連情報

- [OAuth 2.0 許可種別](https://docs.mulesoft.com/jp/api-manager/latest/oauth-grant-types-about)
- [Mule OAuth 2.0 プロバイダー](https://docs.mulesoft.com/jp/api-manager/latest/mule-oauth-provider-landing-page)