---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b27e1a8e2218d11bd21cf8291a0f86561bc9f883a03124acc178bf2c84ed1a0
title: 更新タスクの自動化
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8c4c19a9a96046434bad5b9e4acad6180dd50857cc3eb8daf9c4494987ebac8
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 更新タスクの自動化

抽出更新タスクを Tableau Server のスケジュールに関連付けて、抽出の更新を自動化できます。また、tabcmd (Tableau Server と共に使用するためダウンロードできるコマンド ライン ユーティリティ) を使用して抽出の更新を自動化することもできます。特に、独自のスクリプト内の他のコマンドと組み合わせて、`refreshextracts` コマンドを使用できます。例は次のとおりです。

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**注:** 抽出の更新が Tableau 10.4 以前で作成された抽出 (つまり、.tde 抽出) で実行されると、抽出は自動的に .hyper 抽出にアップグレードされます。.hyper 抽出にアップグレードする利点は多数ありますが、ユーザーは Tableau Desktop の以前のバージョンでは抽出を開けなくなります。詳細については、[.hyper 形式への抽出のアップグレード](https://help.tableau.com/v0.0/server/ja-jp/extracting_upgrade.htm)を参照してください。 

## 注

- サブ範囲は自動的に UTC に変換されます。UTC 以外のタイム ゾーンを使用する環境では、UTC に基づいてサブ範囲を構成します。

tabcmd ユーティリティのダウンロードに関する詳細については、[tabcmd](https://help.tableau.com/v0.0/server/ja-jp/tabcmd.htm)を参照してください。