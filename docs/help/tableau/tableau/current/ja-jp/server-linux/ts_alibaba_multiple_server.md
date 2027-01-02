---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0d6500931640fc469128cbddb4eb6d07a9579e35d730161fcc72aa17e99f8fc
title: Tableau Server を分散環境の Alibaba Cloud で自己展開
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 979e65941965d689d637d6081e9de17f80907fe4ffc5b9e6b985dcbaba4ee916
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を分散環境の Alibaba Cloud で自己展開

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server は、クラスタとも呼ばれる分散環境にある 2 台の仮想マシン (VM) で実行できます。ただし、可用性の高い (HA) 分散環境で Tableau Server を実行する場合、同じタイプおよび性能の Alibaba Cloud Elastic Compute Service (ECS) インスタンスを 3 つ以上ローンチし、それらを追加ノードとして構成する必要があります。このシナリオは、3 つの ECS インスタンスがあり、それぞれのインスタンスに Tableau Server がインストールされていると仮定したケースです。1 つのインスタンスは最初のノードとして、他の 2 つのインスタンスは追加のノードとして構成されています。

次の各ステップで、高可用性を保ちつつスケーラブルな構成で 3 つの ECS インスタンスから成るクラスタに Tableau Server をインストール、展開します。

## ステップ 1: Alibaba Virtual Private Cloud (VPC) を作成する

3 つの異なるゾーンにプライベートおよびパブリック サブネットがある既存の Alibaba Virtual Private Cloud (VPC) が必要です。カスタム モード VPC ネットワークをカスタム サブネットを使用して計画および作成する方法の詳細については、Alibaba Web サイトの[「Plan and design a VPC」](https://www.alibabacloud.com/help/doc-detail/54095.htm)を参照してください。

![各ゾーンにパブリック サブネットとプライベート サブネットがあるマルチゾーン アーキテクチャ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_alibaba_three_zone.png)

## ステップ 2: 3 つの ECS インスタンスを展開する

同じタイプおよび性能の 3 つの ECS インスタンスを、プライベート サブネットで展開し、利用可能なゾーンでノードを分散させます。Tableau Server の[システム要件](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_virtual_machine_selection.htm)を満たすインスタンスを選択します。Tableau Server をそれぞれの ECS インスタンスにインストールし、1 つのノードを初期サーバーとして、他の 2 つのノードを追加のサーバーとして使用します。

Tableau Server を分散 Linux 環境へのインストールの詳細については、[分散型高可用性 Tableau Server インストール](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm) および [追加のノードのインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm) を参照してください。

![Alibaba Cloud 上の Tableau Server の展開アーキテクチャを示すネットワーク図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_alibaba_three_zone_primary_worker.png)

## ステップ 3: Tableau Server クラスタで使用する Alibaba Server ロード バランサーを作成する

[「Implement high availability by using Server Load Balancer」](https://www.alibabacloud.com/help/doc-detail/59331.html)を Alibaba Web サイトで読み、次の手順に従ってロード バランサーを Alibaba Virtual Private Cloud (VPC) で起動します。

1. パブリックな、インターネット向けロード バランサーを作成して起動します。Alibaba Web サイトの[「Implement high availability by using Server Load Balancer」](https://www.alibabacloud.com/help/doc-detail/59331.htm)の手順に従います。
2. ECS セキュリティ グループがポート 80 または 443 でのみアクセスが可能であるように設定されていて、ソースが Tableau Server にアクセスするホストまたはホスト範囲に限定されていることを確認します。ECS セキュリティ グループの詳細については、Alibaba Web サイトの[「Cases for configuring ECS security groups」](https://www.alibabacloud.com/help/doc-detail/65408.html)を参照してください。
3. Ping パスは / として指定します。
4. Tableau Server インスタンスを選択し、Alibaba Web サイトの[「Achieve cross-region load balancing through Global Traffic Manager」](https://www.alibabacloud.com/help/doc-detail/85980.html)の指示に従って、ロード バランサーが複数のゾーン内のインスタンスにわたるトラフィックのバランスをとれるようにします。
5. Tableau Server を更新し、ロード バランサーを使用するようにします。詳細については、Tableau Server ヘルプの[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)を参照してください。