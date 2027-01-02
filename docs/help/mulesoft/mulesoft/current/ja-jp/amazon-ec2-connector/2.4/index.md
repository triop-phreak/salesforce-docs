---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57df4059a6221ec9ba98fa4213a3a9a4f7f47ba83ff2d159560473feb433e760
title: Amazon EC2 Connector 2.4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-ec2-connector/2.4/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1257dc4ef0dd099a9462bcb2552c54af3ad90dbfad907d4ded7ad3f3b2bd4a30
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "2.4"
latest: false
---
# Amazon EC2 Connector 2.4

Amazon EC2 用 Anypoint Connector (Amazon EC2 Connector) を使用すると、Amazon Elastic Compute Cloud (Amazon EC2) API に接続できます。これにより、Amazon EC2 と連携して、必要な数の仮想サーバーを起動したり、セキュリティとネットワークを設定したり、ストレージを管理したりできます。

## [](#prerequisites)始める前に

Amazon EC2 Connector を使用するには、以下に精通している必要があります。

- Amazon EC2 API
- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

アプリケーションを作成する前に、以下が必要です。

- AWS Identity and Access Management (IAM) ユーザーアカウントのログイン情報
- IAM へのシークレットアクセスキー
- AWS クラウドを介した EC2 へのアクセス

## [](#use-cases-and-demos)コネクタの一般的なユースケース

コネクタの一般的なユースケースを次に挙げます。

- 同じ可用性ゾーンのインスタンスにアタッチする EBS ボリュームの作成
- 実行中または停止中の Amazon EC2 インスタンスへの EBS ボリュームのアタッチ
- 以前に停止した Amazon EBS-Backed AMI の再起動
- Amazon EC2 インスタンスの停止

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#認証種別)認証種別

Amazon EC2 Connector 接続は、次の認証種別を使用します。

- Basic (基本)
    
    Amazon STS が提供するセッショントークンを使用して Amazon EC2 に接続する
- Role (ロール)
    
    クロスアカウントアクセスを許可するロールを一意に特定する Amazon ロール ARN を使用する

これらの認証種別の設定についての詳細は、​[「Anypoint Studio を使用した Amazon EC2 の設定」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-studio)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たし、サンプルを試したら、独自のアプリケーションを作成し、​[「Anypoint Studio を使用した Amazon EC2 Connector の設定」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-studio)​を使用してコネクタを設定できます。

## [](#see-also)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Amazon EC2 Connector リファレンス](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.4/amazon-ec2-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)