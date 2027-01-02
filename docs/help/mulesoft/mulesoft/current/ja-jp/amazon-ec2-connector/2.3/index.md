---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d67cd614d0f1df6c46bf59681739b6daac72ae9d41c455542038e2584e968642
title: Amazon EC2 Connector 2.3
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-ec2-connector/2.3/index.md
canonical_url: https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6bfcc78954c5dcb010fb73f57f9d7bab3c213d501cf6763f9c29b4a635432d84
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "2.3"
latest: false
---
# Amazon EC2 Connector 2.3

Amazon EC2 用 Anypoint Connector (Amazon EC2 Connector) を使用すると、Amazon Elastic Compute Cloud (Amazon EC2) API に接続できます。これにより、Amazon EC2 と連携して、必要な数の仮想サーバーを起動したり、セキュリティとネットワークを設定したり、ストレージを管理したりできます。

## [](#prerequisites)始める前に

Amazon EC2 Connector を使用するには、次のものが必要です。

- AWS Identity and Access Management (IAM) ユーザーアカウントのログイン情報
- AWS クラウドを介した EC2 へのアクセス
- Anypoint Studio 7.0 以降
- IAM へのシークレットアクセスキー

## [](#use-cases-and-demos)一般的なユースケース

コネクタの一般的なユースケース:

- 同じ可用性ゾーンのインスタンスにアタッチする EBS ボリュームを作成する
- 実行中または停止中の Amazon EC2 インスタンスに EBS ボリュームをアタッチする
- 以前に停止した Amazon EBS-Backed AMI を再起動する
- Amazon EC2 インスタンスを停止する

## [](#対象者)対象者

- 新規ユーザー: 以下を参照
    
    - Mule アプリケーションを作成するための​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-studio)
    - [「例」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。
- 高度なユーザー: 以下を参照
    
    - [XML と Maven のサポート](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-xml-maven)
    - [「例」](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-examples)​には、コネクタのユースケースが 1 つ以上用意されています。

## [](#認証種別)認証種別

Amazon EC2 Connector 接続は、次の認証種別を使用します。

- Basic (基本)  
    Amazon STS が提供するセッショントークンを使用して Amazon SQS に接続する
- Role (ロール)  
    クロスアカウントアクセスを許可することを前提とするロールを一意に特定する Amazon ロール ARN を使用する

## [](#see-also)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Exchange を使用したコネクタ、テンプレート、およびサンプルの検出](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)
- [Amazon EC2 Connector リファレンス](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.3/amazon-ec2-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)