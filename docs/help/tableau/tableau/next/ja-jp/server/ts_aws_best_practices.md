---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9284ff1bd2b5aba5a6e8e2c51248f27fead79550a36d568e0f4213db9b788f7f
title: Tableau Server を アマゾン ウェブ サービスにインストールする際のベスト プラクティス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78b20f33b3f7f669942e1e56e909083cb371b445518d0bd2b4c15002e6ed5162
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を アマゾン ウェブ サービスにインストールする際のベスト プラクティス

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

次のベスト プラクティスにより、Tableau Server をより便利にクラウドにインストールできます。

- Tableau Server の[展開の計画](https://help.tableau.com/v0.0/server/ja-jp/plan.htm)セクションを参照してください。
- [「作業開始前に必要なもの」](https://help.tableau.com/v0.0/server/ja-jp/ts_aws_prerequisites.htm)を参照してください。
- Tableau Server の[セキュリティ強化チェックリスト](https://help.tableau.com/v0.0/server/ja-jp/security_harden.htm)を参照します。
- クラウドを初めて使用する場合は、Tableau Server を AWS に展開する前に、[AWS Free Tier](https://aws.amazon.com/free/) を使用してクラウドでの作業に慣れてください。
- [AWS のネットワーク トポロジ](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html)とその構築方法に関する情報を参照して理解します。
- [Amazon Elastic Network Interface](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) を使用して、Amazon EC2 インスタンスの静的 MAC アドレスを提供します。

## コストを低く保つ

AWS はクラウドベースのサービスを従量課金制で提供しています。コストは実行するサービスとその使用時間によって決まります。インスタンスのタイプとサイズの組み合わせによってコストは変化します。サービスの料金の詳細については、AWS Web サイトで[「AWS 料金表」](https://aws.amazon.com/pricing/)を参照してください。毎月の合計コストは、AWS のウェブサイトにある [AWS Simple Monthly Calculator](http://calculator.s3.amazonaws.com/index.html) を使用して見積もることができます。AWS のウェブサイトにある [AWS 総所有コスト (TCO) 計算ツール](https://aws.amazon.com/tco-calculator/)を使用してオンプレミスとクラウドを比較することもできます。

使用コストを継続的に監視して管理するのに役立つよう、Amazon CloudWatch を使用して、AWS の月間コストが事前に定義した支出しきい値に達したときにアラームを受け取ることができます。詳細については、AWS Web サイトのある Amazon CloudWatch ユーザー ガイドで[「CloudWatch で予想請求額をモニタリングする」](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html)を参照してください。