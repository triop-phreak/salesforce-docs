---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8717753ba72d44b4916e60fcbdd88cb24f567e8a075fcd3a674e33d65e3ff33f
title: ユーザータスクの処理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/myrpa-handle.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/myrpa-handle
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8cfe2d511f0a9fa067b54d0111e9ec4c8ab20653b77d203aa64c07473af59226
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ユーザータスクの処理

ユーザータスクはプロセスモデルの要素であり、ボットによる完全な自動処理はできず、人間の手による介入が必要です。

ユーザータスクの例としては、自動的に読み取ることができないデータの入力や、人間による確認が法的に義務付けられている決定事項の確認などがあります。

プロセスの実行中にボットがユーザータスクに遭遇すると、割り当てられているすべてのユーザーにタスクが表示されます。従業員がユーザータスクを完了すると、ボットは自動的に作業を再開し、次のプロセスステップに進みます。

## [](#始める前に)始める前に

- ユーザータスクは RPA Builder で設定され、プロセスの実行中に表示されます。
- ユーザーの割り当ては、ユーザーがプロセス実行設定を作成するときに行われます。

## [](#ユーザータスクの要求)ユーザータスクの要求

ユーザータスクを自分で処理するために予約するように要求できます。要求されたユーザータスクは、​**\[My User Tasks (私のユーザータスク)\]**​ ビューの個人タスクリストに移動します。

1. **My RPA**​ モジュールの ​**\[チームタスク\]**​ ビューで、処理するタスクの行にある ​**\[タスクを要求\]**​ をクリックします。

## [](#ユーザータスクの処理)ユーザータスクの処理

ユーザータスクを開いて、データを確認または変更することで処理を続行させます。タスクを完了すると、ボットが処理を再開します。

1. **My RPA**​ モジュールの ​**\[私のユーザータスク\]**​ ビューで、処理したいタスクの行にある ​**\[タスクを開く\]**​ をクリックします。
2. データを確認します。
3. 必要に応じてデータを入力または変更します。
4. **\[Finish (完了)\]**​ をクリックします。