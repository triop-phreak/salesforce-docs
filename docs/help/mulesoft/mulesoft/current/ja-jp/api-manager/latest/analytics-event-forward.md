---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d444e90ecfd9998789bceaac55f9b047c5c5997d026361ddc7f5c623de63b07
title: Mule API Analytics イベント転送の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/analytics-event-forward.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/analytics-event-forward
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2ceea19f8acd32b16320a890f8f35bbb01c8cb3b2601e3550cfdb621c0935ae6
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Mule API Analytics イベント転送の確認

Mule API Analytics イベントをサードパーティシステムに転送したい場合があります。この例として、ELK や他の分析システムとの統合が考えられます。

イベントをエクスポートする 3 つの方法があります。

- API Analytics レポート API を使用してデータを取り込む。 この方法を使用する場合の 1 つの考慮事項として、API には報告可能なイベントの数と頻度に関する制限があることがあります。また、イベントが生成された時点からイベントをクエリで使用できる時点まで最大 10 分の遅延が生じる可能性があります。
- ゲートウェイから設定済みの HTTP エンドポイントまで Mule API Analytics イベントを転送する。これを CloudHub で設定するには、Runtime Manager の \[Settings (設定)\] タブから ​`anypoint.platform.analytics_base_uri`​ ゲートウェイプロパティを設定します。
    
    このプロパティを設定すると、イベントが投稿されるベース URL が設定されます。

![イベント転送](/mulesoft/current/ja-jp/api-manager/latest/_images/analytics-event-forwarding.png)

上記の例では、イベントは POST メソッドと圧縮用の GZIP を使用して、​`http://<your-address-here>/v2/analytics/events`​ にパブリッシュされます。

この方法の欠点は、イベントが Anypoint Platform にパブリッシュされず、Mule API Analytics と API Manager のどちらにも API コールに関する情報が表示されないことです。

- Runtime Manager を使用して、​[外部分析ツールにデータをエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)​する。

## [](#関連情報)関連情報

- [Analytics イベント API の確認](https://docs.mulesoft.com/jp/api-manager/latest/analytics-event-api)