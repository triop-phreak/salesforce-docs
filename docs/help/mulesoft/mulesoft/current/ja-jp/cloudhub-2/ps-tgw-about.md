---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e58e34296604acc6893f2fb731d554526b2ab1f7c7b4d86af0ef1f19dde3f53
title: トランジットゲートウェイアタッチメント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-tgw-about.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-tgw-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d25c1ac353dbdce3cee107540e7175b1b6f87bb4e56248e8e1ee4b71aa9ef6b2
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# トランジットゲートウェイアタッチメント

AWS トランジットゲートウェイは AWS のクラウドルーターとして機能し、非公開スペース、オンプレミスデータセンター、サードパーティソフトウェア間のネットワークアクセスを簡略化すると同時に、ネットワークの可視性を高め、制御を強化します。 トランジットゲートウェイは、事実上組織のクラウドリソースとオンプレミスデータセンターを 1 つのネットワークトポロジーにマージするものです。

CloudHub 2.0 では、非公開スペースを AWS アカウントの AWS トランジットゲートウェイに安全にアタッチすることで、このネットワークの簡略化を活用できます。

複数のトランジットゲートウェイを Anypoint Platform 組織に追加できます。 追加できるトランジットゲートウェイの数は、アカウントで利用できるネットワーク接続エンタイトルメントによって異なります。 自分のアカウントに割り当てられているエンタイトルメントが不明な場合は、MuleSoft アカウント担当者までお問い合わせください。

トランジットゲートウェイアタッチメントを使用するには、非公開スペースと AWS トランジットゲートウェイが同じリージョンにある必要があります。

![トランジットゲートウェイの概要](/mulesoft/current/ja-jp/cloudhub-2/_images/ps-overview-tgw.png)

非公開スペースをトランジットゲートウェイにアタッチするには、​[「外部ネットワークへの接続を作成する」](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure#create-connection-to-external-network)​を参照してください。

## [](#制限事項)制限事項

次の制限事項は AWS の制限を受けます。

- VPC ごとのトランジットゲートウェイの最大数
- トランジットゲートウェイにアタッチできる VPC の最大数

VPC をトランジットゲートウェイにアタッチする場合の制限については、AWS ドキュメントの [「Transit gateway attachments to a VPC (VPC へのトランジットゲートウェイアタッチメント)」](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html)​を参照してください。

## [](#関連情報)関連情報

- AWS ドキュメントの [「What is a transit gateway? (トランジットゲートウェイとは?)」](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)
- AWS ドキュメントの [「Transit gateway route tables (トランジットゲートウェイのルートテーブル)」](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html)