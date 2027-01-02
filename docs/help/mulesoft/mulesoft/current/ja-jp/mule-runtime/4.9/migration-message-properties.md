---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a4b3ae24294320a28ebb726b9abb43976a52a995dfee4dab3b3fc708e89b657
title: メッセージプロパティの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/migration-message-properties.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-message-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f4d573f78d0c79c6b4a0b6b37b661097bd4e7b5a59451f571dd13b67940777b
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# メッセージプロパティの移行

Mule 3 には、さまざまな目的に使用できるプロパティスコープがいくつかあります。Mule 4 では、これらのスコープのほとんどが削除されました。

## [](#呼び出しプロパティ)呼び出しプロパティ

呼び出しプロパティは、Mule 4 では ​`variables`​ と呼ばれるようになりました。動作は Mule 3 の場合とまったく同じです。

## [](#インバウンドプロパティアウトバウンドプロパティインバウンド添付ファイルアウトバウンド添付ファイル)インバウンドプロパティ、アウトバウンドプロパティ、インバウンド添付ファイル、アウトバウンド添付ファイル

これらのスコープは Mule 4 には存在しません。移行についての詳細は、​[「Mule メッセージについて」](https://docs.mulesoft.com/jp/mule-runtime/4.9/intro-mule-message)​を参照してください。

## [](#関連情報)関連情報

[Mule 4 の概要: Mule メッセージ](https://docs.mulesoft.com/jp/mule-runtime/4.9/intro-mule-message)

[Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-event)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-message)

[Mule イベントの変数](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-mule-variables)