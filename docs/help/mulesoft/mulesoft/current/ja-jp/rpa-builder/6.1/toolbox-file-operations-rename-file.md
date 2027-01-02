---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81820ebd78ca97164f4fa739b99390b7a694eb99e960907331f44221820d28a1
title: Rename File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-file-operations-rename-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-file-operations-rename-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ceea29d61caee6292a211ad50af07d21ae014e3aa3071f48446e446392ca82c7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Rename File

このアクションステップでは、ファイルを名前変更します。名前変更されたファイルが宛先フォルダーにすでに存在する場合、ワークフローが中断してエラーメッセージが表示されます。

## [](#プロパティ)プロパティ

**ファイル操作の設定:**

- **Directory path (ディレクトリパス)**​ 名前変更するファイルが配置されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは \[Base Path (ベースパス)\] 変数に関連します。
- **File Name (ファイル名)**​ 名前変更するファイルの名前をここに入力します。
- **New File Name (新規ファイル名)**​ 名前変更するファイルの新しい名前をここに入力します。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Directory path (ディレクトリパス)**​ 名前変更するファイルが配置されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは \[Base Path (ベースパス)\] 変数に関連します。

**File Name (ファイル名)**​ 名前変更するファイルの名前をここに入力します。

**New File Name (新規ファイル名)**​ 名前変更するファイルの新しい名前をここに入力します。

## [](#アウトバウンド変数)アウトバウンド変数

**IsRenamed**​ ​_Rename File.IsRenamed_​ 変数は、ファイルを名前変更できたかどうか (True/False) を示します。

**New File Name (新規ファイル名)**​ ​_Rename File.New file Name_​ では、ファイルの新しい名前が提供されます。

**File name (ファイル名)**​ ​_Rename File.File Name_​ 変数では、名前変更するファイルの名前が提供されます。

**Directory path (ディレクトリパス)**​ ​_Rename File.Directory Path_​ 変数では、使用されたパスが提供されます。

## [](#ウィザード)ウィザード

- **Directory path (ディレクトリパス)**​ 名前変更するファイルへのパスを指定します。 絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

- **File name (ファイル名)**​ 名前変更するファイルの名前をここに入力します。ワークフローからの変数を ​_\[File Name (ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **New File Name (新規ファイル名)**​ ファイルの新しい名前をここに入力します。ワークフローからの変数を ​_\[New file name (新規ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。