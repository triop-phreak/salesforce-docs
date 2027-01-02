---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6410a0855b250d22226b97446aefe06aafee99c973c6750c417e6486964bce5
title: "ステップ 3: 生成 AI の有効化"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91385b6545267fafd209b151a4f9caa9554e2a527ec82d1114545c6995e7b646
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 3: 生成 AI の有効化

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Salesforce 管理者

**このステップについて:** 必須ではありませんが、Tableau Next の多くの不可欠な機能では AI が使用されています。このステップは、Analytics Agent、Data Pro、Concierge、AI 支援モデリングを使用する予定の場合、またはフィードバックと監査データの取得を計画している場合に実行する必要があります。

**注:** このステップはオプションですが、Tableau Next の全機能を利用することを強くお勧めします。

## Einstein 生成 AI の設定

**目的:** Einstein をオンにして、Salesforce 全体で生成 AI 機能を使用します。

設定方法

1. \[設定\] の \[クイック検索\] ボックスに「Einstein 設定」と入力し、\[Einstein 設定\] を選択します。
2. \[Einstein をオンにする\] を有効にします。

**注:** Einstein 設定 が見つからない場合は、使用する予定の生成 AI 機能の前提条件を組織が満たしていることを確認してください。具体的なサポートについては、Salesforce アカウント エグゼクティブ (AE) にお問い合わせください。

詳細:「[Einstein 生成 AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)」

## Einstein Trust Layer の設定

**目的:** Einstein Trust Layer で、AI 機能のプライバシーとセキュリティを強化します。

設定方法

1. \[設定\] の \[クイック検索\] ボックスに、「`Einstein`」と入力し、\[Einstein Trust Layer\] を選択します。Trust Layer の設定ページには 2 つのタブがあり、1 つは LLM データ マスキング用、もう 1 つはコンテンツの安全性とセキュリティ用です。
2. データ マスキングは既定で有効になっています。\[データ マスキング\] タブで、データ マスキングがオフになっている場合は有効にし、Einstein Trust Layer で機密データを検出してマスキングできるようにします。データ マスキングに使用できるさまざまなオプションを理解するには、ページ上部のコンテンツを確認してください。個々のエンティティまたはカテゴリは、オンとオフを切り替えることができます。変更が反映されるまでに数分かかることがあります。データ マスキングはエージェントに対して無効になっています。

## Einstein 生成 AI のデータ収集と保存をオンにする

**目的:** フィードバックと監査データを保存するために必要です。

設定方法

1. \[設定\] の \[クイック検索\] ボックスに「`Einstein Audit` (Einstein 監査)」と入力し、\[Einstein 監査、分析、モニタリングの設定\] を選択します。
2. \[Einstein の監査、分析、モニタリングの設定\] ページで、\[監査とフィードバック\] をオンにします。
3. 監査データおよびフィードバック データを保管するターゲットの \[[データ スペース](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm)\] を選択します。
4. Data Cloud One コンパニオン接続を使用して組織を Data Cloud に接続している場合、コンパニオン組織で共有されているデータ スペースのみが表示されます。
5. [事前に作成されたレポートとダッシュボードがインストールされ、使用可能である](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm)ことを確認します。インストールが完了するまでに数分かかることがあります。
6. 機密性の高い収集データへのアクセスを保護する場合は、「[監査オブジェクトおよびフィードバック オブジェクトに対するデータ ガバナンス パーミッションの実装](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5)」を参照してください。

データの収集と保存はいつでもオフにできます。データの収集と保存をオフにすると、データを収集するデータ ストリームが一時停止します。

Einstein 生成 AI の詳細については、「[Einstein 生成 AI のデータの収集と保存をオンにする](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm)」を参照してください。

## Agentforce の有効化

**目的:** AI エージェントの構築、カスタマイズ、テスト、起動を開始します。

設定方法

1. \[設定\] の \[クイック検索\] ボックスに「エージェント」と入力し、\[Agentforce エージェント\] を選択します。\[設定\] に \[エージェント\] が表示されない場合は、組織で Einstein 生成 AI が有効になっていることを確認します。

1. Agentforce を有効にするには、\[Agentforce\] をオンにします。

## これで完了です。

おめでとうございます! Tableau Next で AI 機能を構成する準備が整いました。

「[ステップ 4: Tableau NextAI 機能の有効化](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_enable_tua_ai.htm)を有効にする」_に進んでください_

## リソース

- [「Tableau Next の Einstein 生成 AI の有効化」](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Einstein 生成 AI の設定](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Einstein Trust Layer の設定](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [「Einstein 生成 AI の監査とフィードバックの設定」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Agentforce の有効化](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)