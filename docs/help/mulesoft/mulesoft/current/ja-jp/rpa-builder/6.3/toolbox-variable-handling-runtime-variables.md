---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9570a7db059553a086ea12f95204fde30e8895bd3ec85ca7c79749aa2f1aba94
title: Run Time Variables
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-variable-handling-runtime-variables.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-variable-handling-runtime-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6362b8feee17a8737e810331605ec78062c78789278444e0a49440d9d976701b
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Run Time Variables

_RunTime Variables_​ アクションステップでは、​_ワークフロー_​の実行時に完了した変数を使用できます。

次の変数を使用できます。

- **Project Name (プロジェクト名)**​ ​_ワークフロー_​プロジェクトの名前。
- **Project GUID (プロジェクト GUID)**​ ​_ワークフロー_​プロジェクトに属している GUID。
- **Run GUID (実行 GUID)**​ ​_ワークフロー_​の実行に関連する GUID (各実行で再生成される)。
- **Time (時刻)**​ 設定可能な形式の現地時間または UTC での実際の時刻。
- **Time (時刻)**​ 設定可能な形式の現地時間または UTC での実際の日付。
- **HostName (ホスト名)**​ ​_ホスト_​システムの名前。
- **UserName (ユーザー名)**​ ユーザーの名前。
- **Random (ランダム)**​ 設定可能な値の範囲を使用した正の乱数 (整数)。ワークフローが実行されるたびに異なる数値が生成されます。

_\[Random (ランダム)\]_​ 変数は整数値です。他のすべての変数は文字列変数です。

_RunTime Variables_​ アクションステップをデバッグすることはできません。そのため、このアクションステップのデバッグ機能は RPA Builder でオフに切り替えられます。 つまり、​_RunTime Variables_​ アクションステップのブレークポイントを設定することはできなくなりました。

## [](#プロパティ)プロパティ

**Write RunTime Variables to Logfile (RunTime 変数をログファイルに書き込む)**​ このオプションを有効にすると、RunTime 変数が Stc ログファイルに書き込まれます。

## [](#アウトバウンド変数)アウトバウンド変数

**RunTime Variables.\[​_RunTime_​ 変数の名前\]**​ ​_RunTime_​ 変数のコンテンツ。

## [](#ウィザード)ウィザード

_\[RunTime Variables Action Step (RunTime Variables アクションステップ)\]_​ ウィザードは、変数を以降のすべてのトランザクションで使用できるようにするかどうかを指定するために使用されます (​_\[Make Variables available in all further Transactions (以降のすべてのトランザクションで変数を使用可能にする)\]_​ チェックボックス)。まず、追加する変数のデータ型を選択します (​_\[Add new RunTime Variable (新しい RunTime 変数を追加)\]_​ コンボボックス)。

不要になった変数を削除するには ​_\[Delete (削除)\]_​ ボタンを使用します。

ウィザードの ​_\[Sample Data (サンプルデータ)\]_​ にリストされた値がローカルテストで使用されます。​_ワークフロー_​が​_ボット_​によって完了された場合、値はランタイムごとに再決定されます。

続いて、生成される変数に名前を付け、ドロップダウンの ​_\[Settings (設定)\]_​ メニューを使用して必要な設定を実行します。