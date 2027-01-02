---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f08809caea3920d2cec77ece875353392e95dfdf93cd07216bfbfd7403bfe70
title: Copy Folder
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-folder-operations-copy-folder.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations-copy-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3d8ced325e578b98071b5c65f0d1e0048bcabe81fcafe983b748d4176ebee5d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Copy Folder

ソースフォルダーを対象フォルダーにコピーします。

## [](#プロパティ)プロパティ

- **Common (共通)**​
    
    詳細は、​[「共通プロパティ」](https://docs.mulesoft.com/jp/rpa-builder/6.5/common-properties)​を参照してください。
- **Folder Operations Settings (フォルダー操作設定)**​
    
    - **Copy empty subfolders (空のサブフォルダーのコピー)**​
        
        空のサブフォルダーをコピーするかどうかを決定します。
    - **Copy subfolders (サブフォルダーのコピー)**​
        
        すべてのサブフォルダーとそれらの中にあるファイルをコピーするかどうかを決定します。
    - **Destination Directory Path (宛先ディレクトリパス)**​
        
        ソースフォルダーをコピーする宛先となるディレクトリへのパス。
    - **Directory Path (ディレクトリパス)**​
        
        コピーするフォルダーを含むディレクトリへのパス。
    - **Duplicates file handling (重複ファイルの処理)**​
        
        コピー中に重複するファイルを見つけた場合のワークフローの動作を決定します。選択可能なオプションは、​**\[Overwrite files (ファイルを上書き)\]**​、​**\[Skip files (ファイルをスキップ)\]**​、​**\[Force error (エラーを強制的に発生)\]**​ です。
    - **Filter files (ファイルの絞り込み)**
        
        ワイルドカードを使用して、コピーするファイルを指定するための検索条件を定義します。デフォルトでは (​`\​**.**`​) に設定されており、すべてのファイルが選択されます。

## [](#インバウンド変数)インバウンド変数

- **Destination Directory Path (宛先ディレクトリパス)**
- **Filter files (ファイルの絞り込み)**
- **Copy subfolders (サブフォルダーのコピー)**​
- **Copy empty subfolders (空のサブフォルダーのコピー)**
- **Directory Path (ディレクトリパス)**​

## [](#アウトバウンド変数)アウトバウンド変数

- **Is Copied (コピーする)**​
- **Source Directory Path (ソースディレクトリパス)**
- **Destination Directory Path (宛先ディレクトリパス)**

## [](#関連情報)関連情報

- [フォルダー操作](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations)