---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 127dcf529e64fda7a682750937f81b8e19a3076f484cc058b7a8a01999409b96
title: Tableau 抽出 API
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8a3ff98f4f79b670c1c55ebd3f0de64e234df7d5da43533fa40337ae440f919
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Hyper API

Tableau Hyper API を使用して `.hyper` 抽出ファイル (Tableau 10.5 以降でサポートされています) を作成できます。Hyper API を使用すると、これらのファイルからのデータを挿入、読み取り、更新、および削除できるアプリケーションを構築できます。

- Tableau Hyper API の詳細については、[Hyper API のドキュメント](https://help.tableau.com/current/api/hyper_api/en-us/)を参照してください。
- `.hyper` 形式の詳細については、[.hyper 形式への抽出のアップグレード](https://help.tableau.com/current/public/desktop/ja-jp/extracting_upgrade.htm)を参照してください。

Tableau 10.5 以降を使用している場合でも、 [抽出 API 2.0 から Hyper API へのアップグレードを使用](https://help.tableau.com/current/api/hyper_api/ja-jp/docs/hyper_api_upgrade.html) して `.hyper` ファイルを作成できます。ただし、Hyper API には、抽出ファイルを操作するためのより多くのオプションが用意されており、パフォーマンスが向上します。

Hyper API は Windows、Linux、macOS で実行され、C++、Java、Python、および .NET (C#) を含む複数のプログラミング言語をサポートしています。