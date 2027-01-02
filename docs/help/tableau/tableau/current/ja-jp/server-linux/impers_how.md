---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b356d6155604453a155ab8bb3437278ae967706152c89d49c5a364818affa66
title: 擬装のしくみ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/impers_how.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8e63faa3ecec194b5895002b73ee4b61c88a38e9b48ba6eb0873084c4bd23df
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 擬装のしくみ

下の図は、データベース ユーザーの擬装のしくみを示しています。

![Tableau Server と SQL Server が相互作用してワークブックの閲覧者を擬装する方法を示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/impersonate.png)

上の図で、Jane Smith (MyCo\\jsmith) は西海岸の営業担当者、Henry Wilson (MyCo\\hwilson) は東部の営業担当者です。SQL Server データベースで、Jane のアカウント MyCo\\jsmith に対するアカウント パーミッションでは、西海岸のデータにしかアクセスできません。Henry のアカウント MyCo\\hwilson では、東海岸のデータにしかアクセスできません。

全国のデータを表示するビューが作成されています。このビューは、SQL Server データベースにライブ接続します。この 2 人のユーザーが Tableau Server にサインインし、ビューをクリックします。Tableau Server は、各ユーザーのデータベース アカウントに対する IMPERSONATE パーミッションを持つデータベース アカウントを使用して SQL Server に接続します。このアカウントが各ユーザーのデータベース アカウントの代わりにアクションを実行します。

ビューを表示するときは、各ユーザーの個々のデータベース パーミッションによって制限されます。Jane には西海岸の販売データのみ、Henry には東海岸のデータのみが表示されます。

**注:**Tableau Bridge では、初期 SQL を使用した SQL 擬装はサポートされていません。