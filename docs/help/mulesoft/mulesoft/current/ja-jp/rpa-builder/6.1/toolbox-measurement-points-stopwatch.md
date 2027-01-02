---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 655fa3c8f6bc64af26ff6db5eba4a1f7178166add5698d0568d526e0d6e0a945
title: Stopwatch
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-measurement-points-stopwatch.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-stopwatch
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc13a6ce7884f49dc26eca6a744a3240f9f13a03bde350196eaec4fdc8d98333
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Stopwatch

_Stopwatch_​ は基本的に​_開始/停止タイマー_​を組み合わせたものであり、わかりやすいグラフィックで表現されます。また、​_Loop_​ 項目と組み合わせて追加のタイマーモードを使用することもできます。

## [](#プロパティ)プロパティ

**Timer mode (タイマーモード)**​ ​_Stopwatch_​ が ​_Loop_​ 内にある場合の測定時間の計算方法を決定します。詳細は、以下を参照してください。

## [](#インバウンド変数)インバウンド変数

_Stopwatch_​ が​_制御ブロック_​の ​_\[File Controlled Loop\]_​ 内にある場合、​**サフィックス**​を使用できます。これで、各ループ中にサフィックスが ​_Stopwatch_​ の名前に追加されます。各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

## [](#アウトバウンド変数)アウトバウンド変数

_Stopwatch_​ アクションステップには、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

_Stopwatch_​ ウィザードは ​_Transaction_​ ウィザードに似ています。これは、囲んでいる ​_Transaction_​ の名前がデフォルトで ​_Stopwatch_​ になることを示しています。必要に応じて、この名前を編集して変更します。

## [](#タイマーモード-ループ内での-stopwatch-の使用)タイマーモード (ループ内での Stopwatch の使用)

_Stopwatch_​ の ​_\[Timer mode (タイマーモード)\]_​ 設定を使用して、測定値の計算方法を決定します。

- **Last (最後)**​ 最後の測定時間が保存されます。
- **Average (平均)**​ ワークフローでは、すべての測定時間の平均値が計算され、保存されます。
- **Min (最小)**​ 最短の測定時間が保存されます。
- **Max (最大)**​ 最長の測定時間が保存されます。