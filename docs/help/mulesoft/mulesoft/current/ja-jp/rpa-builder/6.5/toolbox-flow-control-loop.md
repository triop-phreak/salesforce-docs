---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 816d68c372b324235d7458391465ce0bee1e566284e7aeaa29895ce70214cba1
title: Loop
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-flow-control-loop.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-flow-control-loop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 19d85911beec0f3993460c59569934bb483af4e1132c536b9993b71ebc872c95
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Loop

_Loop_​ を使用すると、同じ ​_Transaction_​ と​_アクションステップ_​を複数回繰り返すことができます。

## [](#プロパティ)プロパティ

- **At end of loop (ループの最後)**​ すべての反復を実行した後の ​_Loop_​ の終了方法を設定します。使用可能なオプションは、​_\[Exit with error (エラーで終了)\]_​ または ​_\[Exit without error (エラーなしで終了)\]_​ です。
- **Increment Value (増分値)**​ 各反復で ​_Loop_​ カウンターを増分する値。
- **Iteration Count (反復数)**​ ​_Loop_​ を実行する回数。デフォルト値は 2 です。
- **Start Value (開始値)**​ ​_Loop_​ カウンターを開始する値。

## [](#インバウンド変数)インバウンド変数

**Iteration Count (反復数)**​ ​_Loop_​ を実行する回数。デフォルト値は 2 です。

**Start Value (開始値)**​ ​_Loop_​ カウンターを開始する値。

**Increment Value (増分値)**​ 各反復で ​_Loop_​ カウンターを増分する値。

## [](#アウトバウンド変数)アウトバウンド変数

**Iteration (反復)**​ ​_Loop_​ カウンターの現在の値を返します。