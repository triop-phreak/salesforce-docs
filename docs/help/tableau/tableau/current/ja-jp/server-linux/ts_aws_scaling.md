---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84322f95e4d89f54fcef661c8db0cae7b34fcc74a9e80400dc0047f63eb29f24
title: AWS での Tableau Server の規模拡張
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64f00fec1495d72d124682a6d467df6d48721a54806422f9627491899dcd043c
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# AWS での Tableau Server の規模拡張

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server は CPU コアおよびメモリを追加してスケール アップし、サーバーを追加してスケール アウトするように設計されています。このアーキテクチャは、計算リソースの使用の最大化できるようにすると同時に、巨大な規模拡張を可能にします。

冗長構成をとるには、リポジトリ、ファイル ストアおよびその他のプロセスをホストするサーバーを追加する必要があります。このシナリオでは、初期サーバーを自ノード内で分離すべきであり、理想的にはサーバー処理の実行を可能な限り少なくすべきです。

**注:** 8 コア ライセンスを 2 つの 4 コアマシンで分けられますが、8 コアマシン単位のみで増設していくことを推奨します。

## ロード バランシング

AWS 上では、Elastic Load Balancing (ELB) が入ってくるアプリケーション トラフィックを自動的にクラウド上にある複数の Amazon EC2 インスタンスに分配します。これにより、アプリケーションでの障害耐性のさらに高いレベルを達成でき、アプリケーション トラフィックを分配するために必要な量のロード バランシングをシームレスに提供します。

Tableau Server クラスターでは、ELB を使用して依頼を複数のゲートウェイに分配できます。下記の図では、3 つすべてのノードにはゲートウェイがあり、利用できるサーバー プロセスに要求を送るのに使用されます。リポジトリ プロセスとは違い、パッシブまたはスタンバイ ゲートウェイ プロセスはありません。すべてのゲートウェイがアクティブです。Tableau Server クラスターにロード バランサーを追加すると、 Tableau Server ユーザーがアクセスする URL は Tableau Server の初期サーバーではなくロード バランサーに所属します。

![3 つの Tableau Server 間の負荷分散アーキテクチャを示すフローチャート。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_aws_elb.png)

## 高可用性

ファイル ストア、リポジトリ、ゲートウェイにノードを追加することで冗長性を提供したので、さらにプライマリ Tableau Server に冗長性を構築できます。これは、初期 Tableau Server のバックアップを作成することで実現できます。バックアップはインストール中にライセンスがなくてはなりませんが、それは Tableau エンド ユーザー ライセンス アグリーメントにおいて認められる 3 つの環境の 1 つとしてみなされません。

高可用性を実現するための構成では、フェールオーバー クラスターを実行する必要があります。高可用性を実現するための構成を行うと、初期 Tableau Server の実行が少なくなるか、Tableau Server プロセスがなくなる可能性があります。詳細については、Tableau Server ヘルプの[「高可用性」](https://help.tableau.com/current/server/ja-jp/distrib_ha.htm)を参照してください。