---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a75b52bce33a347f1a1d7fc1ca3f0c1e1b920c038d786997b6fdf64b268f724
title: General Timer Start
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c22acadee0727a0ffd8fc9d732ff4d3881828e560f30f220e3164ad613ebf66c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# General Timer Start

_一般タイマー_​は​_トランザクション_​全体を測定するために使用されます。

まず、実行時間の測定の対象である ​_\[Transaction (トランザクション)\]_​ 要素の近くに ​_\[Start Timer (開始タイマー)\]_​ と ​_\[Stop Timer (停止タイマー)\]_​ を配置します。

_一般タイマー_​は​_測定ポイント_​として有効では​**ない**​ため、​_データソース_​にリンクできません。

## [](#プロパティ)プロパティ

- **Timer name (タイマー名)**
    
    出力ファイルに書き込む名前。

## [](#インバウンド変数)インバウンド変数

_General Timer Start_​ アクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

_General Timer Start_​ アクションステップには、アウトバウンド変数はありません。

## [](#関連情報)関連情報

- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-measurement-points-general-timer-stop)