---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ff7f63a405e3378eead9630d018f1cbd4d500250fb36132b2f359916b4193b0
title: "ステップ 4: Tableau NextAI 機能の有効化"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5844e645f7d31d6f2d800a573d0ee61cb4267e238eea3b01d4593d63d5a6ad7a
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 4: Tableau NextAI 機能の有効化

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Tableau Next 管理者、Slack 管理者

**このステップについて:** これらの機能はオプションですが、Tableau Next に不可欠な機能です。

## Agentforce for Analytics の設定

**目的:** Agentforce for Analytics には、複数の便利な機能が含まれています。Data Pro は、Tableau Next で計算フィールドを作成して微調整するのに役立ちます。セマンティック モデル キュレーションは、Tableau セマンティクスで関係の提案を取得し、関係を作成するのに役立ちます。Concierge: Analytics Q&A を使用すると、Agentforce パネル (メトリクス詳細ページまたはダッシュボード ビューにあります) で質問してデータを探索できます。Agentforce for Analytics とセットアップの詳細については、Tableau Next ヘルプの[「Agentforce for Analytics」](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm)を参照してください。

このステップは 4 つの部分から成ります。

設定方法

### Agentforce for Analytics の有効化

1. \[設定\] の \[クイック検索\] ボックスに「`Tableau Next`」と入力し、\[Tableau Next 機能\] を選択します。
2. \[Agentforce for Analytics\] を有効にします。
3. エージェント 機能を有効にします:
    
    1. Concierge: Analytics Q&A: データ分析のサブエージェントが含まれています
    2. Data Pro - セマンティック モデルの作成: Data Pro - 準備とモデリングのサブエージェントを含みます。
    3. インスペクター: プロアクティブ アラート: データ アラート管理のサブエージェントが含まれています

### 分析とビジュアライゼーションのテンプレートを使用したエージェントの作成

Tableau Next 管理者は、このエージェントを一度だけ作成する必要があります。

