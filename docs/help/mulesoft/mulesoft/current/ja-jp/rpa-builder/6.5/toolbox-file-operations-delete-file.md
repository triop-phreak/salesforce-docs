---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 655a6f420778c0f42bc78abe142986224beb7189e47d58f92bdc1c91adf54c95
title: Delete File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-file-operations-delete-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations-delete-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d928d37139c5aa699cb638057385a4fcfccfc6327b8f858eb8e32e866a9e2d70
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Delete File

_Delete File_​ では、指定されたパスに配置されているファイルを削除します。このアクションステップを使用して、たとえば、​_ワークフロー_​内で生成されたファイルを削除します。削除するファイルが存在しない場合、このアクションステップではワークフローはエラーで​**終了しません**​。ただし、ファイルが存在しない場合にエラーメッセージを生成できるオプションがあります。

## [](#プロパティ)プロパティ

**ファイル操作の設定**

- **Directory path (ディレクトリパス)**​ ファイルの削除元のディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。
- **File Name (ファイル名)**​ 削除するファイルの名前。
    
    この項目はプレースホルダーをサポートしていません。詳細については、​[「Path / file name / invalid characters (パス/ファイル名/無効な文字)」](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations#invalid-characters)​を参照してください。
- **Force error if file does not exist (ファイルが存在しない場合にエラーを強制的に発生)**​ このオプションが有効になっている場合、削除するファイルが存在しないと、エラーメッセージによって​_ワークフロー_​が中断します。このオプションが有効になっておらず、ファイルが存在しない場合、​_ワークフロー_​は続行し、エラーメッセージは生成されません。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

- **Directory path (ディレクトリパス)**​ ファイルの削除元のディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。
- **File Name (ファイル名)**​ 削除するファイルの名前を入力します。

## [](#アウトバウンド変数)アウトバウンド変数

**IsDeleted**​ ​_Delete File.IsDeleted_​ 変数は、ファイルを削除できたかどうか (True/False) を示します。

**File Name (ファイル名)**​ ​_Delete File.File Name_​ 変数では、削除するファイルの名前が提供されます。

**Directory path (ディレクトリパス)**​ ​_Delete File.Directory Path_​ 変数では、使用されたパスが提供されます。

## [](#ウィザード)ウィザード

- **Directory path (ディレクトリパス)**​ 削除するファイルへのパスを指定します。 絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

- **File name (ファイル名)**​ 削除するファイルの名前を入力します。ワークフローからの変数を ​_\[File Name (ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **Force error if file does not exist (ファイルが存在しない場合にエラーを強制的に発生)**​ このオプションが有効になっている場合、削除するファイルが存在しないと、エラーメッセージによって​_ワークフロー_​が中断します。このオプションが有効になっておらず、ファイルが存在しない場合、​_ワークフロー_​は続行し、エラーメッセージは生成されません。