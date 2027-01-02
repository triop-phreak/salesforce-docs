---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94b28410445aee19095100124d71a76d3c0cb12fda2d299d5a7075dd113e9d58
title: Delete Folder
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-folder-operations-delete-folder.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations-delete-folder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20fcc9d8c416638a45f688ddbd93756d2c1d8681e032076ed7482ccc1f2879a8
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Delete Folder

このアクションステップを使用して、フォルダーとその内容を削除します。

## [](#プロパティ)プロパティ

- **Common (共通)**​
    
    詳細は、​[「共通プロパティ」](https://docs.mulesoft.com/jp/rpa-builder/6.5/common-properties)​を参照してください。
- **Folder Operations Settings (フォルダー操作設定)**​
    
    - **Directory Path (ディレクトリパス)**​
        
        削除するフォルダーを含むディレクトリへのパス。
    - **Force error if folder does not exist (フォルダーが存在しない場合にエラーを強制的に発生)**​
        
        フォルダーが存在しない場合には、ワークフローをエラー状態にして実行を停止します。
    - **Only delete if folder is empty (フォルダーが空の場合にのみ削除)**​
        
        フォルダーが存在していても空ではない場合には、ワークフローをエラー状態にして実行を停止します。

## [](#インバウンド変数)インバウンド変数

- **Force error if folder does not exist (フォルダーが存在しない場合にエラーを強制的に発生)**​
- **Only delete if folder is empty (フォルダーが空の場合にのみ削除)**​
- **Directory Path (ディレクトリパス)**​

## [](#アウトバウンド変数)アウトバウンド変数

- **Directory Path (ディレクトリパス)**

## [](#関連情報)関連情報

- [フォルダー操作](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-folder-operations)