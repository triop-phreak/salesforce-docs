---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8672964f67128c0809f704d3c67d0aa0d7841b9334b612468a7ef2764f4e42a0
title: チューニングの推奨事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/tuning-recommendations.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-recommendations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7be292a975eb8fca63094a600f8b455dd7673b65de04cbe858ccea66df8d2cc
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# チューニングの推奨事項

Mule 4 は、Mule Runtime Engine (Mule) をデプロイした環境の動作条件に従って自己チューニングを行い、自身を最適なパフォーマンスに調整します。  
自己チューニングにより、Mule の内部処理ではなく自分のアプリケーションに集中できるため、最適化プロセスが容易になります。また、Mule は出荷時に最も一般的なユースケースに合わせて最適なパフォーマンスにチューニングされていますので、パラメーターの変更は、それによる影響を完全に理解している場合にのみ行ってください。

以下に、アプリケーションレベルで適用することで特定のユースケースにおいて有効なチューニングの推奨事項を紹介します。

## [](#反復可能ストリームと反復不可能ストリーム)反復可能ストリームと反復不可能ストリーム

自分のユースケースで最適なフローパフォーマンスを実現するストリーミング戦略を理解してください。  

- 反復可能ストリーム (ペイロードを複数回読み取る)
- 反復不可能ストリーム (ペイロードを 1 回だけ読み取る)

詳細は、​[「反復可能ストリームと反復不可能ストリーム」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-repeatable-nonrepeatable)​を参照してください。

## [](#back-pressure-と-maxconcurrency)back-pressure と maxConcurrency

バックプレッシャーと ​`maxConcurrency`​ パラメーターの使い方を理解して、フローに送信される同時メッセージ数をチューニングします。

詳細は、​[「back-pressure と maxConcurrency」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-backpressure-maxconcurrency)​を参照してください。

## [](#バックエンドサーバーの応答時間)バックエンドサーバーの応答時間

バックエンドサーバーの平均レイテンシーとスループットによってアプリケーションの拡張性やパフォーマンスが制限されていないかを確認します。

詳細は、​[「バックエンドサーバーの応答時間」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-backend-server)​を参照してください。

## [](#キャッシュ)キャッシュ

データの主要な側面に基づいて、キャッシュするタイミングや使用するキャッシュ戦略を決定します。Mule では、Cache スコープや HTTP キャッシュ API ゲートウェイポリシーなど、カスタマイズ可能なメカニズムによってニーズに合わせたキャッシュ処理を実現できます。

詳細は​[「キャッシュ」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-caching)​を参照してください。

## [](#プーリングプロファイル)プーリングプロファイル

コンポーネントをプールすることで、同時に受信する要求を効率よく処理できます。パフォーマンステストで必要だと判明した場合には、​`pooling-profile`​ をコネクタに追加してください。

詳細は、​[「プーリングプロファイル」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-pooling-profiles)​を参照してください。

## [](#ドメイン)ドメイン

ドメインを使用することで、すべての共有リソースの中央リポジトリが用意され、クラスローディングプロセスが容易になります。同じオンプレミスの Mule Runtime Engine インスタンスに複数のサービスをデプロイする場合には、ドメインによってパフォーマンスが向上します。

詳細は​[「ドメイン」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-domains)​を参照してください。

## [](#ログ記録)ログ記録

非同期ログのほうが同期ログよりパフォーマンスが高い理由を理解してください。

詳細は​[「ログ記録」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-logging)​を参照してください。

## [](#バッチ処理)バッチ処理

Mule はメッセージをバッチ処理できますが、バッチ処理には、スレッドを並行して処理するのに十分な使用可能メモリが必要です。つまり、レコードを永続的なストレージから RAM に移動します。アプリケーションに合わせたバッチブロックサイズプロパティを設定する方法を理解してください。

詳細は​[「バッチ処理」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-batch-processing)​を参照してください。

## [](#アプリケーション設計のベストプラクティス)アプリケーション設計のベストプラクティス

設計フェーズで特定のプラクティスに従うことにより、Mule アプリケーションのパフォーマンスを高めることができます。

詳細は​[「アプリケーションの設計」](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-app-design)​を参照してください。

## [](#関連情報)関連情報

- [パフォーマンスチューニングガイド](https://docs.mulesoft.com/jp/mule-runtime/4.3/tuning-guide)