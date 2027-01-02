---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4af346294ecc4f693ca373e1c246ee945372ec37bd93c923b7668db2accefade
title: Amazon Web Services に Tableau Server をインストールする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcaaf2cc1338ed6181225bb66de88aac9f9df4aac499e0a72e189479440d51da
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Amazon Web Services に Tableau Server をインストールする

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server を アマゾン ウェブ サービス (AWS) 仮想マシン (VM) にインストールした場合、ローカル環境にある Tableau Server の高度な機能を引き続き使用できます。AWS VM 上で Tableau Server を実行することは、高価なサーバー群を購入、維持せずに拡張および拡大できる柔軟性が必要な場合には素晴らしい選択です。たとえば、可用性が高くなるように Tableau Server を構成し、多くの組織が利用している一般的なエンタープライズ アプリケーション (たとえば Active Directory) と統合することができます。

Tableau Server on Windows については、[「アマゾン ウェブ サービスに Tableau Server をインストールする」](https://help.tableau.com/current/server/ja-jp/ts_aws_welcome.htm "新しいブラウザー タブでトピックを開く")を参照してください。

Tableau Server は AWS のネイティブなサービスの多くの利点を活用できます。

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): AWS ベースのソリューションのコンポーネントを監視します。
- [Amazon Route53](https://aws.amazon.com/route53): AWS インフラにユーザーようきゅを接続するための DNS ウェブサービス。
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): AWS で SSL および TLS 証明書を展開する助けになります。
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): 事前に定義されたテンプレートを使用して、統制された方法で関連 AWS リソースを作成および管理できるようにします。
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): Elastic Load Balancing を使用して Tableau 要求を複数の Tableau ゲートウェイにわたって伝搬することができます。

さらに、Tableau Server で使用するデータを以下の AWS 機能で保管できます。Tableau はネイティブなデータ [コネクター](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm)を提供して、以下の AWS データ ソースにあるデータに接続できるようにします。

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonathena.htm): SQL を使用して Amazon S3 のデータを分析できるインタラクティブ クエリ サービス。
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonaurora.htm): 高性能 MySQL 互換データベース。
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonemr.htm): 大容量データを処理するためのマネージド Hadoop フレームワーク。
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonredshift.htm): 大容量データの保管とマイニングのためのデータ ウェアハウジング ソリューション。
- Amazon Relational Database Service (Amazon RDS): [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonaurora.htm)、[PostgreSQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_postgresql.htm)、[MySQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_mysql.htm)、[MariaDB](https://help.tableau.com/current/pro/desktop/ja-jp/examples_mariadb.htm)、[Oracle](https://help.tableau.com/current/pro/desktop/ja-jp/examples_oracle.htm) および [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ja-jp/examples_sqlserver.htm) をサポートするリレーショナル データベース ソリューション。
- Amazon Simple Storage Service (Amazon S3): クラウド ベースのストレージ ソリューション

## このセクションの他の記事