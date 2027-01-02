---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95373d8b7b2f21b16e4783daae7f8d6c0996d13a1baee4eff265169f4cdd10ca
title: データベース メンテナンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83d6713c233d963f8f8cb83838e0afe6a1bff93f4b8b71162ee4125ea78c393f
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[メイン コンテンツに進む](#main-content)

# データベース メンテナンス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Server にのみ適用されます。

データベースのメンテナンスを行うと、ログファイルや一時ファイル、http\_requests テーブルの行などの古いファイルを削除して、Tableau Server 導入環境に空き領域を作ることができます。分散導入環境で Tableau Server を稼働している場合は、TSM コントローラープロセスを実行しているノードで、[tsm maintenance cleanup コマンド](https://help.tableau.com/current/server/ja-jp/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)を実行してください。TSM コントローラーは、既定でクラスターの最初のノード上にあります ([Windows](https://help.tableau.com/current/server/ja-jp/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm))。

注: 監査分析のために http\_requests の履歴データが必要な場合は、クリーンアップ コマンドを実行する前に、http\_requests テーブルのデータを別のデータベースに ETL します。バックアップスクリプトに cleanup コマンドが含まれていると、http\_requests テーブルのデータは一部が削除されます。