---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 748eef0bf2121b0b7d46b63cd26ea09581fee6d26814e80013d269e915f9a10c
title: メッセージプロパティの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/migration-message-properties.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-message-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae484358b94db99397d61dcf4d74b6960c165db524600c3f357a102f6325c12c
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# メッセージプロパティの移行

Mule 3 には、さまざまな目的に使用できるプロパティスコープがいくつかあります。Mule 4 では、これらのスコープのほとんどが削除されました。

## [](#呼び出しプロパティ)呼び出しプロパティ

呼び出しプロパティは、Mule 4 では ​`variables`​ と呼ばれるようになりました。動作は Mule 3 の場合とまったく同じです。

## [](#インバウンドプロパティアウトバウンドプロパティインバウンド添付ファイルアウトバウンド添付ファイル)インバウンドプロパティ、アウトバウンドプロパティ、インバウンド添付ファイル、アウトバウンド添付ファイル

これらのスコープは Mule 4 には存在しません。移行についての詳細は、​[「Mule メッセージについて」](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-mule-message)​を参照してください。

## [](#関連情報)関連情報

[Mule 4 の概要: Mule メッセージ](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-mule-message)

[Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-event)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-message)

[Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.3/about-mule-variables)