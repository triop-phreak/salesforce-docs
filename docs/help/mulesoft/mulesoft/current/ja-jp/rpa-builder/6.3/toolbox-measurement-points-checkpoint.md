---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b353120ca58d776f08f3becd36c5c018041f1ed48e4b869a9b2320f3ad92ebb
title: Checkpoint
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-measurement-points-checkpoint.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-checkpoint
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c467db6eb24c9d517fdb64467e8c5d86278b70622ee029abee901efc1a8a6f1f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Checkpoint

_Checkpoint_​ を​_ワークフロー_​と統合し、エラーが発生する前に​_ワークフロー_​のどの部分に到達していたかを確認します。​_Checkpoint_​ に達すると、その状況は True になり、​_ワークフロー_​の実行が開始されてから ​_Checkpoint_​ に到達するまでの時間が保存されます。

## [](#プロパティ)プロパティ

_Checkpoint_​ アクションステップにはプロパティはありません。

## [](#インバウンド変数)インバウンド変数

_Checkpoint_​ が​_制御ブロック_​の ​_\[File Controlled Loop\]_​ 内にある場合、​**サフィックス**​を使用できます。これで、各ループ中にサフィックスが ​_Checkpoint_​ の名前に追加されます。各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

## [](#アウトバウンド変数)アウトバウンド変数

_Checkpoint_​ が実行されると、​**\[Was Reached (到達)\]**​ の状況が True になります。

- 構文: True

**\[Elapsed Time (経過時間)\]**​ は、​_ワークフロー_​が開始されてから ​_Checkpoint_​ に到達するまでにかかった時間です。

- 構文: \[ワークフロー開始からの時間 (秒)\]

## [](#関連情報)関連情報

- [Checkpoint Collection](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-checkpoint-collection)