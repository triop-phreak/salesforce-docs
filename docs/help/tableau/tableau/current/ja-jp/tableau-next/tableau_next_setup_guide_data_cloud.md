---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd6034e4cd3cdf239aee58ead1602d3b0258c33a6a86aac85d48d80dcbd58fc3
title: "ステップ 6: Data Cloud でデータを接続、変換、調和させる"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dd5bc1dcb79ef8f8599f7d67913a70d9fc903e598a101a24f1c1c8bf1bad636
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 6: Data Cloud でデータを接続、変換、調和させる

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Data Cloud アーキテクトのパーミッション セットを持つすべてのユーザー。

**このステップについて:** Tableau Next は、Data Cloud のデータに依存しています。Tableau Next のすべての機能を使用するには、操作の対象となるデータが必要です。ただし、これらのステップをセットアップの一部として実行する必要はありません。

**注:** Data Cloud は、それ自体が複雑で強力な製品です。Data Cloud と Tableau Next は Data Cloud のデータがなければ機能しないため、Data Cloud にデータを追加する一般的なステップを以下に示します。このページの情報は大まかな内容であり、実装するには十分な情報ではありません。細かな内容と手順については、より詳細なドキュメントを参照してください。

### Data Cloud へのデータの取り込み

**目的:** Data Cloud を使い始めるには、データ ソースを接続します。データを取り込むと、データは元の形式で Data Cloud に取り込まれ、データ レイク オブジェクト (DLO) として保存されます。

設定方法

1. 「[Data Cloud 戦略の計画](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm)」
2. 「[データの接続](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)」

詳細: 「[Salesforce データ用語の理解](https://help.tableau.com/current/online/ja-jp/tableau_next_sf_datacloud_terms.htm)」

### データ モデル オブジェクト (DMO) の設定

**目的**: データ モデル オブジェクト (DMO) を作成、表示、管理します。DMO は Data Cloud の基本です。DMO を作成したり操作したりする前に、DMO に関連する定義、概念、およびリソースをよく理解しておいてください。

設定方法

1. 「[データの準備とモデル化](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm)」
2. 「[DMO の作成、表示、管理](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm)」

## セマンティック モデルの作成

**目的:** Tableau セマンティクスは Data Cloud の新しいレイヤーであり、すべてのビジネス メトリクスを定義、管理、クエリすることができます。Tableau セマンティクスは Data Cloud のデータ ソース上で動作し、Data Cloud からデータを取得するすべての消費エクスペリエンスを強化します。Data Cloud に接続または取り込むすべてのデータ ソースに適用され、すべての消費レイヤーに対して信頼できる唯一の情報源として機能します。

設定方法

1. Data Cloud の \[セマンティック レイヤー\] タブで、\[**新しいモデル**\] をクリックします。
2. \[**新しいモデルで開始**\] を選択し、\[**次へ**\] をクリックします。
3. セマンティック モデルのデータ オブジェクトを選択します。
4. セマンティック モデルに含めないフィールドの選択を解除します。
5. \[**次へ**\] をクリックし、モデルの情報を入力します。
6. モデルにわかりやすい名前と API 参照名を付け、必要に応じて説明を入力します。モデルを作成したら、後で API 参照名を変更することはできません。
7. \[**作成**\] をクリックします。
8. モデルを作成したら、データ オブジェクトを追加し、定義を変更できます。

詳細については、[「Tableau Next でセマンティック モデルを作成する」](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)を参照してください。

## 分析エージェントの準備の有効化

**目的:** オプションですが、Concierge では必須です。このタスクを実行して、モデルの準備状況を検証し、成熟したモデルとしてマークし、分析エージェントで使用できるようにマークします。

設定方法

1. Data Cloud の \[セマンティック レイヤー\] タブで、関連するセマンティック モデルの名前をクリックして選択します。
2. セマンティック モデル ビルダーで、クリップボード アイコン ![クリップボード アイコン。](/tableau/current/ja-jp/tableau-next/ja-jp/Img/TabNext_Analytics_Agent_Readiness.png) をクリックします。\[分析エージェントの準備\] 画面が開きます。
3. チェックリストの各項目を読みます。独自の判断に基づいて、各項目のチェックボックスをオンにして、セマンティック モデルが推奨条件を満たしていることを確認します。
4. すべてのボックスがオンになって初めて、\[有効化\] ボタンがアクティブになります。
5. セマンティック モデル ビルダーに、分析エージェントがこのセマンティックモデルに基づいて質問に答えられることを示すツール ヒントが表示されます。

詳細については、[「分析エージェントの準備の有効化」](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)を参照してください。

## これで完了です。

おめでとうございます! ここまでで、データを Data Cloud に取り込み、データ モデル オブジェクトを設定し、セマンティック モデルを作成してデータにビジネス上のコンテキストを追加しました。

[ステップ 7: ビルドアウト Tableau Next](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_build.htm)_に進む_

## リソース

- Data Cloud の「[データの接続](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)」
- ビデオ: 「[Data Cloud クイック スタート ガイド](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)」
- Trailhead: 「[システム管理者のための Data Cloud 設定](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)」
- [「Data Cloud を使い始める」](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [「Data Cloud の制限とガイドライン」](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: 「[ナビゲーションの設定](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)」
- ワークシート: 「[Data Cloud のチェックリストと考慮事項](https://resources.docs.salesforce.com/rel1/doc/ja-jp/static/pdf/Data_Cloud_Checklist.pdf)」(pdf)

- 「[Data Cloud: コネクタと統合](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm)」(ネイティブに利用可能なコネクタ、コネクタ サービス、統合、エンタープライズ データの完全なリスト)
- [「Data Cloud の設定と保守」](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)