1. パーミッション セットを Tableau Next Admin ユーザーに追加します。
    
    1. \[設定\] の \[クイック検索\] ボックスで、「ユーザー」と入力して選択します。
    2. ユーザーを選択し、\[権限セットの割り当て\] をクリックします。
    3. \[割り当ての編集\] をクリックします。
    4. そのユーザーの Tableau Next 権限セットを選択します。パーミッション セットTableau Nextの詳細については、[Data 360 と Tableau Next の権限セットをユーザーに割り当てる](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_configure_data_cloud.htm#Assign)を参照してください。
    5. \[Data Cloud アーキテクト\] 権限セットを選択し、\[追加\] をクリックします。
    6. \[Tableau Next 管理者\] 権限セットを選択し、\[追加\] をクリックします。
    7. 作業内容を保存します。
2. 分析とビジュアライゼーションのエージェントを作成し、データ分析とセマンティック モデル キュレーションのサブエージェントを追加します。
    
    1. \[設定\] の \[クイック検索\] ボックスに「エージェント」と入力し、\[Agentforce エージェント\] を選択します。
    2. \[新しいエージェント\] をクリックします。
    3. \[テンプレートから作成\] を選択し、\[分析とビジュアライゼーション\] テンプレートを選択して \[次へ\] をクリックします。
    4. テンプレートに付属するエージェントのサブエージェントとアクションを確認します。
    5. サブエージェントの追加:
        
        1. データ分析: \[データ分析\] アクションが含まれています。
        2. Data Pro - 準備とモデリング: \[計算フィールドの作成\] アクションと \[セマンティック データ モデルの作成\] アクションが含まれています
        3. データ アラートの管理: \[データ アラートの作成\] アクションが含まれます。
        
        追加したサブエージェントはエージェントに割り当てられ、Agentforce Builder の \[サブエージェント\] パネルに表示されます。
    6. \[次へ\] をクリックします。
    7. \[[システム メッセージ](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm)\] や \[[言語設定](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm)\] などのエージェントの設定を定義します。これらの設定は、会話でのエージェントの動作と提示方法を決定します。
    8. \[知識をもとに質問に回答する\] アクションで、エージェントの回答が根拠とするデータソースを選択し、\[作成\] をクリックします。詳細については、「[エージェントへのデータ ライブラリの割り当て](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm)」を参照してください。
    9. Agentforce Builder でエージェントをテストして、エージェントが期待どおりに動作し、[セキュリティ標準を満たしていること](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm)を確認します。
    10. 準備ができたら、[エージェントを有効化](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm)します。
3. エージェント アクセス用の新しい権限セットまたはプロファイルを作成します。
    
    権限セットまたはプロファイルを作成すると、分析とビジュアライゼーションの新しいエージェントにアクセスできるユーザーを制御できます。\[分析とビジュアライゼーションのエージェント\] で機能する権限セットがすでにある場合は、新しく作成する必要はありません。
    
    新しい権限セットを作成するには次の操作を実行します。
    
    1. \[設定\] の \[クイック検索\] ボックスに「権限セット」と入力して選択します。
    2. \[新規\] をクリックします。
    3. 権限セットの情報を入力します。
    4. 必要なパーミッションと設定を権限セットに追加します。詳細については、Salesforce ヘルプの「[権限セットの作成](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm)」および「[権限セットでの権限とアクセスの設定](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm)」を参照してください。
4. エージェントにアクセス権を付与します。
    
    1. \[設定\] の \[クイック検索\] ボックスに「`Agents`」と入力し、\[Agentforce エージェント\] を選択します。
    2. \[Agentforce エージェントの設定\] ページで、エージェントの名前をクリックして \[詳細\] ページを開きます。
    3. \[エージェントの詳細\] ページで、\[エージェント アクセス権\] タブを選択します。
    4. \[エージェント アクセス権\] タブは、Agentforce 従業員エージェントにのみ表示されます。
    5. \[エージェント アクセス権のある権限セット\] で、\[追加\] をクリックします。
    6. 前のステップで作成した権限セットを検索します。
    7. \[追加\] をクリックします。

エージェントが、選択した権限セットに割り当てられます。更新されたアクセス権を \[エージェント アクセス権\] タブで確認できるようになりました。

詳細については、[「従業員エージェント アクセス権の管理」](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)を参照してください。エージェント機能の完全なリストについては、オプションのセマンティック レイヤー機能を含め、「[Agentforce for Analytics の設定](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)」の「Agentforce for Analytics の有効化」セクションを参照してください。

これらのステップが完了すると、ユーザーは \[エージェントの選択\] をクリックして、Tableau Next の Agentforce から新しいエージェントを選択できます。

![Einstein Copilot ドロップダウンが開き、\[エージェントの選択\] メニューで \[分析とビジュアライゼーション\] が強調表示されています。](Img/tabnext_select_agent.png)

詳細:「[Agentforce for Analytics の設定](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)」

## Semantics AI の有効化

目的: Tableau セマンティクスの AI 支援モデリングに必要です。これには、Agentforce を使用した計算フィールド アクションの作成が含まれます。

設定方法

1. Tableau Next で \[管理\]、\[設定\] の順にクリックします。
2. \[全般\] ページで、次の 1 つ以上を有効にします。
    
    - セマンティック ビルトイン AI: セマンティック モデルの作成とメンテナンスが高速化、合理化されます。
    - セマンティック モデル AI 最適化 (ベータ版): セマンティック データ モデルが自動的にチェックされ、最適化の機会が検出されます。このツールは、AI を活用したエージェントと分析のモデル品質と信頼性を向上させるために、問題点を明らかにし、その解決策を提示します。
    - セマンティック記述ジェネレーター (ベータ版): 人工知能 (AI) を使用してセマンティック モデル エンティティの説明を下書きします。正確な説明によってエージェントの応答精度が向上します。保存する前に、必ず推奨内容を確認して編集してください。
    - Q&A のキャリブレーション (ベータ版): Tableau Next メニューからこのツールにアクセスして、コンシェルジュで質問をテストし、結果を検証して調整できます。

## これで完了です。

おめでとうございます! 作業フローの中で分析を行えるように、Tableau Next に強力なエージェント機能を構成しました。

「[ステップ 5: Slack とメトリクスのインサイト サマリーを設定して管理する](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_slack_insights.htm)」_に進んでください_

## リソース

- [Agentforce for Analytics の設定](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [「Agentforce 従業員エージェント テンプレートからのエージェントの作成」](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [「Einstein を使用した計算済みフィールドの作成」](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [「リレーションの提案」](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- コンシェルジュ: Tableau Next の Analytics Q&A [制限事項](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm)と[ベスト プラクティス](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [「従業員エージェント アクセス権の管理」](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)