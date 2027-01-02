---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 568bef03a227b7658a8c43239df51a5dbb887415db965aa478ee6f2ddd8b0e1e
title: パフォーマンスチューニングガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/tuning-guide.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/tuning-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5c634828194ed6730e24bdc77d866ff5657fafd72cea53c38c7cc27e218d4093
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# パフォーマンスチューニングガイド

Mule アプリケーションから最適なパフォーマンスを引き出すには、アプリケーション自身と、アプリケーションが実行される環境の両方を評価する必要があります。Mule 4 は自身でチューニングできるように設計されていますが、初期の構成や連動関係によってパフォーマンスの問題が発生することがあります。  

同様に、オンプレミスのインストールでは、Mule アプリケーションが環境をフルに活用できるように、環境自身のチューニングが必要な場合もあります。パフォーマンスは多くの変動要素の影響を受けるため、アプリケーションを最適な状態にチューニングするには、ある程度の試行錯誤が必要です。  

ドキュメントに記載されているベストプラクティスを実施して、理想的なテスト環境でアプリケーションをテストするだけでパフォーマンスをチューニングすることもできます。 以下の推奨事項は、開発チームとサービスエンジニアリングチームから、そして MuleSoft パフォーマンスエンジニアリングチームによるベンチマークテストの結果として得られたものです。

## [](#パフォーマンスチューニングサマリー)パフォーマンスチューニングサマリー

Mule アプリケーションのパフォーマンスを最適化するには、以下のアクションが必要です。

- アプリケーションレベルでチューニングの推奨事項を適用する  
    詳細は​[「パフォーマンスチューニングの推奨事項」](https://docs.mulesoft.com/jp/mule-runtime/4.4/tuning-recommendations)​を参照してください。
- テストを実施する前にチューニングの前提条件とベストプラクティスを考慮する  
    詳細は​[「パフォーマンステスト検証」](https://docs.mulesoft.com/jp/mule-runtime/4.4/tuning-test-validations)​を参照してください。
- テスト中にパフォーマンスを監視して、Mule Runtime Engine (Mule) が必要とするリソースを決定する  
    詳細は​[「パフォーマンス監視」](https://docs.mulesoft.com/jp/mule-runtime/4.4/tuning-monitoring)​を参照してください。