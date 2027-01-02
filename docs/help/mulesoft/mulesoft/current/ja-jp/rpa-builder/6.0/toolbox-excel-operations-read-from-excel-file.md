---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7878be4f1be501ffaf2ee5e5bfe3557bf4245177af480910e2698f6681b24ed3
title: Read from Excel File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-excel-operations-read-from-excel-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-excel-operations-read-from-excel-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 524e341b450c8882d0f9c93e5e7a7192391e674fbd2ff17e6db9e006f6139cfe
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# Read from Excel File

_Read from Excel File_​ アクションステップを使用して、Excel ファイルのコンテンツを読み取ります。結果は文字列または配列として保存され、これを後続のアクションステップのアウトバウンド変数として使用できます。

_Read from Excel File_​ アクションステップは、Excel Session 内でのみ使用できます。​[Excel Session](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-excel-operations-excel-session)​ でソースファイルを指定します。

## [](#プロパティ)プロパティ

**Excel Operation Settings (Excel 操作設定)**

- **Column (列)**​ 読み取る列を入力します。この項目には文字または数値を入力できます。数値を入力する場合、これは Excel ファイルの列の番号に対応します。
    
    - 例: 列 A に対して A と入力する代わりに列 A には 1、列 B には 2 (文字 B の代わり)、以降同様に入力できます。
- **Range (範囲)**​ (ドロップダウン選択、デフォルト: \[Cell (セル)\]) 3 個の異なるモードを使用できます。
    
    - **Cell (セル)**​ 特定のセルからテキストを読み取ります。結果は文字列として出力されます。
    - **Row (行)**​ 完全な行からテキストを読み取ります。結果は配列として出力されます。
    - **Column (列)**​ 完全な列からテキストを読み取ります。結果は配列として出力されます。
- **Row (行)**​ 読み取る必要があるセルまたは行番号を入力します。
- **Sheet name (シート名)**​ スプレッドシートの名前。​[ウィザード](#ウィザード)​とは異なり、プロパティでは名前のみを直接入力できます。

## [](#インバウンド変数)インバウンド変数

**Sheet name (シート名)**​ スプレッドシートの名前。

**Column (列)**​ 読み取る列を入力します。この項目には文字または数値を入力できます。数値を入力する場合、これは Excel ファイルの列の番号に対応します。

**Row (行)**​ 読み取る必要があるセルまたは行番号を入力します。

## [](#アウトバウンド変数)アウトバウンド変数

**Read from Excel File.Result**​ この変数は文字列として出力されます。結果は、​_\[Cell (セル)\]_​ モードを選択した場合のみ表示されます。

_\[Row (行)\]_​ または ​_\[Column (列)\]_​ モードを選択した場合、エラーメッセージが表示され、ワークフローは実行できません。

**Read from Excel File.ResultAsArray**​ モードとして \[Column (列)\] または \[Row (行)\] を選択した場合、この変数は配列として出力されます。

**Read from Excel File.HasContent**​ (Bool (ブール)) これは、特定のセル、行、または列にコンテンツがあるかどうかを確認する方法です。コンテンツがある場合、結果は ​_True_​ になり、コンテンツがない場合、結果は ​_False_​ になります。行または列の場合、1 つのセルのみに入力されていると、結果は ​_True_​ になります。

## [](#ウィザード)ウィザード

**\[Sheet name (シート名)\]**​ 項目は、テキストを読み取るスプレッドシートを選択する場合に使用します。入力項目に直接入力するか、既存のシートをドロップダウンリストから選択するか、ピン変数に接続することができます。ドロップダウンリストには、Excel ファイル内に保存されているすべてのシートが含まれます。

**\[Excel Mode (Excel モード)\]**​ では、セル、行、列全体のいずれを読み取るかをドロップダウンリストで指定します。文字または数値を値として入力するか、ピン変数に接続することができます。