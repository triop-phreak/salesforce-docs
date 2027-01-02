---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8027595e174af646bdc933341d06abd4c9d2fd76de19769bef236f8965a659f
title: Tableau Next 概要
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d90eb6b649a918e0a95e784d5b9c689f4cdb78b7de4ca5778122df14f3928af9
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# Tableau Next 概要

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

Tableau Next は、統合されたデータレイヤーと信頼できるセマンティクスで構築され、Salesforce と Agentforce を統合する、柔軟な API ファーストの分析プラットフォームです。Tableau Next が Tableau とどのように連携するのかについて知りたいですか? 「[Tableau の製品と機能](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_tableau_product_overview.htm)」を参照してください。

**ヒント:** Tableau Next の詳細については、Salesforce ヘルプ センターの[「Tableau Next ドキュメント」](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5)を参照してください。

Tableau Next は、[アセット](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5)に対する組織単位を[ワークスペース](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5)とする概念で構成されています。アセットは、分析で使用する「要素」であり、データから始まり、セマンティクスで強化され、次に Viz とメトリクスで分析され、最後にダッシュボードで表示されます。

アセットの種類と、アセットが作成されて配置される場所:

- **[データ](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)**は、常に Data 360 のオブジェクト (DMO、DLO、CIO、または DLO として保存される CSV) です。詳細については、「[データに関する重要な用語と概念](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)」を参照してください。
- **[セマンティック モデル](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)**は、Data 360 または Tableau Next で作成できます。これらは、セマンティック モデル ビルダーを使用して作成します。
- **[メトリクス](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)**は、Data 360 または Tableau Next のいずれかのセマンティック モデルから作成します。
- **[Viz](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** は Tableau Next で作成します。Viz は、ビジュアライゼーション ビルダーで作成します。
- **[ダッシュボード](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)**は Tableau Next で作成します。ダッシュボードは、ダッシュボード ビルダーで作成します。

![](/tableau/current/ja-jp/tableau-next/ja-jp/Img/tab_next_data.png)

分析は、実際に見て行動に移すまで役に立ちません。Tableau Next のアセットの[共有と埋め込み](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5)は、[Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm) などのワーク フローの中で行います。また、[Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) が組み込まれているため、分析の作成や利用を支援するエージェントをすぐに利用できます。

## 分析アセットを整理、構築、共有するためのワークスペース

ワークスペースには、これらのアセットを直接含めることも、アセットへの参照を含めることもできます。アセットは、ワークスペース自体、別のワークスペース、または Data 360 に配置できます。アセットへの参照は、ワークスペースの外部にあるアセットへのリンクです。ワークスペース内のアセットのリストは、分析に一緒に使用できる要素のリストです。

![さまざまなアセット タイプを表示するワークスペース](/tableau/current/ja-jp/tableau-next/ja-jp/Img/tableau_next_workspace.png)

一般的な規則として、アセットの独自の集まりが必要な個別のプロジェクトで作業するときは、常に新しいワークスペースを作成します。関連する分析に同じアセットの集まりが必要な場合は、同じワークスペースを使用できます。分析の質問が異なる場合、同じアセットの一部が関連している場合でも、別のワークスペースを作成すると便利です。

アセットは単一のワークスペースに存在する必要があります。既存のアセットへの参照を追加することで、複数のワークスペースで使用できます。他のワークスペースに参照として追加したアセットは、簡単にアクセスできるようブックマークされるだけで、コピーはされません。

## ワークスペース内のアセットの種類

**データ**は、Data 360 内にある場合もあれば、外部にあって Data 360 オブジェクトによって参照される場合もありますTableau Next のワークスペースは、単にデータへの接続情報を保持するだけです。

- Tableau Next は、Data 360 の DMO (データ モデル オブジェクト)、DLO (データ レイク オブジェクト)、CIO (計算済みインサイト オブジェクト) に接続できます。
- CSV ファイルをTableau Nextワークスペースに接続し、そのデータを DLO として Data 360 にアップロードして保存することもできます。

Tableau および Tableau Next のコンテキストでデータをさらに深く掘り下げるには、[データに関する重要な用語と概念](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)を参照してください。

**セマンティック モデル**は、セマンティック レイヤーを形成し、データ モデル (どの DMO を使用し、互いにどのように関連するか) とデータのビジネス定義 (フィールド名、集計、計算など) で構成されます。根本的には、セマンティクスは、生データにコンテキストを提供することで意味を付加します。セマンティック モデルは、Tableau Next および Data 360 にある、セマンティック モデル ビルダーを使用して構築されます。Tableau セマンティクスは、セマンティック モデルを強化するテクノロジーであり、分析に必要なクエリも制御します。

Tableau および Tableau Next のコンテキストにおけるセマンティック モデルの詳細については、「[データ セマンティクスの要点](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_sf_datacloud_terms.htm#semantics-essentials)」を参照してください。

**メトリクス**は、Tableau Next または [Data Cloud](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) のセマンティック モデルに基づいて構築され、メジャーへの変更を経時的に追跡するための合理的な方法です。メトリクスは、さまざまなディメンションでグループ化したり、フィルタリングしたりすることができます。Viz とは異なり、メトリクスには一貫した書式があり、データの主要なトレンドを一目で把握できます。

**Viz** は分析の単位です。Viz は、ビジュアライゼーション ビルダーでドラッグ&ドロップして作成する 1 つのチャートまたはグラフです。たとえば、棒グラフ、折れ線グラフ、散布図などです。

**ダッシュボード**には、Tableau Next または Data 360 のメトリクス、Tableau Next の Viz、およびテキスト、フィルター、ボタンなどのダッシュボード固有のウィジェットを含めることができます。ダッシュボードには、Salesforce フローで駆動するアクションを取り込むこともできます。ダッシュボードは書式を設定でき、Viz よりも多くのコンテキストを追加できるため、ビジネス ユーザーが利用するほとんどの分析には、Viz よりもダッシュボードの方が向いています。

## Tableau Next を使用する

### データとセマンティクスがある場所

[Tableau Next と Tableau](https://help.tableau.com/current/online/ja-jp/tableau_next_tableau_product_overview.htm) の統合がさらに強化されるにつれ、データがどこに保存されていても、好きな場所で分析できる機能が追加されています。

データとは別の場所で分析しようとするのはなぜでしょうか？それは、次のようにさまざまな理由から、データとは別の環境で分析する必要性が生じるためです。

- より慣れ親しんだ環境で作業したい。
- 特定のプラットフォームでのみ利用できる機能を使用する必要がある。
- 消費者がアクセスできる場所で分析を行いたい。

### 相互運用性

Tableau Cloud、Tableau Server、および Tableau Desktop には、Tableau Semantics のセマンティック モデルにアクセスして利用するための[「Tableau Semantics コネクタ」](https://help.tableau.com/current/pro/desktop/ja-jp/examples_tableau_semantics.htm)が用意されています。

Tableau Next には、Tableau Cloud サイトで[パブリッシュされたデータ ソース (PDS) からのセマンティック モデル](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5)を作成する機能があります。

- **注**: パブリッシュされたデータ ソースからセマンティック モデルを作成するには、Salesforce ユーザーと Tableau Cloud ユーザーとの間のリンクが必要です。詳細については、Salesforce ヘルプの[「Salesforce と Tableau 間の信頼の設定」](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5)を参照してください。

### 分析のための Agentforce

Agentforce は Tableau Next の不可欠な要素です。[Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5) を使用すると、Data Pro、Concierge、および Inspector で、データをより迅速にインサイトに変えることができます。

### Tableau Next サイト管理者のためのセットアップ

Tableau Next は Data 360 と密接に統合されています。アナリストや分析の利用者が Tableau Next を使用するには、いくつかのステップが必要です。

1. Tableau Next の Data 360 の設定
2. Tableau セマンティクスを設定する
3. Tableau Next 管理者を作成する
4. Tableau Next を有効にする
5. ユーザーに Tableau Next パーミッション セットを割り当てる

詳細については、Tableau Next ヘルプの[「管理者: 設定」Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5)または Tableau ヘルプの[Tableau Nextセットアップガイド](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide.htm)を参照してください。