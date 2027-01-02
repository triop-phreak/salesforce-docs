---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 25c30c27a29f69ae31d7d65099f667f04d7036d5016dc7f9efeffcddc32a22a9
title: General Timer Start
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2aa6dc93153504817b235a7c15583e26745c21574ed0af3528d02ead0149de7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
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

- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-measurement-points-general-timer-stop)