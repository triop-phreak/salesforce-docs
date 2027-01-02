---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e37bb65011062e2290cbdce2bf68c356065606fe0e3d08f80caf2be2d3c8fbdd
title: OpenID Connect に対応するように ID プロバイダーを構成する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95a68322a827ae1d1f36563b64b0f98b7aee82cb257fc7f213392f1337d44d1f
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[メイン コンテンツに進む](#main-content)

# OpenID Connect に対応するように ID プロバイダーを構成する

このトピックでは、Tableau Cloud または Tableau Cloud Manager (TCM) で OpenID Connect (OIDC) を使用するための ID プロバイダー (IdP) の構成に関する情報を提供します。これは、複数のステップにわたるプロセスの 1 ステップです。次のトピックでは、Tableau での OIDC の構成および使用に関する情報を提供します。

1. [OpenID Connect](https://help.tableau.com/v0.0/online/ja-jp/openid_auth.htm) の概要
2. OpenID Connect に対応するように ID プロバイダーを構成する (現在のセクション)
3. [OpenID Connect に対応するように Tableau Cloud または TCM を構成する](https://help.tableau.com/v0.0/online/ja-jp/openid_auth_server_config.htm)

Tableau Cloud および TCM で OpenID Connect を使用するには、ID プロバイダー (IdP) で使用するアカウント、および IdP で使用するプロジェクトまたはアプリケーションが必要です。 Tableau Cloud および TCM を構成するときには、次の情報を入力する必要があります。

- **クライアント ID:** IdP がアプリケーションに割り当てた識別子です。
- **クライアント シークレット:** これは、Tableau が IdP からの応答の真偽を検証するために使用するトークンです。この値は秘密で、保護しておく必要があります。
- **設定 URL:** これは、OpenID プロバイダーのメタデータを含む、プロバイダー設定を見つける文書の URL です。

**注:** TCM の OIDC 認証を有効にするには、Tableau Cloud とは別のセットアップとアプリの統合が必要です。

#### リダイレクト URL

IdP によっては、Tableau Cloud サイト または TCM テナントのリダイレクト URL が必要となります。

#### 署名アルゴリズム

Tableau Cloud は RS256 (SHA-256 を使用する RSA) をサポートしています。