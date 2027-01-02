---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ebe2a0771e5592e26cfdba63d61bb7253ed7fd79d709811a3b348a669fb16fe
title: General Timer Start
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cf237e9ba52861b7c530a24688ba76cde685545a0862143d268a47e3d3399d2d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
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

- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-measurement-points-general-timer-stop)