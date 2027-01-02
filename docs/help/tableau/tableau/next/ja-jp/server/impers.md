---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 010aa6b4f2b8bf9e92aea2dadb98dec7c5aadac9f517040535e7e8a31c78f9a4
title: SQL Server の擬装
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/impers.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 731b3c7ad511d425929cbb46aff49d9313e3d523daf54e3730754646b85769cb
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[メイン コンテンツに進む](#main-content)

# SQL Server の擬装

Tableau Server の文脈における偽装とは、あるユーザー アカウントが別のユーザー アカウントの代わりにアクションを実行することです。Tableau Server データベース ユーザーの偽装を行うように Tableau と Microsoft SQL Server を構成できます。これにより、TableauServer によって使用される SQL Server データベース アカウントは、Tableau ユーザーでもある SQL Server データベース ユーザーの代わりにクエリを実行できます。

この機能の主な利点は、管理者がデータ セキュリティ ポリシーを 1 か所、つまりデータベースに実装して制御できることです。Tableau ユーザーが SQL Server データベースへのライブ接続でビューにアクセスすると、ビューにはユーザーのデータベース パーミッションで表示が許可されている内容のみが表示されます。もう 1 つの利点は、ユーザーがビューを開くときにデータベース サインイン プロンプトに応答する必要がないことです。また、ワークブックのパブリッシャーは、ビューに表示する内容を制限するためにユーザー固有のフィルターに依存する必要がありません。

## このセクションの他の記事