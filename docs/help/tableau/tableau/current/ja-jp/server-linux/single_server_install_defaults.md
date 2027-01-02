---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f730f49c57e355772aa6a836e3a4aafc73f65a8312d15a6415ac1ba83504c82a
title: 最初のノードのインストールの既定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fe20db2f411252338d8f5158c299ad65ea578a41583ab460d369a8c3e149688
description: Understand the default process configuration for the initial Tableau Server node.
---
[メイン コンテンツに進む](#main-content)

# 最初のノードのインストールの既定

既定では、Tableau Server インストーラーは、検出されたハードウェアに基づいて Tableau Server が実行するプロセス インスタンスの数を設定します。既定の構成はシングルサーバー インストール、およびマルチノード インストールの初期サーバーに適用されます。

各プロセスの次のルールに基づいて既定の構成を計算できます。ここで、コアの数は物理プロセッサーの数を示します。

 
| プロセス名 | プロセス数 |
| --- | --- |
| VizQL Server | コアの数を 4 で割った数となり、最大プロセス インスタンスは 4 です。 |
| バックグラウンダー | コアの数が 8 以上の場合は 2 に設定します。 |
| キャッシュ サーバー | コアの数が 8 以上の場合は 2 に設定します。 |
| データ サーバー | コアの数が 8 以上の場合は 2 に設定します。 |

その他すべてのプロセス タイプの場合、ハードウェアに関係なく、プロセス インスタンスの数は常に 1 つに設定されます。

16 コアを搭載した PC 用の既定の構成例は次のとおりです。

 
| プロセス名 | プロセス数 |
| --- | --- |
| VizQL Server | 4 |
| アプリケーション サーバー | 1 |
| バックグラウンダー | 2 |
| キャッシュ サーバー | 2 |
| データ サーバー | 2 |
| ファイル ストア | 1 |
| データ エンジン | 1 |