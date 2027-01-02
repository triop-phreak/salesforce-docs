---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3884ffbb552399f03ea1e98cc3ce118f503b8a383ea6d33bcd32e0ecd711bc12
title: Bridge のインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac3b0438c2e811e8e6ca5b940065b47d06a7fd9670f2d641f70f9b10fb9a9f7d
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge のインストール

Tableau Bridge は、Tableau Cloud と組み合わせてインストールして使用できるソフトウェアです。常に最新バージョンの Bridge をインストールして、最新のセキュリティ更新と機能更新を利用できるようにしてください。

Tableau Bridge は、Windows インストールおよび Linux の Docker コンテナで使用できます。

**注**: 使い捨て更新トークンは、1 回限りの更新トークン、ローリング更新トークン、または更新トークンのローテーションと呼ばれることもあります。OAuth 接続の使い捨て更新トークンは、Tableau Cloud では 2025.2 (2025 年夏) リリースでサポートされるようになり、Tableau Server ではデータ ソース プロバイダーの IDP がサポートしていれば 2025.3 リリースでサポートされるようになりました。Tableau Cloud への Tableau Bridge 接続ではまだサポートされていません。接続に外部の OAuth 構成を使用する場合の詳細については、GitHub の「[OAuth の構成と使用方法に関するドキュメント](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 構成に関するドキュメント")」を参照してください。

## ブリッジをインストールする前に

Bridge の使用にプロダクト キーは必要ありません。Bridge の使用はエンド ユーザー ライセンス契約 (EULA) の対象となります。Bridge のユーザーは Tableau Cloud の認証ユーザーである必要があります。

利用可能なすべてのバージョンは、[Tableau Bridge](https://www.tableau.com/ja-jp/support/releases/bridge) の製品ダウンロードとリリース ノートのページで確認できます。

### ネットワーク アクセス

Bridge はプライベート ネットワーク データを Tableau Cloud に接続するため、インターネット経由でアウトバウンド接続を行う機能が必要です。最初のアウトバウンド接続の後、通信は双方向になります。

#### 必要なポート

Tableau Bridge は、Tableau Cloud へのアウトバウンドのインターネット リクエストにポート 443 を使用し、証明書の検証にはポート 80 を使用します。

### Tableau で MFA を使用

Bridge は、多要素認証 (MFA) をサポートしています。Tableau で MFA を使用する方法については、[「多要素認証と Tableau Cloud について」](https://help.tableau.com/current/online/ja-jp/security_auth.htm#mfa_requirement)を参照してください。

### データベース ドライバー

Bridge は異なるデータベースに接続する Tableau コネクタを使用し、データの鮮度を維持します。これらのコネクタの一部では、データベースと通信するためのドライバーが必要です。

クライアントがサポートする他のコネクタのドライバーを取得するには、Tableau Web サイトの「[ドライバーのダウンロード](http://www.tableau.com/ja-jp/support/drivers)」ページを参照してください。オペレーティング システムの一覧をフィルタリングし、データ ソースに記載されている手順を使用してください。

## このセクションの他の記事