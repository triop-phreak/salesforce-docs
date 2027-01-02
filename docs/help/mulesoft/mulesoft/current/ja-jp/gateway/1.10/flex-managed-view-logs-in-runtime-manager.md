---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: af7798f7f8adc48613ce46250fa5cb7fdd6dd23b5097ae6ede6329fd46812aa9
title: 管理 Flex Gateway 向け Runtime Manager でのランタイムログの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-managed-view-logs-in-runtime-manager.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-managed-view-logs-in-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d45c9ba5be8f9ff196d0c4c35e35e0ece2bab9bb53440ccbff96312a87448248
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 管理 Flex Gateway 向け Runtime Manager でのランタイムログの表示

Runtime Manager を使用して、Flex Gateway のランタイムログを表示します。Runtime Manager では、ログ内のキーワードを検索したり、​**\[Replica (レプリカ)\]**​、​**\[Time Range (時間範囲)\]**​、​**\[Log Level (ログレベル)\]**​ で絞り込んだりできます。

Runtime Manager は、Flex Gateway ごとに最大 100 MB のログを 30 日間保存します。Runtime Manager は、Flex Gateway ごとに 100 MB を超えるログを自動的にパージします。より多くのストレージが必要な場合は、Anypoint Monitoring を使用してこのログにアクセスするか (Titanium サブスクリプションが必要)、サードパーティログサービスを使用します。

Runtime Manager で Flex Gateway ランタイムログにアクセスする手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. ナビゲーションメニューで ​**\[Flex Gateways (Flex Gateway)\]**​ を選択します。
3. ログを参照する Flex Gateway の名前をクリックします。
4. **\[Logs (ログ)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Anypoint Monitoring での管理 Flex Gateway ランタイムログとアクセスログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-managed-view-logs-in-monitoring)