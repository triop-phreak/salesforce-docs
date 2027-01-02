---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7d5e0667fffce21ccc974d3a148ad63f1f8063fecfb5a2dc94666dcaeb460248
title: Get Array Count
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-variable-handling-get-array-count.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-get-array-count
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 960728dbd50db99e3a7961c4791b017b610d92de23e2e9169f420e0d9fb4b40c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Get Array Count

_Get Array Count_​ アクションステップでは、配列内の要素の数を返します。

この数はその後、たとえば配列要素での反復回数など、ループ (​_Loop_​) 内の反復回数として使用できます。

## [](#プロパティ)プロパティ

このアクションステップには、​_一般的_​なプロパティ以外の特殊なプロパティは含まれていません。

## [](#インバウンド変数)インバウンド変数

- **Array to get count of (数を取得する配列)**​ (array (配列)、デフォルト: 空白) 要素の数を判断する配列。

この配列は、​_\[Workflow Based Variables (ワークフローベースの変数)\]_​ 要素または 任意のアクションステップを使用する前に作成する必要があります。

_Read from Excel File_​ アクションステップからの戻り配列はピン変数と同じトランザクション内でしか表示されません。以降のトランザクションで ​_\[Array Count (配列数)\]_​ を使用するには、以前に \[Workflow Based Variables (ワークフローベースの変数)\] で作成した配列に戻り配列をコピーします (「_Set\_Array\_Variable_」を参照)。

## [](#アウトバウンド変数)アウトバウンド変数

- **Array Count (配列数)**​ (integer (整数)、デフォルト 0) 配列内の要素の数。

## [](#ウィザード)ウィザード

ワークフロー内で使用できるすべての配列は ​_\[Array to get count of (数を取得する配列)\]_​ の横にあるドロップダウンリストに表示されます。

配列に要素が正しく入力されていることを確認します。空の配列では、​_\[Array Count (配列数)\]_​ として 0 が返されます。

## [](#例)例

この例では、自動車修理店が特定の車両に対して自動的に実行された​_サービス_​を監視したいと考えています。

これらのサービスは配列から読み取られ、チェックリストで済みの印が付けられます。

ワークフローをテストするために、​_\[Workflow Based Variables (ワークフローベースの変数)\]_​ には

サンプル値が入力されています。本番操作では、これらの値は ​_Car Service App_​ からの値によって上書きされます。

_\[Services (サービス)\]_​ 配列には実行された ​_Car Service App_​ のすべてのサービスが入力されます。

最初に、​_\[130 Process list of done services (130 実行済みサービスの処理リスト)\]_​ トランザクションで、各サービスがループで読み取られる前に ​_Get Array Count_​ アクションステップを使用して実行されたサービスの数が計算され、視覚的 (​_「OCR」_​を参照) にチェックリストのサービスと比較照合されます。

サービスはチェックリストに記載されている場合、済みの印が付けられます。このチェックリストは後で、ワークフローでコストを計算するのに使用されます。

各アクションステップの設定値が (ピン) ​_変数_​を使用して渡されます。

## [](#関連情報)関連情報

- [Read from Array](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-read-from-array)
- [Set Array Variable](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-set-array-variable)