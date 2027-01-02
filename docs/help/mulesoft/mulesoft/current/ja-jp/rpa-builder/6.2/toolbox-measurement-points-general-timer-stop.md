---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c22f562aa76718f109d749e79f36684ee311b7d1d6a99f0ae121a651377bc7d
title: General Timer Stop
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-stop.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-stop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40411946a91ccb048edff1968a41f790e6273a6a4c507d7421753dc705a3b6f6
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# General Timer Stop

_一般タイマー_​は​_トランザクション_​全体を測定するために使用されます。

まず、実行時間の測定の対象である ​_\[Transaction (トランザクション)\]_​ 要素の近くに ​_\[Start Timer (開始タイマー)\]_​ と ​_\[Stop Timer (停止タイマー)\]_​ を配置します。

_一般タイマー_​は​_測定ポイント_​として有効では​**ない**​ため、​_データソース_​にリンクできません。

## [](#プロパティ)プロパティ

- **Timer name (タイマー名)**
    
    出力ファイルに書き込む名前。

## [](#インバウンド変数)インバウンド変数

_General Timer Stop_​ アクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

_General Timer Stop_​ アクションステップには、アウトバウンド変数はありません。

## [](#関連情報)関連情報

- [General Timer Start](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-start)