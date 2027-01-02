---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b734302ea60d02c262cf9b23a97445c35dc9dfba60cdbc0bd0fa2edc9a21f2ec
title: 分散型高可用性 Tableau Server インストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/distrib_ha.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5748e6fece8ff84eb047e6c145c60a96cbce2356b2065502137773efc1a7d2f8
description: Plan and create distributed and high-availability Tableau Server installations.
---
[メイン コンテンツに進む](#main-content)

# 分散型高可用性 Tableau Server インストール

このトピックでは、Tableau Server インストールの異なる展開タイプについて説明します。

## サーバー展開計画の検証

組織に新しい Tableau Server 展開をインストールする前に、オプションを注意深く評価する必要があります。ほとんどの組織の場合、Tableau Cloud は、セルフホストしている Tableau Server よりも信頼性、パフォーマンス、コスト効率が高い分析ソリューションを提供します。組織に対する Tableau Cloud の有効性に関する詳細については、ブログ投稿「[分析を Cloud に移行する必要がありますか (英語)](https://www.tableau.com/ja-jp/blog/should-i-move-my-analytics-cloud)」を参照してください。

すでに Tableau Server を実行していて、Tableau Cloud への移行を検討している場合は、「[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)」を参照してください。

## インストールのタイプ

Tableau Server を実行する最も基本的な方法はそれを単一のノードにインストールすることです。この種のインストール環境では、完全に機能する Tableau Server と、すべての Tableau サービス マネージャー (TSM) および Tableau Server プロセスがその単一のノード上で実行されますが、これは Tableau Server を使用する最適な方法ではないかもしれません。所属組織のニーズおよびお手持ちのリソースに従い、Tableau のインストール方法を決定できます。ノードを追加したり、高可用性向けに Tableau を構成したりすることもできます。インストール オプションには次のものが含まれます。

- **シングル ノード インストール**—この種のインストール環境は、冗長性に欠けるため、テスト、トライアルの実行、時折のダウンタイムおよびシステムの可用性を許容できる環境に向いています。すべてのサーバー プロセスは単一のマシン上で実行されています。サーバー プロセスの 1 つに問題が発生した場合の冗長性および予防措置が少なくなっています。また、Tableau Server をインストールするコンピューターに、プロセスおよびユーザーとデータの要求を取り扱うために適切なリソースを確保する必要もあります。
- **分散インストール**—この種のインストールはマルチノード インストールとも呼ばれ、複数のコンピューターを必要として、それらの分散ノード上にサーバー プロセスをインストールおよび実行します。サーバー プロセスを複数ノード上に広げることで、冗長性とさらなるコンピューティング パワーを提供し、Tableau Server の信頼性と効率性を拡張できます。正しい構成をすれば、分散インストールは自動リポジトリ フェールオーバー機能も提供できます。詳細については、[リポジトリ フェールオーバー](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_failover.htm)を参照してください。
- **高可用性 (HA) インストール**—Tableau Server の HA インストールとは、3 つ以上のノードと主要プロセス (リポジトリ、ファイル ストア/データ エンジン (Hyper)、調整サービス、クライアント ファイル サービス) の複数インスタンスが異なるコンピューター上に含まれる特殊なマルチノード インストールです。HA インストールでは、それらの主要プロセスに、複数ファイル ストアおよび自動リポジトリ フェールオーバーを含む組み込まれた冗長性があります。目的は、単一障害点をなくし、可能な場合はフェールオーバーの失敗を検出可能にして、システム ダウンタイムを最小限に抑えることです。
    
    最初のノードに障害が発生した場合、またはアプリケーション サーバー (VizPortal) を実行しているノードが障害から回復中の場合は、ダウンタイムが発生する可能性があります。ダッシュボードとビューの読み込みが予想よりも遅くなる場合があり、システムの構成方法と使用方法によってはタイムアウトが発生する可能性があります。最初のノードの障害については、以下の[最初のノードに障害が発生した場合](#IfInitialNodeFails)を参照してください。

Tableau を最初にインストールするコンピューターである「初期ノード」には、固有の特徴があります。初期ノード上で実行できるのは、ライセンス サービス (ライセンス マネージャー)、ライセンス認証サービス、TSM コントローラー (管理コントローラー) の 3 つのプロセスのみで、エラーが発生した場合を除き、これらのプロセスを他のノードに移動させることはできません。Tableau Server には、これらのプロセスを他のいずれかの既存ノードに移動するのを自動化するスクリプトが含まれています。これにより、TSM に戻るための完全なアクセス権を取得し、Tableau Server の実行を維持できるようになります。

他の 2 つのプロセスはまず初期ノードに含められますが、追加のノード、CFS (Client File Service)、調整サービスに追加・移動させることができます。インストールが CFS および調整サービスでどのように構成されていたかによって、これらを再デプロイする手順も必要になる場合があります。

ライセンス サービスおよび TSM コントローラーを最初のノードから別のノードに移動する方法については、下の[最初のノードの障害を復旧する](#Recover)を参照してください。

### 外部リポジトリ

Tableau Server のパフォーマンスを最適化するには、展開内の専用ノードでリポジトリを分離することをお勧めします。Advanced Management ライセンスをお持ちの場合は、リポジトリを外部データベースとして実行することを検討してください。

組織のピーク負荷が 1 時間あたり 1000 VizQL セッションを超える場合は、Tableau Server on Linux を実行することもお勧めします。このシナリオでは、VizQL セッションは、Tableau Server からビジュアライゼーションを表示または生成するユーザー アクションのことを指します。

詳細については、「[Tableau Server 外部リポジトリ](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo.htm)」を参照してください。

## 前提条件

ここに示す指示はお使いのクラスタが[分散環境の要件](https://help.tableau.com/current/server-linux/ja-jp/distrib_requ.htm)を満たしていることを前提にしています。

マルチノード クラスタ内のすべてのノードには、同じタイプのオペレーティング システムと、そのオペレーティング システムと同じメジャー バージョンが必要です。たとえば、すべての RHEL 9 ノードなどです。

Linux ノードと Windows ノードの組み合わせて使用している場合、Tableau Server のマルチノード インスタンスをインストールすることはできません。

### ライセンス発行

有効な Tableau Server プロダクト キーが必要です。使用しているライセンスの種類によって、Tableau をインストールできるノードの数が決まる場合があります。ライセンス発行の詳細については、[ライセンス発行の概要](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm)を参照してください。

## 分散 Tableau Server インストール環境の作成

Tableau Server の分散インストール環境を作成するための一般的な手順を示します。

1. 最初のノード上に Tableau Server をインストールすることから始めます。
    
    詳細については、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)を参照してください。
2. 最初のノード上でノード構成 (bootstrap) ファイルを生成します。
    
    詳細については、[ノード bootstrap ファイルの生成](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Generate_bootstrapCLI)を参照してください。
3. bootstrap ファイルを使用して、Tableau Server を追加のノードにインストールします。
    
    詳細については、[追加ノードのインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Install_additional_nodeCLI)を参照してください。
4. 追加のノードを、その上で実行したいプロセスで構成します。
    
    詳細については、[追加のノードを構成する](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Config_additnl_nodeCLI)を参照してください。
5. インストールしたい追加のノードでステップ 3 および 4 を繰り返します。
6. 新しい調整サービス アンサンブルを展開します。
    
    詳細については、[調整サービス アンサンブルの展開](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_zk.htm)を参照してください。
7. 調整サービスを実行しているすべてのノードにクライアント ファイル サービスを追加します。
    
    詳細については、[クライアント ファイル サービスの構成](https://help.tableau.com/current/server-linux/ja-jp/distrib_cfs.htm)を参照してください。

## 高可用性 (HA) Tableau Server インストール環境の作成

高可用性 Tableau Server インストール環境とは、特殊な分散型インストール環境であり、完全なサーバー機能性を失うことなく主要なサーバー コンポーネントでの障害に対応するように設計されています。HA インストール環境を作成するための手順は、分散型展開を作成するために行う内容と同様のものですが、展開に高可用性を持たせるための追加の手順も含まれます。このような追加の手順には少なくとも 2 台の追加のノードを加えること (クラスタ内の最小ノード数は 3 台であるため)、リポジトリに 2 番目のインスタンスを追加すること、追加のゲートウェイ プロセスを加えること、および調整サービス アンサンブルを展開することが含まれます。さらに、ロード バランサーを追加してゲートウェイカンで要求を割り振ることもできます。

高可用性の Tableau Server インストール環境を作成するための手順の概要を以下に示します。

1. 最初のノード上に Tableau Server をインストールすることから始めます。
    
    詳細については、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)を参照してください。
2. 最初のノード上でノード構成 (bootstrap) ファイルを生成します。
    
    詳細については、[ノード bootstrap ファイルの生成](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Generate_bootstrapCLI)を参照してください。
3. ノードの bootstrap ファイルを使用して、Tableau Server を追加 2 台のノードにインストールします。
    
    詳細については、[追加ノードのインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Install_additional_nodeCLI)を参照してください。
4. 各追加ノードを、その上で実行したいプロセスで構成します。これらプロセスには 2 番目の Tableau Server リポジトリのコピー、 2 番目のデータ エンジンおよびファイル ストア、さらにゲートウェイの追加インスタンスが含まれなくてはなりません。
    
    詳細については、[追加のノードを構成する](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm#Config_additnl_nodeCLI)を参照してください。
5. 調整サービス アンサンブルを展開します。
    
    詳細については、[調整サービス アンサンブルの展開](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_zk.htm)を参照してください。
6. 調整サービスを実行しているすべてのノードにクライアント ファイル サービスを追加します。
    
    詳細については、[クライアント ファイル サービスの構成](https://help.tableau.com/current/server-linux/ja-jp/distrib_cfs.htm)を参照してください。
7. (オプション) ロード バランサーを構成します。
    
    詳細については、[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)を参照してください。

3 ノード HA インストール環境を作成する方法の詳細については、[例: 3 ノード HA クラスタのインストールおよび構成](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_install_3node.htm)を参照してください。

## 最初のノードに障害が発生した場合

初期ノードに問題があり、他のノードに冗長プロセスがある場合、Tableau Server が引き続き実行できるという保証はありません。

- Tableau Server は、第一ノードに障害が発生してから最大 72 時間、ライセンス サービスの欠如によって他のプロセスが影響を受け始める前まで、実行を継続することができます。初期ノードでエラーが発生しても、ユーザーは引き続きサインインしてコンテンツを表示および使用することはできますが、管理コントローラーへのアクセス権がなくなるため、Tableau Server の再構成ができなくなります。
- ATR 用に構成された Tableau Server 2021.4.2 (またはそれ以前) のバージョンを実行している場合、第一ノードに問題が発生すると、すべてのサーバー機能が使用できなくなります。これは、初期ノードに問題がある場合でも、意図的に初期ノードを停止している (たとえば、システムレベル パッチを適用するために) 場合でも当てはまります。

冗長プロセスで構成されている場合でも、_初期ノードに障害が発生すると、Tableau Server が機能し続けることができなくなる可能性があります_。これは、インストールが高可用性用に構成されている場合でも当てはまります。つまり、できるだけ早く、2 つの固有のプロセスを別の実行中のノードに移動させる必要があります。相対的に時間が足りず復元できないという理由で初期のノードに失敗が起きる場合 (修正できるハードウェアのエラーなど)、まずは以下の手順を実行せずにノードのバックアップを試行する必要があります。

## 最初のノードの障害を復旧する

Tableau Server をインストールすると、最初のノードにはそのノードだけにインストールされる 2 つのサービス (ライセンス サービスと TSM コントローラー) が含まれています。最初のノードで問題が発生した場合、Tableau Server は、高可用性を実現するように構成されていたとしても、機能を継続できない場合があります。TSM コントローラーとライセンス サービスを既存の構成されたノードに移動することで、最初のノードに障害が起きた状況から復旧する事ができます。これにより、クラスタ内に既に所有しているリソースを使って障害から復旧できます。最初のノードに障害が発生したときに備えて、スタンバイの最初のノードを構成しておかないですみます。

最初のノードの障害から復旧する方法について詳細は、[初期ノードの障害からの回復](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_init_node_fail.htm)を参照してください。

## 追加のノード上で調整サービス アンサンブルを構成する

複数ノードに調整サービスを構成すると、プロセスの複製が追加されるため、調整サービス ノードのいずれかの問題に起因してサーバー ダウンタイムが生じる可能性が低くなります。クラスタに調整サービス アンサンブルを展開する方法の詳細については、[調整サービス アンサンブルの展開](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_zk.htm)を参照してください。

## 追加のノードにクライアント ファイル・サービス (CFS) を追加する

Tableau Server には、クライアント ファイル・サービス (CFS) の少なくとも 1 つのインスタンスが必要です。CFS の追加のインスタンスを追加すると、プロセスの複製が追加されるため、いずれかの CFS ノードの問題に起因するサーバー ダウンタイムが生じる可能性が低くなります。調整サービスを展開する各ノードで CFS のインスタンスを構成することをお勧めします。他のノードで CFS を構成する方法の詳細については、[クライアント ファイル サービスの構成](https://help.tableau.com/current/server-linux/ja-jp/distrib_cfs.htm)を参照してください。

## Tableau Server サービス ライセンス チェック

Tableau Server をインストールする際には、多数のプロセスがインストールされます。これらのプロセスには、有効な Tableau Server ライセンスを必要としているものと、必要としていないものがあります。有効な Tableau Server ライセンスが必要な Tableau Server のサブセットは、"ライセンス プロセス" と見なされます。

ライセンス プロセスが開始または再開するとき、プロセスは初期ノードのTableau Serverライセンス マネージャーに有効なライセンスがあるかどうかを確認します。ライセンス マネージャーがライセンスを検証する際、プロセスは完全に機能し、他の Tableau Server プロセスからの要求に対応できます。ライセンス マネージャーからライセンス プロセスに確認が届いたら、プロセスは 72 時間、またはプロセスが再開するまでライセンスを再確認する必要はありません。プロセスがライセンスを検証できない場合 (たとえば、プライマリ ノードが使用できない場合など) は実行することはできますが、ライセンスが確認されるまで引き続き有効なライセンスのチェックを行います。ライセンス確認が最後にいつ行われたかを調べるには、 `/var/opt/tableau/tableau_server/data/tabsvc/logs/licenseservice`ディレクトリのログファイルを参照してください。ライセンス プロセスについての詳細情報は、[ライセンス プロセス](https://help.tableau.com/current/server-linux/ja-jp/processes.htm#LicensedProcess)を参照してください。

## このセクションの他の記事