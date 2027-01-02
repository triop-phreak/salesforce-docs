---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df797c6fd03ce50ef382bdee1ef180a764898c7a36706ec1ae8e209b4ef66893
title: Write to Text File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-file-operations-write-to-text-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations-write-to-text-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ed49b18b4ff9ea2aa1e5709dd76df6cce1cdef3b41e4daf3b3e99a637d686bc2
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Write to Text File

_Write to Text File_​ では、唯一サポートされるファイル形式 ​`.txt`​ を使用して、テキストをプレーンテキストファイルに書き込みます。​_Write to Text File_​ でファイルの既存のテキストを上書きするのか、新しいファイルを作成するのかを指定できます。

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
- **Encoding (エンコード)**​ ファイルの書き込みで使用するエンコード。日本語をサポートする Shift-JIS と EUC-JP が含まれています。必要なエンコードタイプがリストにない場合は、有効なエンコードタイプを指定してください。