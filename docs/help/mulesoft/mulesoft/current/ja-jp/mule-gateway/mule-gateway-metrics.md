---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8e8c6ec03eeabf83b0cfbe3d03cab439053b7a9c06eb141baec4c584c9c6f312
title: Mule ゲートウェイメトリクスの収集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/mule-gateway-metrics.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-metrics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5c20ccc5f14453dc9f5f84bd54cb43044f5751a62afb955678ec6be7d04cd03a
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# Mule ゲートウェイメトリクスの収集

Mule ゲートウェイはデフォルトで有効になっており、ユーザーエクスペリエンスを改善するために関連する使用状況データを収集します。MuleSoft はこのデータを使用して、すべての顧客の Mule ゲートウェイ機能を均一に分析し、理解を深めます。Mule ゲートウェイによって収集されるメトリクスを次に示します。

- デプロイされたアプリケーション、API、およびポリシーの数と種別
- Mule ゲートウェイ関連の設定パラメーター
- 処理された要求数に関する統計

ログイン情報やポリシー設定パラメーターなどの機密情報は収集されません。この機能は、Mule Runtime エンジンの 3.9.5、4.2.2、および 4.3.0 バージョンに含まれています。

## [](#mule-ゲートウェイメトリクス収集の無効化)Mule ゲートウェイメトリクス収集の無効化

この設定を使用して機密情報が収集されることはありませんが、何らかの理由で無効にすることができます。この設定を無効にするには、​`wrapper.conf`​ ファイルに次のエントリを追加します。

`anypoint.platform.metrics_enabled=false`

## [](#log-analytics-event-data)Analytics イベントデータのログ記録

Mule ゲートウェイでは、受信 API 要求に関するデータを取得するために ​`INFO`​ API Analytics イベントログが提供されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API Analytics イベントログは 2024 年 2 月 1 日以降にリリースされた Mule Runtime バージョン 4.4.x および 4.5.x と Mule Rruntime バージョン 4.6.0 以降でのみサポートされます。</td></tr></tbody></table>

デフォルトでは、​`anypoint.platform.log_analytics_events=false`​ になっています。次のエントリを ​`wrapper.conf`​ ファイルに追加してイベントログを有効にします。

```conf
anypoint.platform.log_analytics_events=true
```

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">追加のログ生成を行うため、イベントログは要求処理のパフォーマンスに影響する場合もあります。</td></tr></tbody></table>

ログは次の形式で表示されます。

com.mulesoft.mule.runtime.gw.analytics.logger.AnalyticsHttpEventsLogger: {"api\_id":XX,"api\_version\_id":XX,"org\_id":"XXX","host\_id":"XXXX","client\_id":XXX,"transaction\_id":XXX,"received\_ts":"XXX","replied\_ts":"XXX","client\_ip":"XX","verb":"GET","path":"/backend","status\_code":200,"user\_agent":"XXX","request\_bytes":0,"response\_bytes":150,"request\_disposition":"XXX","policy\_violation":null,"event\_id":"XXX","deployment\_type":null}

## [](#ログの管理とトラブルシューティング)ログの管理とトラブルシューティング

メトリクス収集プロセス中にエラーが発生した場合でも、Mule アプリケーションは他のタスクを完了できます。さらに、メトリクス収集に関連するすべてのエントリは、ログファイルが乱雑にならないように次のパッケージに ​`DEBUG`​ として記録されます。

- Mule 3 Runtime の場合:
    
    - `com.mulesoft.module.client.metrics`
    - `com.mulesoft.module.metrics`
- Mule 4 Runtime の場合: `com.mulesoft.mule.runtime.gw.metrics`

この機能で問題が発生した場合、次の手順を実行します。

1. MuleSoft サポートに連絡し、前のセクションにリストされているメトリクスログを提供します。
2. サポートが問題を解決できるまで、設定を無効にします。