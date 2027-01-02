---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7f6cb8fc19e251c3535be32f6964f7d325dd29febbb63050cca9a632a40be0b
title: JDBC コネクタの Kerberos 委任を有効にする
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f48adcd159a142449c2c9d74194799abfc127d472895649e75a2fa19b71d5c2
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# JDBC コネクタの Kerberos 委任を有効にする

バージョン 2020.2 の時点で、Tableau Server は JDBC コネクタの Kerberos 委任をサポートしています。

Kerberos 委任を使用すると、Tableau Server はワークブックまたはビューを参照しているユーザーの Kerberos 認証資格情報を使用してそのユーザーのためにクエリを実行できます。これは、次のような場合に役立ちます。

- 誰がデータにアクセスしているかを知る必要があります (ビューアーの名前はデータ ソースのアクセス ログに表示されます)。
- データ ソースのセキュリティは行レベルですが、別のユーザーは別の行へのアクセス権があります。

## サポートされているデータ ソース

Tableau では次のデータ ソースを使用する JDBC Kerberos 実行アカウント認証がサポートされています。

- Oracle
- PostgreSQL

ネイティブと JDBC ベースの両方のコネクタは、Linux 上の Tableau Server で同じ構成を使用します。[Kerberos 委任の有効化](https://help.tableau.com/v0.0/server-linux/ja-jp/kerberos_delegation.htm)を参照してください。