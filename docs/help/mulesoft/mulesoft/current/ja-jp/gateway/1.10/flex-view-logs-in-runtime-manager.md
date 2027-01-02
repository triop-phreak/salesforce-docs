---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d48b86286026da3f552021966ea3cc07eee61d046f0371b0853c73c3be30db0e
title: 接続モードの Runtime Manager でのランタイムログの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0de2cd0b4e577fb7f5a37c3fba81d37d79ae2dfa870968b0f7b2d5747d212bd3
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 接続モードの Runtime Manager でのランタイムログの表示

Runtime Manager を使用して、Flex Gateway のランタイムログを表示します。Runtime Manager では、ログ内のキーワードを検索したり、​**\[Replica (レプリカ)\]**​、​**\[Time Range (時間範囲)\]**​、​**\[Log Level (ログレベル)\]**​ で絞り込んだりできます。

Runtime Manager は、Flex Gateway ごとに最大 100 MB のログを 30 日間保存します。Runtime Manager は、Flex Gateway ごとに 100 MB を超えるログを自動的にパージします。より多くのストレージが必要な場合は、Anypoint Monitoring を使用してこのログにアクセスするか (Titanium サブスクリプションが必要)、サードパーティログサービスを使用します。

Runtime Manager で Flex Gateway ランタイムログにアクセスする手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. ログを参照する Flex Gateway の名前をクリックします。
4. **\[Logs (ログ)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Anypoint Monitoring での自己管理ランタイムログとアクセスログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-monitoring)
- [サードパーティサービスの Flex Gateway ログ出力の設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-third-party-logs-config)