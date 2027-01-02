---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 622420be5f11f456055307bb091bf1d87bc00b4cb6ca1af73b52e67a11f2433c
title: Write Bot Message
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-system-write-bot-message.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-system-write-bot-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f16c4665a4920aaa8e3d57ddb58bd6007d3b71fb8f6f4045bcfe7f2faf61a6f1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Write Bot Message

Write Bot Message アクションステップを使用して、失敗した各実行後に RPA Bot が生成する結果メッセージを充実させます。実行に失敗した場合、このメッセージは RPA Manager の ​**\[プロセス管理\]**​ ビューの ​**\[実行結果\]**​ セクションに表示されます。

## [](#properties-プロパティ)Properties (プロパティ)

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