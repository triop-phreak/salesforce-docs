---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4acfe425ad4c3679939b1dad0e18c52c87801a67c5460c203a2d2ccaf070ed6
title: Tableau Cloud の Web 作成を Salesforce Data Cloud に接続する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/ja-jp/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf3ed45df1f127c094634f66c5876563432c2e00273ca4723e321bc1b28effbc
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud の Web 作成を Salesforce Data Cloud に接続する

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

Salesforce Data Cloud コネクタは、2023 年 10 月の Tableau Cloud でリリースされました。このコネクタは Tableau を Data Cloud にシームレスに接続します。コネクタは Tableau Desktop、Tableau Cloud、Tableau Server、Tableau Prep で利用できます。古い CDP コネクタと比べて、Salesforce Data Cloud コネクタは接続が簡単で、API 名の代わりにオブジェクト ラベルが表示され、クエリが高速化されています。

**注:** Data Cloud は、以前は Customer Data Platform (CDP) と呼ばれていました。Customer Data Platform コネクタは 2023 年 10 月に非推奨になり、Tableau Cloud 2024 年 6 月の新しい接続では利用できなくなり、Tableau Cloud 2024 年 10 月以降は完全に削除されます。CDP コネクタを使用する既存のアセットは、Salesforce Data Cloud コネクタを使用してもう一度作成する必要があります。

次のステップを実行して、Tableau Cloud の Web 作成を Customer Data Platform に接続します。

1. \[探索\] ページで、\[新規\]、\[ワークブック\] の順に選択します。または、\[データ\] メニューから \[新しいデータ ソース\] を選択します。
2. \[データに接続\] ウィンドウで \[コネクタ\] タブを選択します。
3. \[Salesforce Data Cloud\] を選択します。
4. ログインし、プロンプトが表示されたらアクセスを許可します。
5. \[データ スペース\] を選択します。データ スペースは、Data Cloud 内のデータの論理的な分離を表します。データ スペースは、Salesforce の 2023 年 6 月リリース以前にはなかった機能です。
6. \[オブジェクト\] を使用して Data Cloud オブジェクトのタイプでフィルターするか、\[すべてのオブジェクト\] を選択します。