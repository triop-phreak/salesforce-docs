---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24cbc1aa06b819773e22450dc1b57dc4ab3678817c13cc48b54f261dc8f8bfe0
title: 更新タスクの自動化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bba8e0113aa74e51b4c3626f656f5af727700080e3262c73830b96d820fd313
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 更新タスクの自動化

抽出更新タスクを Tableau Server のスケジュールに関連付けて、抽出の更新を自動化できます。また、tabcmd (Tableau Server と共に使用するためダウンロードできるコマンド ライン ユーティリティ) を使用して抽出の更新を自動化することもできます。特に、独自のスクリプト内の他のコマンドと組み合わせて、`refreshextracts` コマンドを使用できます。例は次のとおりです。

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**注:** 抽出の更新が Tableau 10.4 以前で作成された抽出 (つまり、.tde 抽出) で実行されると、抽出は自動的に .hyper 抽出にアップグレードされます。.hyper 抽出にアップグレードする利点は多数ありますが、ユーザーは Tableau Desktop の以前のバージョンでは抽出を開けなくなります。詳細については、[.hyper 形式への抽出のアップグレード](https://help.tableau.com/current/server-linux/ja-jp/extracting_upgrade.htm)を参照してください。 

## 注

- サブ範囲は自動的に UTC に変換されます。UTC 以外のタイム ゾーンを使用する環境では、UTC に基づいてサブ範囲を構成します。

tabcmd ユーティリティのダウンロードに関する詳細については、[tabcmd](https://help.tableau.com/current/server-linux/ja-jp/tabcmd.htm)を参照してください。