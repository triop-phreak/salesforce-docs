---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8493e26de5e2bd67b6c538c19804307c2bfa2e5cef16b6cbf918cb1bdeb1c421
title: Runtime Fabric にデプロイされたアプリケーションの監視
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/manage-monitor-applications.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/manage-monitor-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: affc5146235e620922bbeaa4b26976ca081529d44b16610e213b691328614e97
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric にデプロイされたアプリケーションの監視

Anypoint Runtime Fabric では、お客様のニーズに応じてさまざまなオブザーバビリティソリューションが提供されます。

## [](#anypoint-monitoring)Anypoint Monitoring

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。

メトリクスとログを Anypoint Monitoring に送信するには、[Anypoint Monitoring の使用](https://docs.mulesoft.com/jp/runtime-fabric/2.6/use-anypoint-monitoring)で説明されているように、アウトバウンドネットワーク接続を使用できる必要があります。

## [](#外部へのテレメトリーのエクスポート)外部へのテレメトリーのエクスポート

Log4j アペンダーを使用して、ログシステムを Runtime Fabric にデプロイされたアプリケーションと統合することで、テレメトリーを外部にエクスポートできます。​`log4j2.xml`​ の設定についての詳細は、​[「Log4j アペンダーの使用」](https://docs.mulesoft.com/jp/runtime-fabric/2.6/use-log4j-appender)​ドキュメントを参照してください。