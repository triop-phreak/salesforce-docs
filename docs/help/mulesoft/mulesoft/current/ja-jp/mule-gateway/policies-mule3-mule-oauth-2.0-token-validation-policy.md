---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ec6a67b484a138e4901fa77cea69c089d0aa688eb4d04b0eb7fa1a5a341ce3d
title: Mule OAuth 2.0 アクセストークン
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-mule-oauth-2.0-token-validation-policy.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-mule-oauth-2.0-token-validation-policy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b381fe57a7aa23b9093d557306b824945a334a3ebf311fe65ad704ce3522f8d
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# Mule OAuth 2.0 アクセストークン

OAuth を使用して Anypoint Platform で API を保護するには、次のいずれかのポリシーを使用して OAuth プロバイダーを照合することをお勧めします。

- OpenAM OAuth トークン適用ポリシー
- PingFederate OAuth トークン適用ポリシー
- OpenID Connect アクセストークン適用ポリシー

推奨されるポリシーを使用するには、OpenAM、PingFederate、または動的クライアント登録に準拠する ID プロバイダーをセットアップする必要があります。何らかの理由で推奨プロバイダーを使用できない場合は、外部プロバイダーを使用した OAuth 2.0 アクセストークン適用ポリシーを使用します。そして、Mule プロバイダーを使用する必要があります。

Mule クライアントアプリケーションで Anypoint Platform 外の OAuth 2.0 で保護されたリソースにアクセスする場合、どのトークン適用ポリシーも機能しません。代わりに、この目的には HTTP 用 Anypoint Connector (HTTP Connector) を使用してください。

Anypoint Platform で API に適用する認証適用ポリシーは、OpenAM 認証サーバー、PingFederate 認証サーバー、OpenID Connect トークンイントロスペクションエンドポイント、またはカスタム OAuth 2.0 プロバイダーに接続します。

**IMPORTANT:**​ 外部プロバイダーを使用する OAuth 2.0 アクセストークン適用ポリシーを使用するには、Mule OAuth 2.0 プロバイダーでアクセストークンを提供する必要があります。Facebook、Google、Azure など、他の OAuth 2.0 プロバイダーは​_使用できません_​。

API Manager で適用される他のポリシーと同様に、OAuth 2.0 アクセストークンポリシーを適用して使用するには、API Manager で API を登録する必要があります。

## [](#前提条件)前提条件

- Anypoint Platform 組織のシステム管理者であるか、環境で API を作成または管理する権限を持っている。
- OpenAM、OpenID Connect、PingFederate のいずれかを使用して Anypoint Platform 組織を統合組織としてセットアップします。下記のリンクを参照してください。または、Mule OAuth 2.0 プロバイダーが設定されて稼働している必要があります。

## [](#関連情報)関連情報

- [HTTP 要求の認証の設定](https://docs.mulesoft.com/jp/http-connector/1.10/http-authentication)
- [OAuth 2.0 プロバイダー](https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-aes-oauth-faq)
- [OpenAM OAuth トークン適用](https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-openam-oauth-token-enforcement-policy)
- [統合ユーザーと OpenID Connect イントロスペクションエンドポイントのクライアント管理について](https://docs.mulesoft.com/jp/access-management/managing-api-clients)