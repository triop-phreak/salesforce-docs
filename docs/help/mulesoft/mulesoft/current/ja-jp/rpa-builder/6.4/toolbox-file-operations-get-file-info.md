---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c97325322476ecd7e3de8a4476b2ea243f382d04efdd918355b60ea04f59ee3
title: Get File Info
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-file-operations-get-file-info.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-file-operations-get-file-info
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7b0a39fa1e2a03aacd4d00f62b27544277a9d638f23994ffe18c3c1d18ac936b
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Get File Info

_Get File Info_​ では、指定したパスにあるファイルの情報を取得します。 次の情報を取得できます: 作成日、変更日、オーナー、ファイルへの最終アクセス日。取得した情報は、その後の処理のために適切な変数に保存されます。日付は UTC (協定世界時) 形式 (yyyyMM-ddTHH:mm:ssZ) で戻されます.

## [](#プロパティ)プロパティ

**ファイル操作の設定**

- **Directory path (ディレクトリパス)**​ ファイルが保存されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。
- **File Name (ファイル名)**​ 情報が必要なファイルの名前をここに入力します。

プレースホルダーは許可されません。詳細は、​**「無効な文字」**​のセクションを参照してください。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Directory path (ディレクトリパス)**​ ファイルが保存されているディレクトリへのパスを入力します。絶対パスまたは相対パスを指定できます。相対パスを使用する場合、パスは ​_\[Base Path (ベースパス)\]_​ 変数に関連します。

**File Name (ファイル名)**​ 情報が必要なファイルの名前をここに入力します。

## [](#アウトバウンド変数)アウトバウンド変数

**File Size (ファイルサイズ)**​ ​_Get_​ ​_File Info.File Size_​ 変数では、ファイルのサイズが提供されます。

**Creation Date (作成日)**​ ​_Get_​ ​_File Info.Creation Date_​ 変数では、ファイルが作成された日付 (形式: yyyyMM-ddTHH:mm:ssZ) が提供されます。

**Modification Date (変更日)**​ ​_Get_​ ​_File Info.Modification Date_​ 変数では、ファイルの最終変更日 (形式: yyyyMM-ddTHH:mm:ssZ) が提供されます。

**Last Access Date (最終アクセス日)**​ ​_Get_​ ​_File Info.Last Access Date_​ 変数では、最終アクセス日 (形式: yyyyMM-ddTHH:mm:ssZ) が提供されます。

**File Owner (ファイルオーナー)**​ ​_Get_​ ​_File Info.File Owner_​ 変数では、ファイルのオーナーの名前が提供されます。

**File Name (ファイル名)**​ ​_Get_​ ​_File Info.File Name_​ 変数では、ファイルの名前が提供されます。

**Directory path (ディレクトリパス)**​ ​_Get_​ ​_File Info.Directory Path_​ 変数では、使用されたパスが提供されます。

## [](#ウィザード)ウィザード

- **Directory path (ディレクトリパス)**​ 情報が必要なファイルへのパスを指定します。絶対パスまたは ​_\[Base Path (ベースパス)\]_​ を基準とする相対パスを作成できます。 初期値は %​STWS\_BASEPATH​% です。既存のパスを選択します。 _ワークフロー_​からの変数を挿入して、パスを作成することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。

- **File name (ファイル名)**​ 情報が必要なファイルの名前をここに入力します。ワークフローからの変数を ​_\[File Name (ファイル名)\]_​ として挿入することもできます。これを行うには、ピンをクリックして、使用可能な変数のいずれかを選択します。