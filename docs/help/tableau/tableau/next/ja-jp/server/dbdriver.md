---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27aed3ba4e06b674d67e60fa16941ca46a76f66f74fd9f17559d121bb5d4f133
title: データベース ドライバー
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/dbdriver.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a962623bc67cd0e45269864437525c050383bfde2a7e8b7459de1b4c295242d0
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[メイン コンテンツに進む](#main-content)

# データベース ドライバー

Tableau コネクタにはデータベースとやり取りするためのドライバーが必要です。Tableau Server からデータ ソースに接続できるようになる前に、接続するデータ ソース用のドライバーをインストールする必要があります。サポート対象であるすべてのコネクタのドライバーのリンクおよびインストール手順については、[ドライバーのダウンロード ページ](https://www.tableau.com/ja-jp/support/drivers)で確認できます。

**重要:** バージョン 2023.1.0 以降、組み込みの[管理ビュー](https://help.tableau.com/current/server/ja-jp/adminview.htm)を使用する場合は、PostgreSQL ドライバーをインストールする必要があります。このドライバーは、[ドライバーのダウンロード ページ](https://www.tableau.com/ja-jp/support/drivers)で見つけることができます。

## マルチノード サーバーへのドライバーのインストール

データ ソースのドライバーは Tableau Server クラスタの最初のノードにインストールする必要があります。複数のノードに Tableau Server をインストールする場合は、次のいずれかのプロセスを実行するすべてのノードにもドライバーをインストールする必要があります。

- アプリケーション サーバー (Vizportal)
- バックグラウンダー
- データ サーバー
- VizQL Server

## ドライバーを更新する前にサーバーを停止してください。

ドライバーを更新する場合は、新しいドライバー バージョンをインストールして古いバージョンをアンインストールする前に、Tableau Server を停止することをお勧めします。これはすべてのドライバーで必須ではありませんが、サーバーを停止すると、すべての接続で競合することなく更新されたドライバーが使用されるようになります。