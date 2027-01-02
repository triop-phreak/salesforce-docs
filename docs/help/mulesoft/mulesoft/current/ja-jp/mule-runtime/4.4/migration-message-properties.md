---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb059decb200b5829b61ff4503461bb0ad4b6e5b4e37d4e6e87be8cf89dac2c8
title: メッセージプロパティの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/migration-message-properties.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-message-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e7200632864545c2e2b76e798824ad14ccbd2a5fe001738b35c1f8e7bdaa611
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# メッセージプロパティの移行

Mule 3 には、さまざまな目的に使用できるプロパティスコープがいくつかあります。Mule 4 では、これらのスコープのほとんどが削除されました。

## [](#呼び出しプロパティ)呼び出しプロパティ

呼び出しプロパティは、Mule 4 では ​`variables`​ と呼ばれるようになりました。動作は Mule 3 の場合とまったく同じです。

## [](#インバウンドプロパティアウトバウンドプロパティインバウンド添付ファイルアウトバウンド添付ファイル)インバウンドプロパティ、アウトバウンドプロパティ、インバウンド添付ファイル、アウトバウンド添付ファイル

これらのスコープは Mule 4 には存在しません。移行についての詳細は、​[「Mule メッセージについて」](https://docs.mulesoft.com/jp/mule-runtime/4.4/intro-mule-message)​を参照してください。

## [](#関連情報)関連情報

[Mule 4 の概要: Mule メッセージ](https://docs.mulesoft.com/jp/mule-runtime/4.4/intro-mule-message)

[Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-event)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-message)

[Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-variables)