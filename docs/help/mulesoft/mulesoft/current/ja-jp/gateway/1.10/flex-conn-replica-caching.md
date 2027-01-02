---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e6f18409f5034c5a10ab65a65d610702366ff51ece804bc186bb3729a62a550
title: 接続モードでの Flex Gateway 設定キャッシュの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-conn-replica-caching.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-replica-caching
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d160b3cc57c8a1a2086038c8f4af980d290686a6e1116344f49e6623becf7de4
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 接続モードでの Flex Gateway 設定キャッシュの設定

スケールアップ時間を短縮して弾力性を高められるように、Flex Gateway ではそのゲートウェイ設定を Redis 共有ストレージにキャッシュできます。Flex レプリカでは、レプリカごとに Anypoint Platform から設定を直接ダウンロードするのではなく、キャッシュされたゲートウェイ設定を使用します。デフォルトでは、設定キャッシュは有効になっていません。

Flex Gateway 設定キャッシュは次のように動作します。

1. 最初の Flex レプリカの開始後に、レプリカが Anypoint Platform から設定をダウンロードし、設定を暗号化して、Redis に保存します。
2. 後続のレプリカの開始後は、Anypoint Platform からダウンロードするのではなく、ローカルにキャッシュされた設定を使用します。
3. Anypoint Platform で Flex Gateway 設定が変更されると、レプリカは Anypoint Platform から必要な設定をダウンロードし、他のレプリカですぐに使用できるように Redis に保存します。

キャッシュが設定されていて Redis エラーが発生した場合、レプリカごとに Anypoint Platform から設定を直接ダウンロードします。Flex Gateway が Anypoint Platform から切断されている場合、Flex Gateway では接続が回復されるまでキャッシュされた設定を使用します。

## [](#flex-gateway-設定キャッシュを有効化する)Flex Gateway 設定キャッシュを有効化する

1. Redis 共有ストレージが設定されていることを確認します。
    
    詳細は、[接続モードでの Flex Gateway の共有ストレージの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-shared-storage-config)を参照してください。
2. `FLEX_DATASOURCE_CONTROL_NODE_ENABLED=true`​ 環境変数を有効にします。