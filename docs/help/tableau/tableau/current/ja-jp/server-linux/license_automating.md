---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 304719d4f5f746cb1dba37bf02592ac243c42246da233f029380a57a10b14958
title: ライセンス発行タスクの自動化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45a4ed64fc7026a5ca3072af5df43d2a41f3c79d970c8e75d5ebf2116b9e1794
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[メイン コンテンツに進む](#main-content)

# ライセンス発行タスクの自動化

`[tsm licenses](https://help.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm)` を使用して、ライセンス タスクを管理します (例:Tableau Server プロダクト キーのオンラインまたはオフラインでのライセンス認証/ライセンス認証解除、オフラインでのライセンス認証/ライセンス認証解除でのファイルの関連付け)。ただし、 Tableau Server は既に展開して構成する必要があります。これらのライセンス タスクは、[Tableau サービス マネージャー API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/ja-jp/index.htm) を使用して自動化できます。

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`