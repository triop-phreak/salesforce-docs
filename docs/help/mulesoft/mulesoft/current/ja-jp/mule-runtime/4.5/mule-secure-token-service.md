---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a01ca2c7651011eeb802821bfd9c4148c94226389b64535e6e3bf859f77b949
title: Mule セキュアトークンサービス OAuth 2.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/mule-secure-token-service.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/mule-secure-token-service
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd391eb75a1294101d27aae2e0938547200e849e3779d267bfc501a889850938
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# Mule セキュアトークンサービス OAuth 2.0

Mule Runtime Engine は OAuth 2.0 プロトコルをサポートしています。OAuth 2.0 認証の設定方法は、OAuth ロールおよび目的に応じて異なります。

- Github OAuth2 サーバーなど、認証が必要なサービスに要求を送信する場合は、クライアント Mule アプリケーションで認証を設定します。OAuth2 設定には ​[OAuth モジュール](https://docs.mulesoft.com/jp/oauth-module/latest/oauth-module-reference)​を使用します。
- [Mule OAuth2 プロバイダーコネクタ](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference)​を使用して、保護されたリソースにアクセスするために必要なトークンを付与して検証する Mule アプリケーションを作成します。

API またはアプリケーションが不正な要求を受信しないように保護するには、​`OAuth 2.0 Access Token Enforcement Using External Provider`​ ポリシーなどの API Manager ポリシーを使用します。OAuth 2.0 セキュリティによって保護される Web サービスを公開するには、​[API Manager のドキュメント](https://docs.mulesoft.com/jp/api-manager/latest/mule-oauth-provider-landing-page)​を参照してください。

## [](#関連情報)関連情報

- [OAuth 認証許可種別](https://docs.mulesoft.com/jp/mule-runtime/4.5/authorization-grant-types)