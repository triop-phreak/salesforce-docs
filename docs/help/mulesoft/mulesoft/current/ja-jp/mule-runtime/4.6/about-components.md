---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b870e447fecb673014ed0071d3185b571c8454e04595f2f35fb66d8c35b97602
title: コアコンポーネント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/about-components.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/about-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8d17fecd62232c4a2b4c6192cb380214eab100a1af83a1b2f4c11fbcb0f2b1f1
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# コアコンポーネント

コネクタとモジュールでの操作と同様に、コアコンポーネントは Mule アプリケーションのフローの重要なビルディングブロックです。コアコンポーネントは、Mule イベントが アプリケーションでリンクされた一連のステップを通過するときに処理する ロジックを提供します。たとえば、Scheduler、For Each、Logger などのコンポーネントがあります。

Studio では、Mule パレットから ​**\[Core (コア)\]**​ をクリックして Mule コンポーネントにアクセスできます。

\+ image::components-core-studio.png\[Studio でのコアコンポーネント\]

\+ コンポーネントは \[Batch (バッチ)\]、\[Error Handling (エラー処理)\]、 \[Flow Control (フローコントロール)\] などの種類に細分化されています。

## [](#バッチ)バッチ

Mule メッセージをバッチで処理するには、すべてまとめて処理する代わりに、 バッチコンポーネントを使用できます。このコンポーネントには次が含まれます。

- Batch Aggregator
- Batch Job
- Batch Step

[「バッチ処理」](https://docs.mulesoft.com/jp/mule-runtime/4.6/batch-processing-concept)​を参照してください。

## [](#コンポーネント)コンポーネント

次のコアコンポーネントはさまざまなタスクを実行します。

- [Custom Business Events](https://docs.mulesoft.com/jp/mule-runtime/4.6/business-events-custom)​: ビジネストランザクションを 処理するフローおよびメッセージプロセッサーに関する情報を収集。​[「ビジネスイベント」](https://docs.mulesoft.com/jp/mule-runtime/4.6/business-events)​も参照してください。
- [Dynamic Evaluate](https://docs.mulesoft.com/jp/mule-runtime/4.6/dynamic-evaluate-component-reference)​: Transform Message コンポーネントを 使用してスクリプトを強制的にハードコードする代わりに、動的に選択。
- [Flow Reference](https://docs.mulesoft.com/jp/mule-runtime/4.6/flowref-about)​: Mule アプリケーション内で、 Mule イベントを別のフローまたはサブフローに転送。
- [Logger](https://docs.mulesoft.com/jp/mule-runtime/4.6/logger-component-reference)​: エラーメッセージや状況通知など、 Mule アプリケーションに関する重要な情報をログに記録。
- [Parse Template](https://docs.mulesoft.com/jp/mule-runtime/4.6/parse-template-reference)​: テンプレートを処理して結果を取得。
- [Transform Message](https://docs.mulesoft.com/jp/mule-runtime/4.6/transform-component-about)​: 入力データを新しい出力構造 または形式に変換。

## [](#エンドポイント)エンドポイント

エンドポイント (Studio ではソースとも呼ばれる) には、 Mule フローで処理を開始 (またはトリガー) するコンポーネントが含まれます。​[Scheduler](https://docs.mulesoft.com/jp/mule-runtime/4.6/scheduler-concept)​ はエンドポイントです。設定可能な間隔で開始する フローをトリガーします。

一部のコネクタでは、エンドポイントとして機能するリスナーが提供されます。リスナーは、 外部要求を受け取ったときにフローをトリガーできます。たとえば、特定の URL に 設定された HTTP リスナーは、誰かまたはプロセスがその URL にアクセスしたときに フローをトリガーできます。

## [](#エラー処理)エラー処理

エラー処理コンポーネントは、Mule アプリケーションで発生した Mule エラーの転送と処理を行います。

- Error Handler
- On Error Continue
- On Error Propagate

[「エラーハンドラー」](https://docs.mulesoft.com/jp/mule-runtime/4.6/error-handling)​を参照してください。

## [](#フローコントロール-ルーター)フローコントロール (ルーター)

フローコントロールコンポーネント (ルーター) は、入力 Mule イベントを取得し、 コンポーネントの 1 つ以上の個別のシーケンスに転送します。フローコントロールには次のコンポーネントがあります。

- Choice
- First Successful
- Round Robin
- Scatter-Gather

たとえば、​[Choice ルーター](https://docs.mulesoft.com/jp/mule-runtime/4.6/choice-router-concept)​は DataWeave ロジックを適用して複数のルートから 1 つを選択します。各ルートは イベントプロセッサーの個別のシーケンスです。

[Scatter-Gather ルーター](https://docs.mulesoft.com/jp/mule-runtime/4.6/scatter-gather-concept)​は入力イベントを すべてのルートに送信し、各ルートは単独でイベントを処理します。 すべてのルートでイベントが処理されたら、すべてのルートの結果が 1 つの出力イベントにまとめられます。

## [](#スコープ)スコープ

スコープは、イベントプロセッサーのシーケンス (他のコアコンポーネント、 モジュールとコネクタ両方からの操作など) をグループ化し、その分離された イベントプロセッサーのシーケンスにプログラミング動作を適用するコンポーネントの種類です。

スコープには次のコンポーネントがあります。

- Async
- Cache
- Flow
- For Each
- Try
- Until Successful

たとえば、Try スコープでは、フローの特定のシーケンスで発生するエラーを 分離して処理できます。そのため、アウトバウンド HTTP Request Connector (および Transform Message コンポーネントや Logging コンポーネントなど、HTTP Request Connector 前後にあるいくつかの周辺コンポーネント) を Try スコープでラップし、 エラーが発生した場合に、そのコンポーネントのグルーピングに固有のログまたは 補正ロジックを適用できます。​[「Try スコープ」](https://docs.mulesoft.com/jp/mule-runtime/4.6/try-scope-concept)​を参照してください。

別の例として For Each (または Foreach) スコープがあります。このスコープは通常、 現在の入力イベントから抽出されたデータのコレクションを取得し、コレクション 内のすべての項目に同じイベントプロセッサーのシーケンスを適用します。たとえば、 For Each スコープはデータベースクエリから返された各行、または CSV ファイルの 各行を処理するために使用できます。​[「For Each スコープ」](https://docs.mulesoft.com/jp/mule-runtime/4.6/for-each-scope-concept)​を参照してください。

## [](#トランスフォーマー)トランスフォーマー

トランスフォーマーは、Mule イベントの一部を設定または削除するために使用できるコンポーネントです。 トランスフォーマーには次のコンポーネントがあります。

- [Remove Variable](https://docs.mulesoft.com/jp/mule-runtime/4.6/remove-variable)
- [Set Payload](https://docs.mulesoft.com/jp/mule-runtime/4.6/set-payload-transformer-reference)
- [Set Variable](https://docs.mulesoft.com/jp/mule-runtime/4.6/variable-transformer-reference)

## [](#関連情報)関連情報

- [コネクタおよびモジュール](https://docs.mulesoft.com/connectors/)