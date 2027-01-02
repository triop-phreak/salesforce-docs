---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77d3a8342cb89f0fbf500f4b2f356b984798b0bcfac8f590c79fee3f7faefa59
title: File Check
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-file-operations-file-check.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-file-operations-file-check
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 22f1657467a9afed639165b0854f9933f77388282c7f10527193112d0c1409c3
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# File Check

_File Check_​ アクションステップでは、ファイルが存在するかどうかを確認できます。​_File Check.Check Succeeded_​ 変数を使用して結果を評価してワークフローの後のフェーズで使用できます。

注意: プロセスが開始される前に、指定した ​_\[Directory Path (ディレクトリパス)\]_​ が ​_\[Allowed Paths (許可されたパス)\]_​ に対して確認されます。アクションステップで指定した ​_\[Directory Path (ディレクトリパス)\]_​ が許可されない場合、ワークフローはキャンセルされ、エラーメッセージが表示されます。

## [](#プロパティ)プロパティ

**ファイル操作の設定**

- **\[Directory path (ディレクトリパス)\]**​ ファイルを検索するディレクトリへのパス。絶対パスまたは相対パスのいずれかのパスを入力できます。相対パスとしてパスを入力した場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数を参照します。
- **\[File Check mode (ファイル確認モード)\]**​ ここでは、検索の対象を指定できます。つまり、ファイルが存在するかどうかです。
    
    - **File exists (ファイルが存在)**​ (デフォルト) このモードを選択した場合、アクションステップではファイルが存在するかどうかを確認します。存在しない場合、ワークフローが中断し、エラーメッセージが表示されます。
    - **File not exists (ファイルが存在しない)**​ ここでは、ファイルが​**存在しない**​ことを確認するためのチェックが実行されます。存在する場合、ワークフローが中断し、エラーメッセージが表示されます。
- **\[File Name (ファイル名)\]**​ ここでは、検索しているファイルの名前を入力できます。

プレースホルダーは許可されません。詳細は、​**「無効な文字」**​のセクションを参照してください。

## [](#インバウンド変数)インバウンド変数

**\[Directory path (ディレクトリパス)\]**​ ファイルを検索するディレクトリへのパス。絶対パスまたは相対パスのいずれかのパスを入力できます。相対パスとしてパスを入力した場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数を参照します。

**\[File Name (ファイル名)\]**​ ここでは、検索しているファイルの名前を入力できます。

## [](#アウトバウンド変数)アウトバウンド変数

**Check Succeeded (確認成功)**​ この変数は、確認が成功したかどうか (True/False) を示します。

**File Name (ファイル名)**​ 検索するファイルの名前を提供します。

**Directory Path (ディレクトリパス)**​ 使用されたパスを提供します。

## [](#ウィザード)ウィザード

検索するファイルへのパスを定義します。絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 ワークフローからの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

**\[File name (ファイル名)\]**​ 項目で、検索するファイルの名前を入力します。ワークフローからの変数を使用して、​_\[File Name (ファイル名)\]_​ を挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。次に、​**\[Check mode (確認モード)\]**​ を使用して、検索の対象である結果を定義します。