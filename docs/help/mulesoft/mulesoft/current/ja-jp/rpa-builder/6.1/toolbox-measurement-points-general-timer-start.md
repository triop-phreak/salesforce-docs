---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c73b542bb39dbdf7af3e429c9a439daed23ce89f7d985fa0b6538a6020b95ba
title: General Timer Start
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36b283279733491e2443312142d21fe4f2b2435e23b1181186a2c080e1471dfa
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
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

- [General Timer Stop](https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-measurement-points-general-timer-stop)