---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f104f64b270a17652ed29b05524837b9337961bdbb493f6853e93ad107b775e
title: Amazon SQS Connector - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sqs-connector/5.5/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sqs-connector/5.5/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c219c0df9a1855748d64ff983d86fb228114939819e0297bd10a7ebda5a63419
description: MuleSoft Documentation Site
products:
  - Amazon SQS Connector
release: "5.5"
latest: false
---
# Amazon SQS Connector - Mule 4

サポートカテゴリ: [選択](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

Amazon SQS Connector バージョン v5.5.0

Amazon SQS 用 Anypoint Connector (Amazon SQS Connector) を使用すると、Amazon Simple Queue Service (Amazon SQS) API に簡単に接続できます。これにより、Mule ユーザーは API を直接操作することなく SQS キューサービスを管理できます。

Amazon SQS では、コンピューター間を移動するメッセージを保存する信頼性と拡張性の高いキューがホストされます。Amazon SQS を使用すると、開発者は分散型アプリケーションコンポーネント間でデータを移動してさまざまなタスクを実行できます。このとき、メッセージは失われず、各コンポーネントを常に使用できるようにしておく必要もありません。Amazon SQS は、Amazon Elastic Compute Cloud (Amazon EC2) や他の AWS インフラストラクチャ Web サービスと緊密に連動するため、自動化されたワークフローを簡単に構築できます。

AWS SDK for Java は、AWS インフラストラクチャサービスの Java API を提供します。Amazon SQS Connector は、SDK for Java を使用して構築されています。

リリースノート: ​[Amazon SQS Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sqs-connector-release-notes-mule-4)  
例: [Amazon SQS Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-amazon-sqs-connector/)​

## [](#キューのサポート)キューのサポート

Amazon SQS Connector では、次の 2 種類のキューがサポートされています。

- 標準キュー
    
    標準キューは高スループットです。ただし、これらのキューを使用すると、メッセージのコピーが順序どおりに配信されない場合があります。
- FIFO キュー
    
    FIFO (先入先出法) キューの場合、メッセージは送信時とまったく同じ順序で配信されます。ただし、これらのキューのスループットは制限されます。

FIFO キューの作成についての詳細は、[「追加設定に関するトピック」](#amazon-sqs-connector-config-topics.adoc)​を参照してください。

## [](#コネクタについて)コネクタについて

Anypoint Connector は、Salesforce、Amazon SQS、ServiceNow、Twitter などの外部システムの API やリソースに接続できる Mule Runtime Engine の拡張機能です。

## [](#前提条件)前提条件

アプリケーションを作成する前に、次の作業を行う必要があります。

- Amazon SQS の対象リソースおよび Anypoint Platform へのアクセス権を取得する。
- Design Center または Anypoint Studio を使用して Mule アプリケーションを作成する方法を理解する。
- AWS Identity and Access Management (IAM) のログイン情報を取得する。

## [](#互換性)互換性

Amazon SQS Connector v5.5.0 は、以下と互換性があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション/サービス</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.11.649</p></td>
</tr>
</tbody>
</table>

## [](#対象者)対象者

次のユーザー種別のニーズに対応する Amazon SQS Connector ドキュメントを参照してください。

- 初心者ユーザー
    
    - Mule アプリケーションを作成するには、[「Design Center 設定」](#amazon-sqs-connector-design-center.adoc)​または[「Studio 設定」](#amazon-sqs-connector-studio.adoc)​を参照してください。 ​[「追加設定情報」](#amazon-sqs-connector-config-topics.adoc)​トピックは Amazon SQS Connector の理解を深めるために役立ちます。
    - [「例」](#amazon-sqs-connector-examples.adoc)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー
    
    - [「XML と Maven のサポート」](#amazon-sqs-connector-xml-maven.adoc)​、[「追加設定情報」](#amazon-sqs-connector-config-topics.adoc)​、および[「例」](#amazon-sqs-connector-examples.adoc)​トピックを参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Amazon SQS Connector の一般的なユースケースには、キューへのメッセージの送信とキューからのメッセージの取得が含まれます。これらのユースケースの例については、[「Amazon SQS の例」](#amazon-sqs-connector-examples.adoc#install-connector)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、例を試したら、[Design Center](#amazon-sqs-connector-design-center.adoc)​ または [Anypoint Studio](#amazon-sqs-connector-studio.adoc)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)