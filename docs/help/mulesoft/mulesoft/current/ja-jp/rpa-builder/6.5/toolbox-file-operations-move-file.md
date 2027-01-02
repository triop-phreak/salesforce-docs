---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a57886f0df97104aac92c4434e5a08e6bb4d34725bc7581fdcf000378bc4c016
title: Move File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-file-operations-move-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations-move-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: faa8e0ba581e34487e761741f8d45c28ab73a6615ae0eef86f372633c7dce029
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Move File

この​_アクションステップ_​では、ディレクトリ間でファイルを移動します。移動するファイルを使用できなかったり、移動されたファイルが宛先フォルダーにすでに配置されていたりした場合、エラーメッセージによって​_ワークフロー_​が中断します。

## [](#プロパティ)プロパティ

**ファイル操作の設定:**

- **Create directory if it does not exist (ディレクトリが存在しない場合にディレクトリを作成)**​ このオプションが有効になっている場合、 Move File では、ディレクトリが存在しないときに、指定された相対ディレクトリまたは 指定されたパス全体を作成します。
- **Destination directory (宛先ディレクトリ)**​ 移動するファイルを保存する宛先ディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。
- **Directory path (ディレクトリパス)**\*​ 移動するファイルが配置されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。
- **File Name (ファイル名)**​ 移動するファイルの名前。
    
    この項目はプレースホルダーをサポートしていません。詳細については、​[「Path / file name / invalid characters (パス/ファイル名/無効な文字)」](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations#invalid-characters)​を参照してください。
- **Overwrite existing file (既存のファイルを上書き)**​ このオプションを使用すると、宛先フォルダーにある同じ名前の既存のファイルを上書きできます。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Directory path (ディレクトリパス)**\*​ 移動するファイルが配置されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。

**File Name (ファイル名)**​ 移動するファイルの名前をここに入力します。

## [](#アウトバウンド変数)アウトバウンド変数

**Destination directory (宛先ディレクトリ)**​ ​_Move File.Destination directory_​ 変数では、宛先ディレクトリへのパスが提供されます。

**IsMoved**​ ​_Move File.IsMoved_​ 変数は、ファイルが正常に移動されたかどうか (True/False) を示します。

**File name (ファイル名)**​ ​_Move File.File Name_​ 変数では、移動されたファイルの名前が提供されます。

**Directory path (ディレクトリパス)**​ ​_Move File.Directory Path_​ 変数では、読み取り元ディレクトリへのパスが提供されます。

## [](#ウィザード)ウィザード

- **Directory path (ディレクトリパス)**​ 移動するファイルへのパスを指定します。絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **File name (ファイル名)**​ 移動するファイルの名前を入力します。ワークフローからの変数を ​_\[File Name (ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **Destination directory (宛先ディレクトリ)**​ 移動するファイルの宛先パスを指定します。絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **Overwrite existing file (既存のファイルを上書き)**​ このオプションが有効になっていない場合、宛先ディレクトリに同じ名前のファイルがすでに存在すると、エラーメッセージによって​_ワークフロー_​が中断します。このオプションが有効になっていて、ファイルがすでに存在する場合、移動されたファイルによってファイルは置き換えられ、肯定応答はありません。