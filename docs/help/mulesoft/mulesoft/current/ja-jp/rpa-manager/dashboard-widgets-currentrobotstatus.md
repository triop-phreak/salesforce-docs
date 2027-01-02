---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f0972699217ed0290485cba1982839909a20be4d5d9bc24291487a9b2bc80c14
title: Current Bot Status
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/dashboard-widgets-currentrobotstatus.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/dashboard-widgets-currentrobotstatus
source_site: docs.mulesoft.com
content_type: documentation
content_hash: edeb1c22185662e11cf455d9ab1ff68185134e581ced14a8977fc87de9c5ac1e
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# Current Bot Status

**Current Bot Status**​ ウィジェットでは、使用する準備ができているボットを一目で確認できます。

## [](#データ表現)データ表現

各ケースのボットは、リンクとして表示され、準備ができているボットと準備ができていないボットの比率がグラフィックで示されます。

**\[Ready (準備完了)\]**​ という表示ラベルの付いた緑の線の長さは、使用する準備ができたボット数に対応します。​**\[Not Ready (準備未完了)\]**​ という表示ラベルの付いた赤の線の長さは、使用する準備ができていないボット数に対応します。

## [](#設定)設定

このウィジェットは設定できません。

## [](#ドリルダウン)ドリルダウン

数字をクリックすると、すべてのボットまたは特定の状況のボットのみのリストが表示されます。

### [](#現在のボット状況のデータ表現)現在のボット状況のデータ表現

ボットはリストで表示されます。

### [](#current-bot-status-現在のボット状況-リストの列)**\[Current Bot Status (現在のボット状況)\]**​ リストの列

#### [](#状況)状況

##### [](#ok)OK

ボットは使用できます。

##### [](#stopped-停止)Stopped (停止)

ボットは停止しているため使用できません。

##### [](#no-license-ライセンスなし)No License (ライセンスなし)

ボットのライセンスがないため使用できません。

#### [](#bot-ボット)Bot (ボット)

ボットの名前。

ボットの名前をクリックすると、詳細なビューが表示されます。

#### [](#processing-処理中)Processing (処理中)

プロセス設定がボットにデプロイされているかどうかを示します。