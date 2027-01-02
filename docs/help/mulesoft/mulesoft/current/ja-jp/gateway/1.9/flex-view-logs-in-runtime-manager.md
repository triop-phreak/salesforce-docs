---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d06aa1d1ed1227dacb493b47b477db05c0bf7a76ef73722af3d206489359c265
title: 接続モードの Runtime Manager でのランタイムログの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 95f2d9d220ddea5cb8c17f774c2c1f70d48639afda4b5bd17222c02cefe80886
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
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

- [Anypoint Monitoring での自己管理ランタイムログとアクセスログの表示](https://docs.mulesoft.com/jp/gateway/1.9/flex-view-logs-in-monitoring)
- [サードパーティサービスの Flex Gateway ログ出力の設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-third-party-logs-config)