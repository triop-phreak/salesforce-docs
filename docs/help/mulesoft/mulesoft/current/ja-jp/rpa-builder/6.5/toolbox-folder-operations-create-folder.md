---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 987683f5b879ab78e3826082770a17c7fb915d5642296b9c58328c8316f6cc4e
title: Create Folder
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-folder-operations-create-folder.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations-create-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 233bcec8f3969016dc5a2abad5cfa9f15fbefc4960d169513bc0d573e274c9fa
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Create Folder

このアクションステップを使用して、指定したディレクトリパスに空のフォルダーを作成します。

## [](#プロパティ)プロパティ

- **Common (共通)**​
    
    詳細は、​[「共通プロパティ」](https://docs.mulesoft.com/jp/rpa-builder/6.5/common-properties)​を参照してください。
- **Folder Operations Settings (フォルダー操作設定)**​
    
    - **Directory Path (ディレクトリパス)**​
        
        フォルダーを作成するディレクトリへのパス。
    - **Force error if folder exists (フォルダーが存在する場合にエラーを強制的に発生)**​
        
        フォルダーがすでに存在する場合には、ワークフローをエラー状態にして実行を停止します。

## [](#インバウンド変数)インバウンド変数

- **Force error if folder exists (フォルダーが存在する場合にエラーを強制的に発生)**​
- **Directory Path (ディレクトリパス)**​

## [](#アウトバウンド変数)アウトバウンド変数

- **Directory Path (ディレクトリパス)**​
- **IsCreated**​

## [](#関連情報)関連情報

- [フォルダー操作](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations)