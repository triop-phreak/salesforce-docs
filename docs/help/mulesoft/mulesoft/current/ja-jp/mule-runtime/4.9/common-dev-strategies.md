---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d357d99895a3845a7cfb831bb216616827ca3cd69f9dce8a52ce98dbccb4150
title: 一般的な開発戦略
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/common-dev-strategies.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/common-dev-strategies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8348572623e88b5100d369fd41ca65d46574ef2be5935097d0e2f2c7950879b
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# 一般的な開発戦略

Mule アプリケーションの開発を容易にするには、一般的な開発戦略と方法を考慮します。たとえば、再現可能なビルドを作成したり、設定ファイルをモジュール化したりします。また、信頼性パターン、トランザクションの管理、継続的インテグレーション、Mule のオーケストレーション、およびエンタープライズインテグレーションパターンを実装します。

## [](#再現可能なビルドの作成)再現可能なビルドの作成

再現可能なビルドを作成し、特定のバージョンの Mule プロジェクトを任意のタイミングで実行することで、アプリケーションのメンテナンスを容易にします。この目標は次により達成することができます。

- Mule プロジェクトのソース制御を使用する
- Apache Maven と社内マネージャーを使用して連動関係を管理する。

詳細は、​[「再現可能なビルド」](https://docs.mulesoft.com/jp/mule-runtime/4.9/reproducible-builds)​のドキュメントを参照してください。

## [](#信頼性パターンの実装)信頼性パターンの実装

アプリケーション設計に信頼性パターンを実装し、非トランザクションコネクタからメッセージを受信した場合でも、アプリケーションで信頼性の高いメッセージングができるようにします。信頼性パターン設計では、信頼性の高い取得フローがアプリケーションロジックフローに結合されます。  

詳細は、​[「信頼性パターン」](https://docs.mulesoft.com/jp/mule-runtime/4.9/reliability-patterns)​のドキュメントを参照してください。

## [](#トランザクションの管理の実装)トランザクションの管理の実装

Mule アプリケーションの結果を不確定のままにしておくことができない場合、その Mule アプリケーションにトランザクション操作を実装します。フローの一連のステップが 1 つの単位として成功または失敗する必要がある場合、Mule はトランザクションを使用して、それらのステップを単位として区分します。  
さまざまなトランザクション種別およびトランザクションアクション操作の詳細や、Mule イベントソースまたは Try スコープでトランザクションを設定する方法については、​[「トランザクションの管理」](https://docs.mulesoft.com/jp/mule-runtime/4.9/transaction-management)​のドキュメントを参照してください。  
また、​[単一リソーストランザクション](https://docs.mulesoft.com/jp/mule-runtime/4.9/single-resource-transaction)​、​[XA トランザクション](https://docs.mulesoft.com/jp/mule-runtime/4.9/xa-transactions)​、​[Bitronix を使用したトランザクションの管理](https://docs.mulesoft.com/jp/mule-runtime/4.9/using-bitronix-to-manage-transactions)​を実装することもできます。

## [](#設定ファイルのモジュール化)設定ファイルのモジュール化

単体の設定を複数のファイルに分割することで設定ファイルをモジュール化し、Mule の容量を利用してアプリケーションの起動時に複数の設定ファイルを読み込みます。Mule 設定を 1 つのファイルにまとめるのは便利そうに思えるかもしれませんが、XML ファイルが大きすぎると急激に管理しにくくなります。複数のチームが同じプロジェクトで作業を行っているか、再利用に重点が置かれている異なる複数のプロジェクトで作業を行っているかにかかわらず、Mule 設定をモジュール化すると、それらのチームに作業を分割できます。複数の設定ファイルを読み込むオプションは 2 つあります。

- サイドバイサイド: 読み込む個別の設定ファイルのリストを提供します。
- インポート: 1 つの設定ファイルで複数のファイルをインポートし、次にインポートされたファイルで他のファイルをインポートします。

詳細は、​[「設定ファイルのモジュール化」](https://docs.mulesoft.com/jp/mule-runtime/4.9/modularizing-your-configuration-files-for-team-development)​のドキュメントを参照してください。

## [](#継続的インテグレーションの実装)継続的インテグレーションの実装

Maven をビルドツールとして使用して、プロジェクトの継続的インテグレーション (CI) を実装します。プロジェクトの変更ごとにトリガーされるビルドを作成し、その単体テストと機能テストをすべて自動的に実行します。これにより、次のことができます。

- ソフトウェア開発ライフサイクルの問題の早期通知を取得する。
- リリース前にコードを完全にテストする。
- メイン分岐へのマージ時に正常にテストされた分岐が成功しやすくなることを確認する。

詳細は、​[「継続的インテグレーション」](https://docs.mulesoft.com/jp/mule-runtime/4.9/continuous-integration)​のドキュメントを参照してください。

## [](#mule-のオーケストレーションの実装)Mule のオーケストレーションの実装

Mule のオーケストレーションを実装し、フローに基づいて Mule 実装内でデータを移動するプロセスを容易にします。オーケストレーションでは、さまざまなアプリケーションや情報システムのビジネス固有のサービスを組み合わせたビジネスレベルのプロセスが実装されます。 オーケストレーションを行うフローのユースケースを次に示します。

- シンプルなインテグレーション。
- データ処理のスケジューリング。
- クラウドアプリケーションとオンプレミスアプリケーションの接続。
- 複数のサービスを構成して同時に動作させる必要があるイベント処理。

詳細は、​[「Mule を使用したオーケストレーション」](https://docs.mulesoft.com/jp/mule-runtime/4.9/understanding-orchestration-using-mule)​のドキュメントを参照してください。

## [](#エンタープライズインテグレーションパターンの実装)エンタープライズインテグレーションパターンの実装

エンタープライズインテグレーションパターンをメッセージングシステムやインテグレーションシステムの設計とビルドのソリューションとして実装するだけでなく、エンタープライズインテグレーションパターンを実装して、ソリューションの設計時にチームが使用する共通言語を提供します。  
詳細は、​[「Mule を使用したエンタープライズインテグレーションパターン」](https://docs.mulesoft.com/jp/mule-runtime/4.9/understanding-enterprise-integration-patterns-using-mule)​のドキュメントを参照してください。

## [](#ビジネスイベント追跡の設定)ビジネスイベント追跡の設定

Mule アプリケーションは、ビジネストランザクションを処理するフローおよびメッセージプロセッサーに関するビジネスイベント情報を収集できます。サポートされるコンポーネントやフロー全体に対してデフォルトイベント追跡を設定できます。また、Custom Business Events コンポーネントを使用してカスタムイベント追跡を設定することもできます。

詳細は、​[「ビジネスイベント」](https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events)​のドキュメントを参照してください。

## [](#アプリケーションの共有)アプリケーションの共有

複数のチームが同じプロジェクトで作業を行っているか、再利用が意図されている異なる複数のプロジェクトで作業を行っているかにかかわらず、Mule アプリケーションを共有して、それらのチームに作業を分割します。

詳細は、​[「アプリケーションの共有」](https://docs.mulesoft.com/jp/mule-runtime/4.9/sharing-applications)​のドキュメントを参照してください。

## [](#mule-アプリケーション作成のベストプラクティス)Mule アプリケーション作成のベストプラクティス

アプリケーションを作成する場合は、見やすく整理された持続性の高いプロジェクトを作成するために、以下のベストプラクティスを考慮してください。これらのプラクティスには、Anypoint Studio の使用、アプリケーション作成時の問題の回避、Mule Runtime Engine (Mule) のコンポーネントやコネクタを使用するための設定に関するガイドラインが含まれています。

詳細は、​[「Mule アプリケーション作成のベストプラクティス」](https://docs.mulesoft.com/jp/mule-runtime/4.9/build-app-practices)​ドキュメントを参照してください。