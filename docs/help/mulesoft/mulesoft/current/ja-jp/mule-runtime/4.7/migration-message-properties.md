---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da52db50a69e779d5119684e6fb7225feb1ef71531900e888a6033d58a23b03a
title: メッセージプロパティの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/migration-message-properties.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-message-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ae4254e81c1a795a4206abae791c3b25f130fba8406a057f6a347ca72a2ab60
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# メッセージプロパティの移行

Mule 3 には、さまざまな目的に使用できるプロパティスコープがいくつかあります。Mule 4 では、これらのスコープのほとんどが削除されました。

## [](#呼び出しプロパティ)呼び出しプロパティ

呼び出しプロパティは、Mule 4 では ​`variables`​ と呼ばれるようになりました。動作は Mule 3 の場合とまったく同じです。

## [](#インバウンドプロパティアウトバウンドプロパティインバウンド添付ファイルアウトバウンド添付ファイル)インバウンドプロパティ、アウトバウンドプロパティ、インバウンド添付ファイル、アウトバウンド添付ファイル

これらのスコープは Mule 4 には存在しません。移行についての詳細は、​[「Mule メッセージについて」](https://docs.mulesoft.com/jp/mule-runtime/4.7/intro-mule-message)​を参照してください。

## [](#関連情報)関連情報

[Mule 4 の概要: Mule メッセージ](https://docs.mulesoft.com/jp/mule-runtime/4.7/intro-mule-message)

[Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-event)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-message)

[Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-variables)