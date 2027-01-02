---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65a41cc48780327f300beba7b262a23943e1bb86bcbd21b30d7d1140a493712d
title: "Profit Analysis: Process Frequency"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/dashboard-widgets-profitanalysis-processfrequency.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/dashboard-widgets-profitanalysis-processfrequency
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c58202ef2fc5787acc87bb7fe566d17d8b79c3454f1fb032917e0025e761e2b2
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# Profit Analysis: Process Frequency

**Profit Analysis: Process Frequency**​ ウィジェットは、前回の実行頻度と比較して、特定の期間においてプロセスが生産的に実行された頻度を表示します。

プロセスをさらに高い頻度でボットまたは従業員によって実行できるかどうかと、頻度の違いがどのくらいであるかを一目で確認できます。

## [](#データ表現)データ表現

個別設定の実行期間は折れ線チャートとして表示されます。色付きの線は設定に対応します。

X 軸は期間で、Y 軸は個別の実行期間 (秒数) です。

手動での実行期間 (秒数) は水平の赤い線で示されます。

いずれかのポイントにマウスポインターを置くと、正確なデータが表示されます。

プロセスの評価において ​**\[Frequency per month (毎月の頻度)\]**​ に値が入力されている場合は、グラフィックで赤い線として表示されます。

マウスをバーの上にドラッグすると、その日またはその月の正確なプロセスの実行回数が表示されます。

表示期間が 1 か月未満である場合は、各日の実行頻度と比較できるように ​**\[Frequency per month (毎月の頻度)\]**​ の値が 30 で除算されます。

表示期間が 1 か月超である場合は、毎月の値と比較できるように、各月の実行頻度が集計されます。

## [](#設定)設定

実行頻度を表示する個別のプロセスをドロップダウンリストから選択できます。

プロセスは、カテゴリの下に表示されます。カテゴリのプロセスは、アルファベット順に並び替えられます。

プロセスチームのメンバーであるプロセスのみを選択できます。他のプロセスは表示されません。

## [](#ドリルダウン)ドリルダウン

このウィジェットにはドリルダウンデータは含まれません。