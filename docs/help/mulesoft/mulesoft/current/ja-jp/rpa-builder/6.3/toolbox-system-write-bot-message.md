---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02acf12865e3c923defa1ad21998180187d9a086b881745455e3e85239d5a959
title: Write Bot Message
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-system-write-bot-message.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-system-write-bot-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78fbdfbd7e5921c2c1c44b3a81160d2d2aacb55ada5e57f9bac73b0ba4f4b7b7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Write Bot Message

Write Bot Message アクションステップを使用して、失敗した各実行後に RPA Bot が生成する結果メッセージを充実させます。実行に失敗した場合、このメッセージは RPA Manager の ​**\[プロセス管理\]**​ ビューの ​**\[実行結果\]**​ セクションに表示されます。

## [](#プロパティ)プロパティ

- **Bot message (ボットメッセージ)**​
    
    メッセージで記述するテキスト。
- **Overwrite message (メッセージを上書き)**​
    
    **\[実行結果\]**​ に表示される前のメッセージを上書きするにはこのオプションをオンにします。

## [](#インバウンド変数)インバウンド変数

- **Bot message (ボットメッセージ)**​
    
    メッセージで記述するテキスト。

## [](#アウトバウンド変数)アウトバウンド変数

このアクションステップには、アウトバウンド変数はありません。

## [](#関連情報)関連情報

[RPA Manager: 実行結果を表示する](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#view-run-results)​