---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5e70f08bec764803edc0bc9481c4a5e8282b9c5c9be19f889bc8ed3c54dae2e
title: 擬装のしくみ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b40228ad2e6ffaae13a44e0daa961467c53cf142308891d4646620492aaa302e
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 擬装のしくみ

下の図は、データベース ユーザーの擬装のしくみを示しています。

![Tableau Server と SQL Server が相互作用してワークブックの閲覧者を擬装する方法を示す図。](/tableau/next/ja-jp/server-linux/ja-jp/Img/impersonate.png)

上の図で、Jane Smith (MyCo\\jsmith) は西海岸の営業担当者、Henry Wilson (MyCo\\hwilson) は東部の営業担当者です。SQL Server データベースで、Jane のアカウント MyCo\\jsmith に対するアカウント パーミッションでは、西海岸のデータにしかアクセスできません。Henry のアカウント MyCo\\hwilson では、東海岸のデータにしかアクセスできません。

全国のデータを表示するビューが作成されています。このビューは、SQL Server データベースにライブ接続します。この 2 人のユーザーが Tableau Server にサインインし、ビューをクリックします。Tableau Server は、各ユーザーのデータベース アカウントに対する IMPERSONATE パーミッションを持つデータベース アカウントを使用して SQL Server に接続します。このアカウントが各ユーザーのデータベース アカウントの代わりにアクションを実行します。

ビューを表示するときは、各ユーザーの個々のデータベース パーミッションによって制限されます。Jane には西海岸の販売データのみ、Henry には東海岸のデータのみが表示されます。

**注:**Tableau Bridge では、初期 SQL を使用した SQL 擬装はサポートされていません。