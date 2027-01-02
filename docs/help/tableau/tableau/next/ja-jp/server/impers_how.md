---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76fd792dfee840a45c1fd6d1baab714f96dd669a96b9a12b6c4206c5b53d2abf
title: 擬装のしくみ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b460f7365ed8ff5b00667443f862a07b8978a01f573d30edc1616c70f005d298
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 擬装のしくみ

下の図は、データベース ユーザーの擬装のしくみを示しています。

![Tableau Server と SQL Server が相互作用してワークブックの閲覧者を擬装する方法を示す図。](/tableau/next/ja-jp/server/ja-jp/Img/impersonate.png)

上の図で、Jane Smith (MyCo\\jsmith) は西海岸の営業担当者、Henry Wilson (MyCo\\hwilson) は東部の営業担当者です。SQL Server データベースで、Jane のアカウント MyCo\\jsmith に対するアカウント パーミッションでは、西海岸のデータにしかアクセスできません。Henry のアカウント MyCo\\hwilson では、東海岸のデータにしかアクセスできません。

全国のデータを表示するビューが作成されています。このビューは、SQL Server データベースにライブ接続します。この 2 人のユーザーが Tableau Server にサインインし、ビューをクリックします。Tableau Server は、各ユーザーのデータベース アカウントに対する IMPERSONATE パーミッションを持つデータベース アカウントを使用して SQL Server に接続します。このアカウントが各ユーザーのデータベース アカウントの代わりにアクションを実行します。

ビューを表示するときは、各ユーザーの個々のデータベース パーミッションによって制限されます。Jane には西海岸の販売データのみ、Henry には東海岸のデータのみが表示されます。

**注:**Tableau Bridge では、初期 SQL を使用した SQL 擬装はサポートされていません。