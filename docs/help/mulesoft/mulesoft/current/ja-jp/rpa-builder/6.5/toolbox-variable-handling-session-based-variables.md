---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89b3f8c5c39a3a15c0d58718fdc4b73c90b11c28d8b294ed913e17f56089ba1f
title: Session Based Variables
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-variable-handling-session-based-variables.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-session-based-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0b3971061ba8c9a4a776fe0aa1b78fdc945d2375e9b866b720366cad2b2060a
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Session Based Variables

Session Based Variables を使用すると、同じセッションで実行されるすべてのワークフローで変数を共有できます。

以下の型のセッション変数を定義できます。

- Alphanumeric (英数字)
- Integer (整数)
- Floating-point (浮動小数点)
- Boolean (ブール)
- Array (配列)
- User account (ユーザーアカウント)
- Web Session ID (Web セッション ID)

Set Variable アクションステップと Set Array Variable アクションステップを使用して、ワークフローの後の時点で初期変数値を新しい値で上書きします。

ワークフローには Session Based Variables のインスタンスを 1 つだけ含めることができます。また、\[Workflow Initialization (ワークフローの初期化)\] セクションに配置する必要があります。

## [](#プロパティ)プロパティ

[共通のプロパティ](https://docs.mulesoft.com/jp/rpa-builder/6.5/common-properties)を参照してください。

## [](#インバウンド変数)インバウンド変数

このアクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

すべての Session Based Variables はアウトバウンド変数です。変数は、​_Session Based Variables.<変数の名前>_​ の形式で指定します。

Session Based Variables は、この型の変数をサポートするアクションステップでのみ、変数のマッピングに表示されます。

## [](#ウィザード)ウィザード

新しい変数を作成する手順は、次のとおりです。

1. **\[Add new parameter(新規パラメーターの追加)\]**​ をクリックします。
2. 作成する変数の型を選択します。
3. 変数の名前、説明、値を入力します。
4. **\[OK\]**​ をクリックします。

変数を削除するには、​**\[Delete Variable (変数を削除)\]**​ (​![2%](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/delete-icon.png) ボタン\]​) ボタンをクリックします。

## [](#関連情報)関連情報

- [Workflow Based Variables](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-workflow-based-variables)
- [Set Variable](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-set-variable)
- [Set Array Variable](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-set-array-variable)