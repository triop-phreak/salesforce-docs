---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45e7674edefe76930891bafb2a217a3e02009d648fa66cf192ae51606acf2aea
title: バックアップと復元
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 303585b433f10ce3c2dac327e832278a7c91e4913a744ba39f6665fa0d94f0f9
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[メイン コンテンツに進む](#main-content)

# バックアップと復元

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Server にのみ適用されます。

Tableau Server 管理者は、Tableau Server とそのデータを毎日バックアップする必要があります。それにより、損失を最小限に抑えながら Tableau Server を稼働できるようになります。ワークブックやユーザーのメタデータが格納される Tableau Server 自体の PostgreSQL データベース、抽出ファイル、サーバー構成ファイル、ログファイルなどの Tableau データは、コマンドラインツールの Tableau サービスマネージャー (TSM) を使って、バックアップと復元を行います ([Windows](https://help.tableau.com/current/server/ja-jp/db.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/db.htm))。2018.2 以降、Tableau Server の Windows 版と Linux 版の両方で Tableau サービスマネージャーを使用できます。