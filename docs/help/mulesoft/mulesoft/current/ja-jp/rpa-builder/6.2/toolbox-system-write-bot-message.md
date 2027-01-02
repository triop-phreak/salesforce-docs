---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fabb9fdf622a9ab3005d4048e7f54ee311492621c7c52e7132e2129280929812
title: Write Bot Message
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-system-write-bot-message.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-system-write-bot-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 245ecfd5bf619496c21e8f0514d239fda028ec42fea918762028b820e54848dd
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Write Bot Message

**Write Bot Message**​ アクションステップを使用して、各実行後に RPA Bot が生成する結果メッセージを充実させます。このメッセージは、RPA Manager の ​**Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューの ​**\[実行結果\]**​ セクションと、​**Bot Management**​ モジュールの ​**\[プロセス実行統計\]**​ ビューに表示されます。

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

- [RPA Manager: 実行結果を表示する](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#view-run-results)
- [RPA Manager: ボットのトラブルシューティング](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-troubleshoot#view-the-bot-log-messages)