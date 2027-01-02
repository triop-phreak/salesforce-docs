---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30bd3283fa7188f6355f22685293a19f2de180adb3f732cec0b5dd8bdb57e7fe
title: Tableau Server を分散環境の Google Cloud Platform で自己展開
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84ae2e62db6f50f744ae7b7ef241fea66655026e08445f3c78aba5e5b3116049
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を分散環境の Google Cloud Platform で自己展開

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server は、クラスタとも呼ばれる分散環境にある 2 台の仮想マシン (VM) で実行できます。ただし、可用性の高い (HA) 分散環境で Tableau Server を実行する場合、同じタイプおよび性能の Google Compute Engine (GCE) 仮想マシン (VM) を 3 つ以上ローンチし、それらを追加ノードとして構成する必要があります。このシナリオは、3 つの Google Compute Engine VMがあり、それぞれのインスタンスに Tableau Server がインストールされていると仮定したケースです。1 つのインスタンスは最初のノードとして、他の 2 つのインスタンスは追加のノードとして構成されています。

次の各ステップで、3 つの Google Compute Engine VM から成るクラスタに Tableau Server をインストール、展開し、高可用性を保ちつつスケーラブルな構成を実現する方法をご紹介します。

## ステップ 1: Google Cloud Platform Private Cloud (VPC) を作成する

3 つの異なるゾーンにプライベートおよびパブリック サブネットがある既存の Google Cloud Platform カスタム モード Virtual Private Cloud (VPC) が必要です。カスタム モード VPC ネットワークをカスタム サブネットを使用した計画および作成の詳細については、Google Web サイトにある[\[VPC ネットワークの使用\]](https://cloud.google.com/vpc/docs/using-vpc) を参照してください。

![3 つのアベイラビリティ ゾーンの図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_gcp_three_zone.png)

## ステップ 1: Google Cloud Platform HIPAA に準拠したプロジェクトを作成する

このアーキテクチャでは、[HIPAA に準拠した Google Cloud プロジェクトのセットアップ](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project)のチュートリアルを参照し、Cloud Healthcare Data Protection Toolkit を使用することができます。また、構成をコードとして扱うため、Google クラウドベースのインフラストラクチャを数ステップで構築することができます。次の図は、アーキテクチャで再利用可能な構成ブロック (Google Cloud Cloud Deployment Manager の構成スクリプトとパラメーター化された構成テンプレート) を使用することによって、セキュリティとコンプライアンスのベストプラクティスをどのように満たすことができるかを示しています。

![3 つのアベイラビリティ ゾーンの図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_gcp_three_zone.png)

## ステップ 2: 3 つの Google Compute Engine VM を展開する

同じ種類および性能の 3 つの Google Compute Engine 仮想マシン (VM) を、プライベート サブネットで、各 VM をそれぞれのゾーンで展開します。Tableau Server の [「システム要件」](https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_virtual_machine_selection.htm) を満たす VM を選択します。Tableau Server をそれぞれの Google Compute Engine VM にインストールし、1 つのノードを初期サーバーとして、他の 2 つのノードを追加のサーバーとして使用します。

Tableau Server を分散 Linux 環境へのインストールの詳細については、[分散型高可用性 Tableau Server インストール](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm) および [追加のノードのインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm) を参照してください。

![3 つの主要なゾーンを含むアーキテクチャ図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/ts_gcp_three_zone_primary_worker.png)

## ステップ 3: Tableau Server クラスタで使用する Google Cloud Platform ロード バランサーを作成する

[「ロード バランサーの設定」](https://cloud.google.com/iap/docs/load-balancer-howto) を Google Web サイトで読み、ステップに従ってロード バランサーを Google Cloud Platform Virtual Private Cloud (VPC) で起動します。

1. インターネット向けロードバランサーまたは内部アクセス可能なロードバランサーのいずれかを作成して起動します。
    
    - パブリックな、インターネット向けロードバランサーを起動するには、Google Web サイト の[「HTTP(S) ロード バランシングのセットアップ」](https://cloud.google.com/compute/docs/load-balancing/http/) にあるステップに従い、2 つのパブリック サブネットを選択します。Google Web サイトの[「SSL 証明書」](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) で説明されているように、ロードバランサーを SSL で構成するようにします。
    - 内部アクセス可能なロードバランサーを起動するには、Google Web サイト の[「内部ロード バランシングのセットアップ」](https://cloud.google.com/compute/docs/load-balancing/internal/) にあるステップに従い、2 つのプライベート サブネットを選択します。
2. お使いのr VPC ネットワーク ファイアウォール ルールが、ポート 80 または 443 でのアクセスのみを許容するように設定されていて、ソースは Tableau Server にアクセスするホストまたはホスト範囲に限られていることを確認します。ファイアウォール ルールの詳細については、Google Web サイトで[「ファイアウォール ルールの概要」](https://cloud.google.com/vpc/docs/firewalls) を参照してください。
3. Ping パスは / として指定します。
4. Tableau Server インスタンスを選択し、Google Web サイトの [「クロスリージョンロード バランシングの作成」](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) の指示に従い、ロードバランサーが複数のゾーン内のインスタンスにわたるトラフィックのバランスをとれるようにします。
5. Tableau Server を更新し、ロード バランサーを使用するようにします。詳細については、Tableau Server ヘルプの[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)を参照してください。