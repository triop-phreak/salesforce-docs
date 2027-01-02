---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65735bf7dae567cca9477ec2c3dc55b868aae1a0bb6d66b3c0435b61ac218a7e
title: ライセンス発行タスクの自動化
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dfffa5f6f503bfe89ae3aff9beed7a0638ce2d08098185183c8ed4aa2203a1b
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[メイン コンテンツに進む](#main-content)

# ライセンス発行タスクの自動化

`[tsm licenses](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_licenses_tsm.htm)` を使用して、ライセンス タスクを管理します (例:Tableau Server プロダクト キーのオンラインまたはオフラインでのライセンス認証/ライセンス認証解除、オフラインでのライセンス認証/ライセンス認証解除でのファイルの関連付け)。ただし、 Tableau Server は既に展開して構成する必要があります。これらのライセンス タスクは、[Tableau サービス マネージャー API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/ja-jp/index.htm) を使用して自動化できます。

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`