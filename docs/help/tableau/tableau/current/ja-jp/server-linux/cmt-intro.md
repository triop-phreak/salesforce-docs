---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9227ef04e36dba1d9a8305e1e349f1cb07580532840bcb73d09475cca1296d8
title: Tableau Content Migration Tool について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a56ba5b11d90049c6328038e9366a4404e866db6df6f1114b94240e818c1e814
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool について

この一連の記事では、Tableau Content Migration Tool のセットアップ、使用、およびメンテナンスについて順を追って説明します。

**注**: Tableau Content Migration Tool は、Tableau Server から Tableau Cloud への移行では推奨されません。Tableau Server から Tableau Cloud に移行するには、[Tableau 移行 SDK](https://help.tableau.com/current/api/migration_sdk/ja-jp/index.html) を使用してください。Tableau Content Migration Tool の推奨される使用例については、[Tableau Content Migration Tool の使用事例](https://help.tableau.com/current/server-linux/ja-jp/cmt-use-cases.htm#cmt-use-cases)を参照してください

## Content Migration Tool とは

Content Migration Tool を使用すると、Tableau Server サイト間でコンテンツを簡単にコピーまたは移行できます。これは、Tableau Server を 1 回インストールしてサイト間で実行するか、ユーザーベース　ライセンスが発行されている場合は、複数の別個のインストールを行ってサイト間 (Tableau Server の開発インスタンスと製品インストール間など) で実行できます。Content Migration Tool ユーザー インターフェイスでは、1 回使用するか、複数の移行のテンプレートとして使用できる「移行計画」の作成に必要な手順を順を追って説明します。

コンテンツを移行する前に、Tableau Blueprint ヘルプの[「コンテンツのガバナンス」](https://help.tableau.com/current/blueprint/ja-jp/bp_governance_in_tableau.htm#content-governance-in-tableau)セクションを確認することをお勧めします。

## ヘルプとサポート

このドキュメントで解決できない問題がある場合は、[Tableau テクニカル サポート](http://www.tableau.com/ja-jp/support/request)にお問い合わせください。

## このセクションの他の記事