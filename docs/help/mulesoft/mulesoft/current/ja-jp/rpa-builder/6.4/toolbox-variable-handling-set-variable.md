---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63a5257d0ac1d5c06a47d28acde4f8bedd89c3d83007be39e1b82ef18a65e9a7
title: Set Variable
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-variable-handling-set-variable.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-variable-handling-set-variable
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dffe64db62ed95f88caa67d36918f4d2e7587abc77511004e98be3c7a031907f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Set Variable

_Set Variable_​ アクションステップでは、新しい値を変数に割り当てます。新しい値を直接入力することも、別の​_アクションステップ_​の入力変数など、同じデータ型の既存の変数を使用することもできます。1 つの変数に別の変数のコンテンツを入力するには、変数が同じデータ型である必要があります。たとえば、type:Text の変数には type:Text の別の変数しか入力できません。データ型が同じになるように、この​_アクションステップ_​は複数のフェーズで設定する必要があります (下記のウィザードのステップごとの手順を参照)。変数のデータ型の検証は、​_アクションステップ_​の起動時に実行されます。

_BasePath_​ からの変数は ​_Set Variable_​ アクションステップを使用して変更​**できません**​。変更しようとすると、エラーメッセージが生成されます。

変数への変更は ​_\[Workflow Run Results (ワークフロー実行結果)\]_​ に記録されます。ログには、変数の以前の値と新しい値の両方が記録されます。16 文字を超える変数値は短縮形式で表示されます。

## [](#プロパティ)プロパティ

**Common (共通)**

- **New value (新しい値)**​ 変更する変数の新しい値を入力します。この項目は、新しい値を手動で入力する場合のみ表示されます。新しい値が別の変数に基づく場合、この項目は表示されません。

すべてのアクションステップで同じである他のプロパティについては、セクション 2.2 で説明しています。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#ウィザード)ウィザード

- **Variable (変数)**​ この項目には、​_\[Value (値)\]_​ と変数のデータ型で上書きされる変数が表示されます。\[No Variable is mapped… (マップされる変数がありません…)\] と表示された場合は、​_Mappings Editor_​ を使用して設定された変数がないことを示しています (この場合、下記のステップごとの手順で説明しているように作業を進める)。
- **New value (新しい値)**​ 変更する変数の新しい値を入力します。ワークフローから変数を挿入することもできます。

_BasePath_​ からの変数は ​_Set Variable_​ アクションステップを使用して変更​**できません**​。変更しようとすると、エラーメッセージが生成されます。

## [](#ステップごとの変数の設定手順)ステップごとの変数の設定手順

1. _\[Set Variable\]_​ アクションステップをワークフローの目的の位置にドラッグします。
2. _Set Variable_​ ウィザードを開きます。
3. 変更する変数の新しい値を ​_\[Value (値)\]_​ 項目に入力します。 _\[Workflow (ワークフロー)\]_​ から変数を挿入することもできます。これを実行するには、\[Pin (固定)\] ボタンをクリックして使用可能な変数のいずれかを選択します。
4. _\[Workflow (ワークフロー)\]_​ で ​_Set Variable_​ アクションステップのピンをクリックします。
5. \[Edit Variable Mappings for … (次の変数マッピングを編集…)\] ダイアログで、変更する変数を \[Variable (変数)\] ドロップダウンメニューから選択します。ドロップダウンニューには、同じデータ型の変数のみが表示されます。  
    \[New value (新しい値)\] ドロップダウンメニューを使用して、新しい変数を別の変数の値に設定します。このメニューにも、同じデータ型の変数のみが表示されます。ウィザードで指定された値を使用するには、ドロップダウンメニューで \[<None> (<なし>)\] オプションをそのままにしておきます。  
    \[OK\] をクリックして選択を確定します。
6. _Set Variable_​ アクションステップのピンが赤色で表示されるようになります。
7. 追加確認として、​_Set Variable_​ ウィザードを開きます。\[Variable (変数)\] 項目に、変更する変数が表示され、その後に括弧で囲まれたデータ型が表示されます。