---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8f4d201d78fae6ac6ce82a03dfb41613e9206dcf09e1b00d3a4161b2bc1934c
title: JDBC コネクタの Kerberos 実行アカウント認証を有効にする
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e45e085b8170754689eafa211bff6713c7e6db4e73cc94824343cacf8debe564
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# JDBC コネクタの Kerberos 実行アカウント認証を有効にする

バージョン 2020.2 の時点で、Tableau Server は JDBC コネクタの Kerberos 認証をサポートしています。

データベースへのアクセスに Kerberos サービス アカウントを使用するように Tableau Server を構成することができます。このシナリオでは、Tableau Server がサービス アカウント (「実行サービス アカウント」とも呼ばれます) を使用してデータベースに接続します。このシナリオは、「実行アカウント認証」と呼ばれます。

Tableau Server で実行アカウント認証を使用するには、まず統合認証を使用する Tableau Desktop にワークブックまたはデータ ソースを作成する必要があります。Tableau Server へのパブリッシュを行う際に、実行アカウント認証のオプションが表示されます。Web 作成を使用してデータ ソースを作成する場合、統合認証を選択した場合の既定の操作は、実行アカウント認証です。

## サポートされているデータ ソース

Tableau では次のデータ ソースを使用する JDBC Kerberos 委任がサポートされています。

- Oracle
- PostgreSQL

ネイティブと JDBC ベースの両方のコネクタは、Linux 上の Tableau Server で同じ構成を使用します。実行アカウント認証を構成するには、[Kerberos サービス アカウントへのアクセスの有効化](https://help.tableau.com/v0.0/server-linux/ja-jp/kerberos_runas_linux.htm) を参照してください。