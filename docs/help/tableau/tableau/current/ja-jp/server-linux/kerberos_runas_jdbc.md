---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db940f948fbba3f99daecb6933db756c1d79bd594e08d9ec686f33569fbc749a
title: JDBC コネクタの Kerberos 実行アカウント認証を有効にする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6db305788657f4c0172716fd0521fe584e84721079e2af3add6c664153bc2d25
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

ネイティブと JDBC ベースの両方のコネクタは、Linux 上の Tableau Server で同じ構成を使用します。実行アカウント認証を構成するには、[Kerberos サービス アカウントへのアクセスの有効化](https://help.tableau.com/current/server-linux/ja-jp/kerberos_runas_linux.htm) を参照してください。