---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 921298dd81fd3b3aca4c7c6f4117c280479c3f7cb6e366796194fa54cabc38c6
title: Mule 3 から Mule 4 への移行早見表
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/migration-cheat-sheet.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-cheat-sheet
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6846694ca8f445fb2a7dbb295099bca121a21b6a78bfc9ba0bc5f33456ef804
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Mule 3 から Mule 4 への移行早見表

Mule 3 から Mule 4 に移行しやすくなるように、Mule 3 のごく一般的なユースケースに対応する Mule 4 のユースケースを見つけるためのインデックスを作成しました。

**IMPORTANT:**​ このインデックスは、ごく一般的な移行シナリオの出発点にすることを目的としています。移行の完全ガイドではありません。Mule の​[「Mule 4 for Mule 3 Users (Mule 3 ユーザーのための Mule 4)」](https://docs.mulesoft.com/jp/mule-runtime/4.9/index-migration)​ページに、移行に関するすべての記事が掲載されています。

- [設定プロパティ](https://docs.mulesoft.com/jp/mule-runtime/4.9/configuring-properties)​: Mule 4 では設定プロパティを新たな方法で処理します。
- [セキュアプロパティの使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-secure-properties-placeholder)​: セキュアプレースホルダーが Runtime の機能になり、Security モジュールの一部ではなくなりました。
- [HTTP Connector の使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-connectors-http)​: 新しい HTTP Connector は、マルチパート/フォーム要求の処理をはじめ、いくつかの点が Mule 3 と異なります。
- [MEL から DataWeave への切り替え](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-mel)​: DataWeave 2.0 が式言語になりました。ここに MEL 式を DataWeave に適合させる方法が記載されています。
- [DataWeave 1.0 から DataWeave 2.0 への移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-dataweave)​: Mule 4 では DataWeave の新バージョンを使用できます。
- 明示的なトランスフォーマーはどこにいったのかと思うかもしれませんが、​`<object-to-string />`​ や ​`<object-to-json>`​ のようなトランスフォーマーは不要になりました。こうした変換は、Mule がバックグラウンドで自動的に処理します。
- [カスタムオブジェクトストアの定義](https://docs.mulesoft.com/object-store-connector/latest/object-store-to-define-a-new-os)​: カスタムオブジェクトストアが新しいコネクタを使用して定義されるようになりました。
- [ウォーターマークの使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-patterns-watermark)​: ウォーターマークが簡素化されました。手動で実行できるようになったため、複雑なユースケースにも対応できます。
- [Mule メッセージへのアクセス](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-message-properties)​: Mule メッセージの構造が刷新され、アクセス方法が変更されました。ここで概要を確認できます。
- Java の使用: [Java Module](https://docs.mulesoft.com/jp/java-module/latest/)​ を使用して Java と相互運用できるようになりました。必要に応じて、​[Scripting Module](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-module-scripting)​ や ​[Mule SDK](https://docs.mulesoft.com/mule-sdk/latest/)​ を使ってみることもできます。
- [Spring の使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-module-spring)​: Spring bean をアプリケーションで直接定義する代わりに、​[Spring Module](https://docs.mulesoft.com/spring-module/latest/)​ を使用できるようになりました。
- [再接続戦略の使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-patterns-reconnection-strategies)​: Mule 4 では、再接続に些細ながら重要な違いがあります。
- [クラスローディング分離](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-classloading-isolation)​: クラスローディング分離により、リソースやクラスの共有方法が変化します。詳細は、この記事を参照してください。
- [コアコンポーネントの移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-core)​: コア言語要素に実施された変更の包括的なリストです。
- [新しいコネクタの使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-connectors)​: 主要なコネクタに実施された変更の包括的なリストです。
- [Security (AES) モジュールの使用](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-aes)​: Anypoint Enterprise Security モジュールが、ここに記載の各種のモジュールに分割されました。
- [ゲートウェイの移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-api-gateways)​: このセクションに、API ゲートウェイに関連する機能の移行について説明されています。
- [APIkit アプリケーションの移行](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-example-complex)​: APIkit ベースのアプリケーションを効率的に移行するために必要な手順を説明します。
- カスタムコンポーネントの移行: [Mule SDK](https://docs.mulesoft.com/mule-sdk/latest/)​ を使用して再利用可能な独自のコンポーネントを作成できます。
- DevKit ベースのコンポーネントの移行: [DevKit 移行ツール](#mule-sdk::dmt.adoc)​で、Mule 3 の DevKit プロジェクトを Mule SDK プロジェクトに移行できます。
- [トランスポートサービスの上書き](https://docs.mulesoft.com/jp/mule-runtime/4.9/migration-transports)​: 汎用的なトランスポートから移行する方法を説明します。
- [mule-high-availability-ha-clusters.adoc#configure-the-performance-profile](https://docs.mulesoft.com/jp/mule-runtime/4.9/mule-high-availability-ha-clusters#configure-the-performance-profile): コンテナレベルで、プロパティを ​`mule.clusterPartitioningMode=OPTIMIZE_PERFORMANCE`​ から ​`mule.cluster.storeprofile=performance`​ に変更します。個別のアプリケーションレベルで、特定の Mule アプリケーションのストアプロファイルを設定できます。