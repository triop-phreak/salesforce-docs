---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: edf91703613bd4df55e769b28a44315bf7817ff33874b0469a04bb22bd51600a
title: Write to Text File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-file-operations-write-to-text-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-file-operations-write-to-text-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52d348ba902f8148b453b986665da2b0008075ee8fcbbee4b3a8ff70b003bdca
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# Write to Text File

_Write to Text File_​ では、テキストをテキストファイルに書き込みます。新しいテキストで既存のテキストを上書きする必要があることを指定するオプションがあります。新しいファイルを作成する必要があることを指定するオプションがあります。

## [](#プロパティ)プロパティ

**ファイル操作の設定:**

- **Add new line (改行を追加)**​ 新しいテキストの後に改行を追加する必要があるかどうかをここで指定します。
- **Create if file does not exist (ファイルが存在しない場合に作成)**​ 指定したファイルが存在しない場合に新しいファイルを作成する必要があるかどうかをここで指定します。このオプションを使用すると、ファイルが存在しない場合に​_ワークフロー_​がエラーメッセージによって終了することを回避できます。
- **Directory path (ディレクトリパス)**​ 書き込むファイルが保存されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数を基準とする相対的な保存場所を参照します。
- **File name (ファイル名)**​ 書き込むファイルの名前を入力します。
- **Overwrite file content (ファイルのコンテンツを上書き)**​ 書き込む前に宛先ファイルのコンテンツ全体を削除するかどうかをここで指定します。指定したファイルに、書き込むテキストのみを含める必要がある場合、このオプションを使用できます。このオプションを選択しない場合、新しいテキストは既存のテキストの末尾に付加されます。
- **Text to write (書き込むテキスト)**​ 書き込むテキストをここで指定します。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Directory path (ディレクトリパス)**​ 書き込むファイルが保存されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数を基準とする相対的な保存場所を参照します。

**File name (ファイル名)**​ 書き込むファイルの名前を入力します。

**Text to write (書き込むテキスト)**​ 書き込むテキストをここで指定します。

## [](#アウトバウンド変数)アウトバウンド変数

**Text to write (書き込むテキスト)**​ ​_Write to Text File.Text to write_​ では、書き込むテキストが提供されます。

**IsWritten**​ ​_Write to Text File.IsWritten_​ 変数は、テキストをファイルに書き込むことができたかどうか (True/False) を示します。

**File name (ファイル名)**​ ​_Write to Text File.File Name_​ 変数では、書き込むファイルの名前が提供されます。

**Directory path (ディレクトリパス)**​ ​_Write to Text File.Directory Path_​ 変数では、使用されたパスが提供されます。

## [](#ウィザード)ウィザード

- **Directory path (ディレクトリパス)**​ 書き込むファイルへのパスをここで指定します。絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

- **File name (ファイル名)**​ 書き込むファイルの名前を入力します。ワークフローからの変数を ​_\[File Name (ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **Text to write (書き込むテキスト)**​ 書き込むテキストを入力します。ワークフローからの変数を ​_\[Text to write (書き込むテキスト)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。
- **Overwrite content with text (コンテンツをテキストで上書き)**​ 書き込む前に宛先ファイルのコンテンツ全体を削除するかどうかをここで指定します。指定したファイルに、書き込むテキストのみを含める必要がある場合、このオプションを使用できます。このオプションを選択しない場合、新しいテキストは既存のテキストの末尾に付加されます。
- **Add a new line after text (テキストの後に改行を追加)**​ 新しいテキストの後に改行を追加する必要があるかどうかをここで指定します。
- **Create file if it does not exist (ファイルが存在しない場合にファイルを作成)**​ このオプションでは、指定したファイルが存在しない場合に新しいファイルを作成する必要があるかどうかを決定します。このオプションを使用すると、ファイルが存在しない場合に​_ワークフロー_​がエラーメッセージによって終了することを回避できます。