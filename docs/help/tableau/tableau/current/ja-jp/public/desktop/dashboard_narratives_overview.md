---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c928d785dcf9148ee0fc64af67d589e4bd4d812ed797d531a2cb541927a24e
title: ダッシュボードの Tableau Agent
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3cd8d43d889e044da9c8d3b65ef3555eeda729ddcc573363bf9901aed68be11
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ダッシュボードの Tableau Agent

**注**: ダッシュボードの Tableau Agent は、Tableau Server バージョン 2026.3 以降で利用できます。OAuth 認証を使用するカスタム ゲートウェイ経由で LLM プロバイダーに接続している場合、ダッシュボードの Tableau Agent はサポートされません。Tableau Server でダッシュボードの Tableau Agent を使用するには、ベータ版にオプトインする必要があります。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

データ アナリストは、ビジネス ユーザーが最も重要な事項に対して行動を起こせるよう、データ インサイトをすばやく発見できるダッシュボードの作成に尽力します。しかし、利用者が適切なインサイトを見つけたり、注目すべき適切なデータを見つけるためにダッシュボードを調べたり、そもそもそのダッシュボードが自分に適したものかどうかを把握したりするのに時間がかかる場合があります。

さらに、質問をしたり、特定のデータ ポイントについてより深く掘り下げて理解したいと思う場合もあります。これにより、作成者には追加の作業が必要になる場合があります。

ダッシュボードの利用者に AI アシスタントを提供する、ダッシュボードの Tableau Agent をご紹介します。Tableau Agent を使用すると、ダッシュボードのデータの概要が提供され、ボタンをクリックするだけで関連するインサイトをすばやく得ることができます。ユーザーは、自然言語を使用してテキスト ボックスに質問を入力するだけで、基になるデータについて深く掘り下げた質問をすることもできます。

Tableau Agent を使用してダッシュボードを構築することはできません。ただし、ダッシュボードに関する短いサマリーやチャートごとのインサイトの提示、テキストや表を使用した質問への回答が可能です。

![Tableau Agent ペインが開き、概要、インサイト、質問への回答が表示されている Tableau ダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tab_gai_dashboard_all_264.1.png)

## 内容

ダッシュボードの Tableau Agent には 3 つの機能が含まれています。

- ダッシュボードの概要
- ダッシュボードのインサイト
- ダッシュボード Q&A

