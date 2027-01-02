---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec8e89267e430347fd3190e3c99781c29dbd2f5562bba90e464b44905bc037b4
title: Pulse の Tableau Agent を試す
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/ja-jp/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a46b95c2ab9d6563fcf4eb6aec36e0808bd0470cec94dece98a7056fd00894e8
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Pulse の Tableau Agent を試す

**注:** Pulse では「拡張 Q&A (詳しく学ぶ)」の名称が「Tableau Agent」に変更されました。機能は同じままです。変更されたのは名前だけです。今後のリリースで名称が変更される予定です。

\[AI を試す\] では、既存の Tableau Cloud サイトを対象として、一部の Tableau Agent 機能を 60 日間トライアルで利用できます。このトライアルには Pulse の Tableau Agent が含まれています。Pulse の Tableau Agent を使用すると、ユーザーは会話形式でメトリクスのグループを探索し、インサイトを得ることができます。トライアル期間中、ユーザーが質問できる回数に制限はありません。Pulse の Tableau Agent の詳細については、[Tableau Pulse で質問してインサイトを発見する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm)を参照してください。

トライアル期間以外では、Pulse の Tableau Agent を利用するには、Tableau+ ライセンス エディションが必要です。トライアル期間の終了後、Tableau+ ライセンス エディションを購入して、ユーザーが引き続きアクセスできるようにするには、営業担当者に連絡してください。

\[AI を試す\] は、既存の Tableau サイトで Pulse の Tableau Agent をテストする唯一の方法です。\[AI を試す\] では、Web 作成の Tableau Agent やダッシュボードの Tableau Agent など、他の Tableau の AI 機能にはアクセスできません。Tableau のこれらの AI 機能をテストする唯一の方法は、新しい Tableau Cloud サイトのトライアル版を使用することです。既存の Tableau サイトでこれらの機能をテストする方法はありません。詳細については、[Tableau Cloud の新しいサイト トライアルで Tableau AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#GenAI_trial)を参照してください。

Tableau Pulse 向けに追加された Tableau の AI 機能は、インサイト サマリーと、質問をするときのセマンティック マッチングの 2 つです。これらの機能は Tableau+ ライセンス エディションがなくても利用できるため、\[AI の試用\] で有効にする必要はありません。

## Tableau の AI でデータを保護する仕組み

Pulse の Tableau Agent は Salesforce Einstein Trust Layer 上に構築されており、データを安全に保ちます。さらに、Pulse の Tableau Agent では Azure OpenAI を使用して、データ所在地と地域スケールを確保します。Einstein Trust Layer は、個人情報 (PII) などの機密データを検出し、大規模言語モデル (LLM) にプロンプトを送信する前にその PII を自動的にマスキングします。お客様のデータが LLM プロバイダーによって保持されたり、LLM のトレーニングに使用されたりすることはありません。Tableau の AI がデータをセキュリティで保護する方法の詳細については、[「Tableau の AI とデータの使用」](https://help.tableau.com/current/tableau/en-us/tableau_gai_data.htm)、[「Tableau の AI と信頼」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm)、[「Tableau の AI と Einstein Trust Layer」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm)を参照してください。

Einstein Trust Layer は、プロンプトとレスポンスのデータ、およびフィードバック データを収集します。この情報は監査目的で Salesforce Data 360 に安全に保存されますが、LLM プロバイダーと共有されることはありません。Einstein Trust Layer が収集するデータについての詳細は、[「生成 AI の監査およびフィードバック データについて」](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5)を参照してください。

## Pulse の Tableau Agent のトライアルを開始する

トライアルを開始する前に、サイトで Tableau Pulse がすでに設定されていることを確認してください。Tableau Pulse をオンにする方法については、[Tableau Pulse 用にサイトをセットアップする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm)を参照してください。

トライアルを開始した後は、一時停止することはできません。Pulse の Tableau Agent をオフにするか、Tableau Pulse を完全にオフにしても、トライアルは引き続き実行されます。

1. Tableau Cloud のナビゲーション パネルで \[設定\] を選択します。
2. \[Tableau の AI\] の \[AI を試す\] で、\[無料トライアルを開始\] を選択します。トライアルを開始すると、サイトで Pulse の Tableau Agent と Tableau Prep の Tableau Agent が有効になります。Tableau Prep の Tableau Agent の詳細については、[「Tableau Agent の使用を開始する」](https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm#launch-tableau-agent)を参照してください。
3. 設定ページの上部で \[保存\] を選択します。

トライアルには、これ以上の設定は必要ありません。Tableau の AI は Salesforce の Einstein 生成 AI を搭載していますが、トライアル期間中は Tableau サイトを Salesforce に接続する必要はありません。トライアルでは共用の Salesforce 組織に自動的に接続されます。これは、Tableau Pulse のインサイト サマリーが機能する仕組みと同じです。

### トライアル終了後の次のステップ

トライアル期間が終了すると、ユーザーは Pulse の Tableau Agent にアクセスできなくなります。Pulse の Tableau Agent へのリンクが含まれる過去のメール ダイジェストでは、そのリンクを開いても Pulse の Tableau Agent を起動できなくなります。トライアル期間中、Pulse の Tableau Agent は質問に回答すると、メトリクスを自動的に作成し、それらのメトリクスをフォローするようにユーザーに提案します。ユーザーは、トライアル期間中に作成されたメトリクスへのアクセス権を保持します。

Tableau+ ライセンス エディションを購入すると、Pulse の Tableau Agent への継続的なアクセス権をユーザーに付与できます。Tableau+ ライセンス エディションを購入すると、Pulse の Tableau Agent を強化するための専用の Salesforce 組織がプロビジョニングされます。その時点で、Tableau サイトを専用の Salesforce 組織に接続します。Salesforce 組織の設定とトライアル後の Tableau への接続の詳細については、[Tableau Cloud サイトを AI 用に設定する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab)を参照してください。

## トライアルを特定のユーザー グループに制限 (オプション)

既定では、Pulse の Tableau Agent はサイトのすべてのユーザーが利用できます。一部のユーザーだけが Pulse の Tableau Agent をテストできるようにするには、アクセスを特定のユーザー グループに制限します。

1. Tableau Cloud のナビゲーション パネルで \[設定\] を選択します。
2. \[Tableau の AI\] の \[機能別の AI 設定\] で、\[Pulse の Tableau Agent: 会話型分析でより深いインサイトを明らかにします\] の \[アクション\] (...) メニューを選択します。
3. \[ユーザー アクセス\] を選択します。
4. アクセスを制限するユーザー グループを選択してから、\[適用\] を選択します。
5. 設定ページの上部で \[保存\] を選択します。

## ユーザーをオンボードする

ユーザーが Pulse の Tableau Agent を最大限に活用できるよう、探索可能なメトリクスをフォローしていることを確認し、尋ねることができる質問の種類を理解できるようサポートします。

- メトリクス定義とメトリクスの作成については、[Tableau Pulse でメトリクスを作成する](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照してください。
- メトリクスにフォロワーを追加する方法については、[フォロワーの管理](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#Manage)を参照してください。
- Pulse の Tableau Agent へのアクセス方法の詳細については、[Pulse の Tableau Agent でメトリクスのグループを探索する](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#Explore)を参照してください。
- Pulse の Tableau Agent が回答できる質問のタイプの詳細については、[Pulse の Tableau Agent に関する質問の例](https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#example-questions)を参照してください。