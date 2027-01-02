---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 62715b91bc9277358327ec6c47d6c0f65b2f8ddce64ca867a4ccee89ecf3692b
title: Amazon SQS Connector 5.7
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sqs-connector/5.7/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae3a5043fd06d280c6355df68602334eccb51c9375db2a85ca56cbaba3ae6424
description: MuleSoft Documentation Site
products:
  - Amazon SQS Connector
release: "5.7"
latest: false
---
# Amazon SQS Connector 5.7

Amazon SQS 用 Anypoint Connector (Amazon SQS Connector) を使用すると、Amazon Simple Queue Service (Amazon SQS) API に簡単に接続できます。これにより、Mule ユーザーは API を直接操作することなく SQS キューサービスを管理できます。

Amazon SQS では、コンピューター間を移動するメッセージを保存する信頼性と拡張性の高いキューがホストされます。Amazon SQS を使用して、分散型アプリケーションコンポーネント間でデータを移動してさまざまなタスクを実行できます。このとき、メッセージは失われず、各コンポーネントを常に使用できるようにしておく必要もありません。Amazon SQS は、Amazon Elastic Compute Cloud (Amazon EC2) や他の AWS インフラストラクチャ Web サービスと緊密に連動するため、自動化されたワークフローを簡単に構築できます。

AWS SDK for Java は、AWS インフラストラクチャサービスの Java API を提供します。Amazon SQS Connector は、SDK for Java を使用して構築されています。

互換性に関する情報と修正された問題については、​[「Amazon SQS Connector リリースノート」](https://docs.mulesoft.com/jp/release-notes/connector/amazon-sqs-connector-release-notes-mule-4)​を参照してください。

## [](#クラスターモード)クラスターモード

Amazon SQS Connector は、クラスターモードで実行している場合、プライマリノードのみまたはすべてのノードでのメッセージのリスンをサポートします。詳細は、​[「クラスターモードでのメッセージの受信」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics#node-behavior)​を参照してください。

## [](#キューのサポート)キューのサポート

Amazon SQS Connector では、次の 2 種類のキューがサポートされています。

- 標準キュー
    
    標準キューは高スループットです。ただし、これらのキューを使用すると、メッセージのコピーが順序どおりに配信されない場合があります。
- FIFO キュー
    
    FIFO (先入先出法) キューの場合、メッセージは送信時とまったく同じ順序で配信されます。ただし、これらのキューのスループットは制限されます。

FIFO キューの作成についての詳細は、​[「追加設定に関するトピック」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics)​を参照してください。

## [](#始める前に)始める前に

アプリケーションを作成する前に、次の作業を行う必要があります。

- Amazon SQS の対象リソースおよび Anypoint Platform へのアクセス権を取得する。
- Anypoint Studio を使用した Mule アプリケーションの作成方法を理解する。
- AWS Identity and Access Management (IAM) のログイン情報を取得する。

## [](#接続のテスト)接続のテスト

接続をテストするには、設定の ​`[Test Queue Arn (キュー ARN をテスト)]`​ 項目に値を指定する必要があります。値が指定されていない場合、テスト接続は実行されず、操作が呼び出されるとコンソールに警告が表示されます。

## [](#対象者)対象者

次のユーザー種別のニーズに対応する Amazon SQS Connector ドキュメントを参照してください。

- 初心者ユーザー
    
    - Mule アプリケーションを作成するには、​[「Studio 設定」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-studio)​を参照してください。​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics)​トピックは Amazon SQS Connector の理解を深めるために役立ちます。
    - [「例」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-examples)​トピックには、コネクタを使用するための 1 つ以上のユースケースがあります。
- パワーユーザー
    
    - [「XML と Maven のサポート」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-xml-maven)​、​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics)​、および​[「例」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-examples)​トピックを参照してください。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Amazon SQS Connector の一般的なユースケースには、キューへのメッセージの送信とキューからのメッセージの取得が含まれます。これらのユースケースの例については、​[「Amazon SQS の例」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-examples#install-connector)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、例を試したら、​[Anypoint Studio](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-studio)​ でアプリケーションを作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Exchange の Amazon SQS Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-amazon-sqs-connector/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)