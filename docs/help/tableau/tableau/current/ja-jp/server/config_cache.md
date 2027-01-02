---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b60715b5cc0019d7e95ee4270d08f2143209b82d9bf8601e70ae07d8abdb1e6
title: データ キャッシュの構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/config_cache.md
canonical_url: https://help.tableau.com/current/server/ja-jp/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2b41e07fb6c0436b982e6506c44cf31772593390fcefa464c2e8f918847a4aa
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[メイン コンテンツに進む](#main-content)

# データ キャッシュの構成

Tableau Server にパブリッシュされたビューはインタラクティブであり、データベースとライブ接続されている場合があります。Web ブラウザーでユーザーとしてビューを操作すると、クエリされたデータがキャッシュに格納されます。それ以降のアクセスでは、キャッシュを使用できる場合、そのキャッシュのデータが使用されます。既定では、Tableau Server はできるだけ長い間データをキャッシュして再利用します。`[tsm data-access caching set](https://help.tableau.com/current/server/ja-jp/cli_data-access.htm#caching-set)` コマンドを使用してキャッシュ オプションを構成することで、この動作を変更できます。

1. 以下のコマンドを実行します。
    
    `tsm data-access caching set -r <value>`
    
    <value> には次のいずれかのオプションが入ります。
    
    - **low または空の文字列 (" )**。これは既定値であり、Tableau Server がキャッシュを構成し、キャッシュに保存されたデータが使用可能な場合は常にそれを使用することを示します。
    - <value>。"<value>" はデータがキャッシュされる最長時間を分数で指定します。
    - **always** または **0** (ゼロ)。これらの値は、Tableau Server が常に最新のデータを取得することと、ページが再読み込みされるたびにキャッシュが更新されることを示します。
2. `tsm pending-changes apply` コマンドで変更を適用します。これにより Tableau Server が再起動されます。