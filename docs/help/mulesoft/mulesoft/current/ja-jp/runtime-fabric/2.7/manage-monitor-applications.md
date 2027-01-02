---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 374977393940da79542d5257731d3082b269c1ab0e0292c070b608a5f7ba758e
title: Runtime Fabric にデプロイされたアプリケーションの監視
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/manage-monitor-applications.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/manage-monitor-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e47b427a1f68e739c1ed4aa7055a9d03da82ccb157cfbb2dcfd50f1d1fa6d1f8
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# Runtime Fabric にデプロイされたアプリケーションの監視

Anypoint Runtime Fabric では、お客様のニーズに応じてさまざまなオブザーバビリティソリューションが提供されます。

## [](#anypoint-monitoring)Anypoint Monitoring

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。

メトリクスとログを Anypoint Monitoring に送信するには、[Anypoint Monitoring の使用](https://docs.mulesoft.com/jp/runtime-fabric/2.7/use-anypoint-monitoring)で説明されているように、アウトバウンドネットワーク接続を使用できる必要があります。

## [](#外部へのテレメトリーのエクスポート)外部へのテレメトリーのエクスポート

Log4j アペンダーを使用して、ログシステムを Runtime Fabric にデプロイされたアプリケーションと統合することで、テレメトリーを外部にエクスポートできます。​`log4j2.xml`​ の設定についての詳細は、​[「Log4j アペンダーの使用」](https://docs.mulesoft.com/jp/runtime-fabric/2.7/use-log4j-appender)​ドキュメントを参照してください。