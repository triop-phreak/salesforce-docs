---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c6960a5225fc0a2e98d14a3a00d6d776f7a21a815c19694ffba40ef3a46c550f
title: Save Excel File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-excel-operations-save-excel-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-excel-operations-save-excel-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cec34562b9594067b94aaeed7b98f16b63d365803e4fff1d474083c240f4317
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Save Excel File

Save Excel File アクションステップを使用して、Excel Session で行った Excel ファイルへの変更を、実行中のどの時点でも保存することができます。たとえば、ループ処理後に Excel ファイルを保存しておけば、未知のエラーでワークフローの実行が停止した場合でもデータ損失を防ぐことができます。Excel Session は、実行終了時にファイルを自動的に保存します。

Save Excel File アクションステップは、Excel Session 内でのみ機能します。​[Excel Session](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-excel-operations-excel-session)​ で変更するファイルを指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">Excel Session が参照のみモードでファイルを開いている場合、Excel ファイルを保存することはできません。</td></tr></tbody></table>

## [](#プロパティ)プロパティ

このアクションステップに固有のプロパティはありません。すべてのアクションステップに共通するプロパティのリストについては、[共通のプロパティ](https://docs.mulesoft.com/jp/rpa-builder/6.5/common-properties)を参照してください。

## [](#インバウンド変数)インバウンド変数

Save Excel File にはインバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

- **Success (成功)**​ (Bool (ブール))
    
    ファイルの保存が成功したかどうかを確認します。操作に失敗した場合 (​`false`​)、ワークフローの実行状態は Error (エラー) に設定されます。

## [](#関連情報)関連情報

- [Excel Operations](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-excel-operations)