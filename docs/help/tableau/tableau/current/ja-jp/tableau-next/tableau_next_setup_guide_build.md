---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e127a9ec2cba310065b0715c366a169ecf0d2ef908ecdf99e5c613facc007f11
title: "ステップ 7: ビルドアウト Tableau Next"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c32b9ab5f3b181c727ff7902a7f6a1c3669b78835177c7cb202718b008f05a46
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 7: ビルドアウト Tableau Next

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Tableau Next 管理者、Tableau Next プラットフォーム アナリスト、または Tableau Next セルフサービス アナリストの権限セットを持つユーザー。

**このステップについて:** 設定が完了し、機能が有効になると、ユーザーやチームは Tableau Next でデータを分析してアクションを実行する準備が整います。

## ワークスペースを作成する

**理由:**Tableau Next では、すべてがワークスペース内で作成されます。ワークスペースは、アナリストが分析アセットを作成および再利用して、データに関する質問に答えるための柔軟な場所です。

作成する方法

1. Tableau Next ホームページで、\[新規ワークスペース\] をクリックします。
2. ワークスペースに名前を付けます。
3. ワークスペースの説明を追加します。

詳細情報: [Tableau Next ワークスペースでのデータの分析](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## データをワークスペースに接続する

**接続する理由:** Tableau Next は、Data Cloud のデータに依存しています。そのため、Data Cloud の既存のアセットにアクセスしたり、Tableau Next から Data Cloud にデータ (CSV ファイルや Excel ファイルなど) をアップロードしたりします。

接続する方法

1. 既存のデータ アセットを追加します。
    
    1. \[ワークスペース\] タブで、\[追加\] をクリックしてから \[既存のアセット\] を選択します。
    2. \[Select an Object to Add (追加するオブジェクトを選択)\] ウィンドウで、アップロードするアセットを選択します。
    3. 検索を絞り込むには、アセットをタイプでフィルタリングするか、検索ボックスに名前を入力します。
    4. \[選択\] をクリックします。
2. ファイルをアップロードします。
    
    1. 新しいワークスペースで、\[新規データに接続\] をクリックしてから \[ファイルをアップロード\] をクリックします。
    2. 既存のワークスペースで \[追加\] をクリックし、\[新規データ\] を選択してから \[ファイルをアップロード\] をクリックします。

詳細情報: [Tableau Next ワークスペースへのデータの追加](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## セマンティック モデルを作成する

**作成する理由:** セマンティック モデルを使用すると、データは信頼できる唯一の情報源に統合され、Salesforce 全体でアクセスできるようになります。セマンティック モデルは、データを標準化されたビジネス用語およびロジックにマッピングすることで、Salesforce 全体でデータを一貫性のある方法で解釈できるようにします。

作成する方法

1. ワークスペースで \[追加\] をクリックし、\[新規セマンティック モデル\] を選択します。
2. リレーションを作成する対象のデータ モデル オブジェクトを選択し、\[選択\] をクリックします。
3. 別のデータ・オブジェクトを追加するには、\[Data Object (データ・オブジェクト)\] の下にあるプラス アイコンをクリックします。
4. 共通のフィールドに基づいてデータ オブジェクトを接続する場合は、リレーションを作成することができます。これは手動で行うことも、Einstein に[リレーションを提案](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)してもらうこともできます。
5. \[Show Suggestions (提案を表示)\] をクリックして、提案を確認し、必要に応じて適用します。\[Suggested Relationships (提案されたリレーション)\] の切り替えを使用して、提案のオンとオフをいつでも切り替えることができます。
6. データ オブジェクト、計算フィールド、パラメーター、論理ビューを追加して、モデルの構築を続けます。詳細については、[「セマンティック モデルでデータを構造化する」](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)を参照してください。

**注:** コンシェルジュを使用して、メトリクスの詳細とダッシュボードを自然言語で探索する場合は、メトリクスまたはダッシュボードの構築元のセマンティック モデルで、分析エージェントの準備を有効にする必要があります。

詳細情報: [セマンティック モデルについて](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## メトリクスを定義して追加する

**定義して追加する理由:** メトリクスは、経時的に追跡できるビジネス KPI であり、パフォーマンスやビジネス プロセスを評価するために使用できます。メトリクスは、1 つまたは複数のメジャーから派生します。センチメントは、メトリクス (たとえば、上昇トレンドが肯定的か、または否定的か)、集計 (たとえば、合計、非累計、平均、最小、最大など)、その他のビジネス コンテキストに適用できます。

定義して追加する方法

1. ワークスペースで、メトリクスの定義に使用するモデルを開きます。
2. 新しいメトリクスを作成するには、\[新規\] ドロップダウンから \[メトリクス\] を選択します。
3. メトリクスを定義します。詳細については、[「Data 360 でセマンティック モデルのメトリクスを作成する」](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)を参照してください。

詳細情報: [メトリクスについて](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Viz とダッシュボードを作成する

**作成する理由:** Tableau Next は、ビジュアル分析のためのプラットフォームです。Tableau Next でデータを分析するには、Viz とダッシュボードが欠かせません。

作成する方法

Viz やダッシュボードの作成は、このガイドの 1 つのステップバイステップ セクションで説明するには複雑すぎます。以下のヘルプ ドキュメントを読んで、Tableau Next で機能豊富な Viz やダッシュボードを作成する方法を理解してください。

- [Tableau Next でインサイトに満ちたビジュアライゼーションを構築する](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Viz は、データをチャートやグラフで視覚的に表現したものです。Viz は、データを探索して分析するための強力な方法です。Tableau Nextでは、豊富な機能、フィルター、計算、アクションを備えた Viz を作成できます。

- [Tableau Next を使用した効果的なダッシュボードの作成](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Tableau Einstein ダッシュボードは、必要となる重要なすべての情報に関して、明確かつ直感的な概要を提供することで、ワークフローを合理化するように設計されています。パフォーマンス メトリクスを追跡している場合であっても、タスクを管理している場合であっても、重要なデータを監視している場合であっても、ダッシュボードはすべての情報を 1 か所にまとめます。

## アセットを共有して埋め込む

**共有して埋め込む理由:** ワークスペースとアセットを他のユーザーと共有します。Tableau Next メトリクスとダッシュボードを Lightning ページに埋め込みます。

共有して埋め込む方法

1. Tableau Next のアセットをユーザーと共有する
    
    1. ワークスペース、ダッシュボード、Viz、またはセマンティック モデルで、\[共有\] をクリックします。
    2. \[Manage Access (アクセスの管理)\] タブで、共有するユーザーの名前を入力し、ユーザーを選択します。
    3. ワークスペースの場合は、ユーザーに対して \[Viewer\] または \[エディター\] のロールを選択します。他のアセット タイプでは、\[Viewer\] ロールのみを使用できます。
    4. \[追加\] をクリックします。
    5. \[完了\] をクリックしてダイアログを閉じます。
2. Tableau Next ダッシュボードを Lightning ページに追加します
    
    1. ダッシュボードを埋め込む Lightning ページで、\[Setup (設定)\] アイコンをクリックし、\[Edit Page (ページの編集)\] を選択します。
    2. \[Lightning アプリケーションビルダー\] コンポーネント パレットで、\[Tableau Next ダッシュボード\] を選択し、コンポーネントをページにドラッグします。
    3. コンポーネントのプロパティ パネルで、ダッシュボードのドロップダウン リストを使用して、埋め込むダッシュボードを選択し、残りのプロパティを構成します。
    4. コンポーネントを埋め込んだら、Lightning ページを保存して有効化します。
3. Tableau Next ダッシュボードを Lightning ページに追加します
    
    1. メトリクスを埋め込む Lightning ページで、\[Setup (設定)\] アイコンをクリックし、\[Edit Page (ページの編集)\] を選択します。
    2. \[Lightning アプリケーション ビルダー\] コンポーネント パレットで、\[Tableau Next メトリクス\] を選択し、コンポーネントをページにドラッグします。
    3. コンポーネントのプロパティ パネルで、プロパティを構成します。
    4. コンポーネントを埋め込んだら、Lightning ページを保存して有効化します。

詳細情報: [共有と埋め込み](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## これで完了です。

おめでとうございます! Tableau Next で分析コンテンツを作成しました。

## リソース

- [Tableau Next ワークスペースでのデータ分析](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Tableau Next へのデータの追加](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [提案されたリレーションを使用してリレーションを作成する](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [分析エージェントの準備の有効化](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [セマンティック モデルでデータを構造化する](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [セマンティック モデルについて](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [データ 360 でセマンティック モデルのメトリクスを作成する](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [メトリクスについて](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Tableau Next でインサイトに満ちたビジュアライゼーションを構築する](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Tableau Next を使用した効果的なダッシュボードの作成](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [共有と埋め込み](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)