これらの機能はセキュリティを念頭に置いて設計されており、既存の Tableau パーミッション、アクセス制御、行レベル セキュリティのすべてに厳密に準拠しています。表示を許可したデータにのみ、他のユーザーはアクセスできます。これらの機能をすべて活用するには、ユーザーに AI へのアクセスとフル データ クエリのパーミッションを割り当てる必要があります。詳細については、[前提条件](#Prerequisites)を参照してください。

### ダッシュボードの概要

_Tableau Cloud (Tableau Cloud+ または Tableau+ を使用) および Tableau Server バージョン 2026.3 (Tableau Server+ を使用) 以降でサポートされています。_

ダッシュボードの概要は、ダッシュボード内のビジュアライゼーションをスキャンし、ダッシュボードの内容を閲覧者に伝えるサマリーを返します。これにより、ダッシュボードの利用者はダッシュボードに関するコンテキストを把握し、すぐに使用を開始して、ダッシュボードが自分に適したものであることを確認できます。

ダッシュボードの作成者は、ダッシュボードごとにこの機能のオンとオフを切り替えることができます。ダッシュボードの Tableau Agent の機能を構成するオプションは、Tableau Desktop、および Tableau Cloud と Tableau Server の Web 上で利用できます。

![Tableau Agent が開いていて、ダッシュボードのサマリーが表示されている Tableau ダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tab_gai_dashboard_overview_264.1.png)

### ダッシュボードのインサイト

_Tableau Cloud (Tableau Cloud+ または Tableau+ を使用) および Tableau Server バージョン 2026.3 (Tableau Server+ を使用) 以降でサポートされています。_

ダッシュボードのインサイトは、ダッシュボードの Viz に基づいて一連のインサイトのサマリーを作成します。データ ソース内の未使用のフィールドは、作成されるインサイトではアクセスも、インサイトに含まれることもありません。ダッシュボードのインサイトを使用すると、ダッシュボードの利用者は各 Viz の最も重要なインサイトにすばやく注目できます。

作成者は、ダッシュボードごとに、利用者向けのダッシュボード解説をオンにしたりオフにしたりすることができます。ダッシュボード解説を設定して、特定のワークシートを含めたり除外したり、特定のタイプのインサイトにのみ焦点を当てたりすることもできます。

ダッシュボードの Tableau Agent の機能を構成するオプションは、Tableau Desktop、および Tableau Cloud と Tableau Server の Web 上で利用できます。

![Tableau Agent が開いて Viz ごとのインサイトが表示されている Tableau ダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent では、次の種類のインサイトを作成できます。

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td><b>インサイト タイプ</b></td><td><b>定義</b></td></tr><tr><td>貢献の集中</td><td>少数のディメンション メンバーがメトリクスへの貢献度の過半数 (50% 以上) を占める場合を示します。</td></tr><tr><td>上位ドライバー</td><td>メトリクスで観察された変化と同じ方向に最も大きく変化したディメンション メンバーの値を表示します。</td></tr><tr><td>現在の傾向</td><td>現在の傾向を表示して、メトリクス値の変化率、方向、変動を伝えます。</td></tr><tr><td>傾向の変化</td><td>現在の傾向とは大きく異なる新しい傾向を示します。このインサイトは、メトリクス値の変化率、方向、変動を伝えます。</td></tr><tr><td>下位の要因</td><td>指定された時間範囲内のメトリクスのディメンションの最小値を表示します。</td></tr><tr><td>上位デトラクター</td><td>メトリクスで観測された変化とは逆の方向に最も大きく変化したディメンション メンバーの値を表示します。</td></tr><tr><td>予期しない値 (外れ値)</td><td>特定の時間範囲のメトリクス値が、メトリクスの過去の観察に基づく予想範囲よりも高いか低いかを示します。</td></tr></tbody></table>

### ダッシュボード Q&A

Tableau Cloud (Tableau Cloud+ または Tableau+ を使用) および Tableau Server バージョン 2026.3 (Tableau Server+ を使用) 以降でサポートされています。

ダッシュボードに関する質問がある場合や、データをさらに深く掘り下げたい場合は、ダッシュボード Q&A が役立ちます。適切なパーミッションがあれば、Viewer でもデータに関する質問を入力でき、Tableau Agent が参照元データ ソースに対してクエリを実行します。

ダッシュボード Q&A を使用すると、自然言語で「内容」と「理由」に関する質問をすることができます。たとえば、「緊急ケアに分類されるカリフォルニア州の施設で、平均待機時間が 90 分を超えるのはどこですか?」や「「顧客 A」の利益が大幅なマイナスになっているのはなぜですか?」といった質問ができます。

Tableau Agent は、パブリッシュされているか埋め込みかにかかわらず、ワークブックのデータ ソースを使用してこれらの質問に答えることができます。

Tableau Agent はテキストとテーブル、さらには Viz でも応答できるため、回答をさらに掘り下げて、その回答がどのように導き出されたかを確認できます。ダッシュボードの Q&A には、Tableau Agent が回答を見つけるために実行したすべての推論ステップと、使用したデータのサマリーが表示されるため、回答が正確であることを確信できます。

ダッシュボードの作成者は、ダッシュボードごとにこの機能のオンとオフを切り替えることができます。ダッシュボードの Tableau Agent の機能を構成するオプションは、Tableau Desktop、および Tableau Cloud と Tableau Server の Web 上で利用できます。

特定のデータの使用方法や独自の用語など、組織のビジネス環境設定をアップロードすることで、Tableau Agent の応答品質を向上させることもできます。ビジネス環境設定のアップロードは、現在 Tableau Cloud でのみサポートされています。

また、組織で Tableau Knowledge を使用している場合、ダッシュボード Q&A 機能における Tableau Agent はナレッジ グラフに直接接続します。アップロードしたワークブック レベルのビジネス環境設定を自動的に取り込みながら、グラフ全体で定義されたグローバルなビジネス環境設定を評価して回答を導き出します。詳細については、「[ダッシュボード Q&A の応答品質の向上](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A)」および「[Tableau Knowledge について](https://help.tableau.com/current/online/ja-jp/tableau_knowledge_about.htm)」を参照してください。

**注**: Tableau Knowledge は現在 Tableau Cloud でサポートされており、Tableau Server に接続している場合は使用できません。

![Tableau Agent からの応答を表示する Tableau ダッシュボード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent と Tableau Trust

_Tableau Cloud にのみ適用されます。_

Tableau Agent は [Einstein Trust Layer](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm) 上に構築されており、そのセキュリティ、ガバナンス、信頼のすべての機能を継承しています。Tableau Agent を操作する際、大規模言語モデル (LLM) に送信されるデータは LLM に保存されず、お客様のデータがモデルのトレーニングに使用されることもありません。

Einstein Trust Layer を使用すると、個人識別情報 (PII) を LLM に送信する前に、パターンベースのデータ マスキングを使用して秘匿できます。機械学習とパターン マッチングの技術を使用して、プロンプト内の PII は汎用的なトークンに置き換えられ、その後、応答でマスキングが解除されて元の値に戻されます。データ マスキングの設定方法の詳細については、Salesforce ヘルプの[「マスキングするデータを選択する」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)を参照してください。追加の保護レイヤーとして、プロンプトと応答が LLM によって処理された後、LLM がプロンプトと応答の両方を忘れることを Einstein Trust Layer で保証します。

### Tableau Server (バージョン 2026.3 以降)

Tableau の AI 機能は Tableau Server に接続するときに、Einstein Trust Layer を経由しません。代わりに、リクエストは、直接またはカスタム ゲートウェイ経由で、ご自身の LLM プロバイダーに直接送信されます。これには、さまざまな言語の PII マスキングが含まれます。利用者には、Tableau Agent がサポートする言語全体で、サービスと契約によって PII が効果的に検出および保護されるようにする責任があります。

## Tableau Agent の課金に関する考慮事項

**注**: 2025 年 10 月以降、Tableau の AI では、AI の使用時に Einstein Request クレジットが消費されなくなります。Data 360 サービスなどの他のサービスでは、引き続き他のタイプのクレジットが消費される可能性があります。Data 360 クレジットには、データ サービス クレジットと Flex クレジットが含まれています。消費されるクレジットの種別と数は、Salesforce 組織で選択したクレジットモデルによって異なります。詳細については、Salesforce ヘルプセンターの[「Einstein Request & Flex Credit Rate Card の更新に関する FAQ」](https://help.salesforce.com/s/articleView?id=005197697&type=1)および[「監査とフィードバックに関する請求の考慮事項」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)を参照してください。

Tableau Cloud に接続して生成 AI 機能を使用するときに、Tableau の AI 設定の一部として Einstein のデータ収集と保存 (監査証跡とも呼ばれる) 機能を使用すると、Data 360 クレジットが消費される可能性があります。詳細については、[「Tableau の AI の使用量」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage.htm)を参照してください。

事前に構築されたダッシュボードと Digital Wallet を使用して Salesforce 組織でのクレジット消費量を表示したり、Tableau から Data 360 のデータに接続し、Digital Wallet テーブルのデータを使用して Viz を作成したりできます。詳細については、「[クレジットの消費量を表示する](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage_view.htm)」を参照してください。

Tableau Server で Tableau Agent に接続する場合は、独自の LLM プロバイダー インスタンスを使用します。データはこの専用接続を介して流れるため、リクエストは Einstein Trust Layer を経由せず、関連する請求も発生しません。使用量については、お客様の特定の LLM プロバイダーとの契約に従って、直接請求されます。

## 前提条件

Tableau ダッシュボードで Tableau Agent を使用する前に、次の前提条件を満たしてください。

- Tableau Cloud+ または Tableau+ が有効になっている Tableau Cloud サイト、Tableau Cloud のトライアル版サイト、または Tableau Server+ が有効になっている Tableau Server (バージョン 2026.3 以降) に接続します。
- (管理者) ダッシュボードの Tableau Agent に関する Tableau サイト設定で、AI が有効になっていることを確認します。詳細については、「[Tableau Cloud サイトで AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」を参照してください。
- (管理者、プロジェクト リーダー、またはコンテンツ所有者) ダッシュボード ユーザーに、ワークブックの AI へのアクセスとフル データ クエリのパーミッションを付与します。有効になっている場合、Tableau Cloud ユーザーはワークブック内の Tableau Agent から直接アクセスをリクエストすることもできます。詳細については、「[Tableau の AI の構成](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#configure-ai-in-tableau)」と「[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm#DashboardAgent)」を参照してください。
- (作成者) Tableau Agent の [ベスト プラクティス チェックリスト](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm) を使用して、データ ソース、ワークブック、ダッシュボードが Tableau Agent 用に最適化されていることを確認します。
- (作成者) Tableau Agent が組織のビジネス データ、プラクティス、用語をより深く理解できるように、ビジネス環境設定の .txt または .md ファイルを作成します。詳細については、「[ダッシュボード Q&A の応答品質の向上](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A)」を参照してください。

## 実行可能なユーザー

サイト ロールは、ダッシュボードの Tableau Agent を使用して実行できる内容に影響します。

- **Creator** および **サイト管理者 Creator**: 作成モードと閲覧モードでダッシュボードの Tableau Agent を表示して使用できます。オーサリング モードで設定を行います。
- **Explorer (パブリッシュ可能)** および **サイト管理者 Explorer**: 作成モードと閲覧モードでダッシュボードの Tableau Agent を表示して使用できます。オーサリング モードで設定を行います。
- **Explorer**: Tableau Agent をダッシュボードの閲覧モードで表示して使用できます。
- **Viewer**: ダッシュボードの Tableau Agent を閲覧モードで表示して使用します。AI へのアクセスと フル データ クエリのワークブック パーミッションが必要です。

## このセクションの他の記事