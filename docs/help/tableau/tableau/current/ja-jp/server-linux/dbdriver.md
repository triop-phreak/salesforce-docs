---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb8899a8b73903e9195a33408bcda5dbbcbd6d4347a5f43d0357c23f41a496f6
title: データベース ドライバー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfe54cfd6a551b91f375259b0662572cfdf11cc8a5934e2a9b572cf382a6808f
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[メイン コンテンツに進む](#main-content)

# データベース ドライバー

Tableau コネクタにはデータベースとやり取りするためのドライバーが必要です。Tableau Server からデータ ソースに接続できるようになる前に、接続するデータ ソース用のドライバーをインストールする必要があります。Tableau Server on Linux がサポートするデータ ソースの詳細については、[Tableau Server の技術仕様ページ](https://www.tableau.com/ja-jp/products/techspecs#server)で確認できます。サポート対象であるすべてのコネクタのドライバーのリンクおよびインストール手順については、[ドライバーのダウンロード ページ](https://www.tableau.com/ja-jp/support/drivers)で確認できます。

**重要:** 組み込みの[管理者ビュー](https://help.tableau.com/current/server-linux/ja-jp/adminview.htm)を使用する場合は、PostgreSQL ドライバーをインストールする必要があります。このドライバーは、[ドライバーのダウンロード ページ](https://www.tableau.com/ja-jp/support/drivers)で見つけることができます。

## マルチノード サーバーへのドライバーのインストール

データ ソースのドライバーは Tableau Server クラスタの最初のノードにインストールする必要があります。複数のノードに Tableau Server をインストールする場合は、次のいずれかのプロセスを実行するすべてのノードにもドライバーをインストールする必要があります。

- アプリケーション サーバー (Vizportal)
- バックグラウンダー
- データ サーバー
- VizQL Server

## ドライバーを更新する前にサーバーを停止してください。

ドライバーを更新する場合は、新しいドライバー バージョンをインストールして古いバージョンをアンインストールする前に、Tableau Server を停止することをお勧めします。これはすべてのドライバーで必須ではありませんが、サーバーを停止すると、すべての接続で競合することなく更新されたドライバーが使用されるようになります。