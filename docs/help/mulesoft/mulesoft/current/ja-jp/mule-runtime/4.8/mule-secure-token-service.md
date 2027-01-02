---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b6afba06239615c7d7280173722102703aee00b1682d899cf98716f54c074b21
title: Mule セキュアトークンサービス OAuth 2.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/mule-secure-token-service.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/mule-secure-token-service
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e95be532b10a56beaede79f465cb4fb5f8215cd1b93f0c640b9fb6b116492879
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Mule セキュアトークンサービス OAuth 2.0

Mule Runtime Engine は OAuth 2.0 プロトコルをサポートしています。OAuth 2.0 認証の設定方法は、OAuth ロールおよび目的に応じて異なります。

- Github OAuth2 サーバーなど、認証が必要なサービスに要求を送信する場合は、クライアント Mule アプリケーションで認証を設定します。OAuth2 設定には ​[OAuth Module](https://docs.mulesoft.com/jp/oauth-module/latest/oauth-module-reference)​ を使用します。
- [Mule OAuth2 プロバイダーコネクタ](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference)​を使用して、保護されたリソースにアクセスするために必要なトークンを付与して検証する Mule アプリケーションを作成します。

API またはアプリケーションが不正な要求を受信しないように保護するには、​`OAuth 2.0 Access Token Enforcement Using External Provider`​ ポリシーなどの API Manager ポリシーを使用します。OAuth 2.0 セキュリティによって保護される Web サービスを公開するには、​[API Manager のドキュメント](https://docs.mulesoft.com/jp/api-manager/latest/mule-oauth-provider-landing-page)​を参照してください。

## [](#関連情報)関連情報

- [OAuth 認証許可種別](https://docs.mulesoft.com/jp/mule-runtime/4.8/authorization-grant-types)