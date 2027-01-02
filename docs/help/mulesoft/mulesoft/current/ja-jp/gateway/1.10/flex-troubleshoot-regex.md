---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ac4940b58616f1018f8b720d17608645e166097464b3194416ec513319bba66
title: 正規表現の互換性の問題のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-troubleshoot-regex.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-regex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 44e2a55f7698f2a464eb6181934e145e7c0754d703ae78a945f5750a1b7c8f65
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 正規表現の互換性の問題のトラブルシューティング

正規表現を使用した場合に発生する互換性の問題をトラブルシューティングします。

- [否定先読み](#troubleshoot-negative-lookaheads)

## [](#troubleshoot-negative-lookaheads)否定先読み

Flex Gateway は、否定先読みがサポートされていない [Google RE2 正規表現構文](https://github.com/google/re2/wiki/Syntax)​に準拠します。