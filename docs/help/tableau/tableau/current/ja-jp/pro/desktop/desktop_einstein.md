---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fcc09bb22fc72b0c0a00de6c52fcf09548ee8264604e736ced0b198589b3359
title: Tableau Agent を使用したビューの構築とデータの探索
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16ef0ed0eafc0565dfe983c1a0b3e75bd0596173193b3a633867f149530b7ce3
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Agent を使用したビューの構築とデータの探索

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

_Tableau Desktop バージョン 2025.1 以降でサポート。_

Tableau Agent は、Tableau Desktop、Tableau Cloud、Tableau Server (バージョン 2025.3 以降) で利用可能な生成 AI 機能であり、会話型アシスタントの助けを借りてインサイトを発見するのに役立ちます。

Tableau Agent では、次の操作を行うことができます。

- データの探索
- ビジュアライゼーションを作成する
- 計算の作成と説明を行う
- ダッシュボードの Tableau Agent の設定を構成します。

ワークブックまたはデータ ソースに接続し、自然言語を使用してビジュアルな分析を実行します。Tableau Agent と Tableau UI を併用すると、より早くインサイトを得ることができます。Tableau Agent を使用すると、空白のキャンバスを見つめていたのは過去の話になります。

![Tableau Agent のウェルカム画面が表示されている Tableau Desktop のワークシート。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/tab_gai_desktop_welcome.png "タブ")

Tableau Agent は次のようなタスクに役立ちます。

- **分析をすぐに開始**: Tableau Agent は、データに基づいて分析的な質問を提案できます
- **Viz を作成**: 「各監督はアクション映画を何本撮りましたか?」
- **分析に最適なチャート タイプを選択**: 「生徒の成績の分布を見せてください」
- **時系列分析を実行**: 「前月と比べて寄付者数が最も増加した月はいつですか?」
- **計算フィールドを作成**: 「案件の開始日と終了日の差を計算し、週単位に切り上げるフィールドを作成してください」
- **計算を説明**: 「「出荷までの実績日数」の計算について説明してください」
- **データのフィルタリングと並べ替え**: 「海水だけを対象に、一番小さい水槽の魚を表示してください」

## ダッシュボードの Tableau Agent

ダッシュボードの Tableau Agent は、ユーザーがダッシュボードの概要を取得したり、インサイトをすばやく見つけたりできる機能です。また、自然言語を使って、データについてさらに詳しく掘り下げる質問をすることもできます。

**注**: バージョン 2026.3 以降、Tableau Desktop では、ダッシュボードの Tableau Agent の設定のみを構成できます。この機能を利用するには、Tableau Cloud+ または Tableau+ が有効になっている Tableau Cloud サイト、またはダッシュボードの Tableau Agent が有効になっている Tableau Cloud のトライアル版サイトに接続する必要があります。Tableau Server サイトに接続している場合、ダッシュボードの Tableau Agent は使用できません。ダッシュボードの Tableau Agent のすべての機能を使用するには、Web 上でダッシュボードを開きます。詳細については、「[ダッシュボードの Tableau Agent](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm)」を参照してください。

### ダッシュボードでの Tableau Agent の設定

ダッシュボード ユーザーが \[ダッシュボードの概要\]、\[ダッシュボードのインサイト\]、\[ダッシュボード Q&A\] 機能にアクセスできるようにするには、各機能をオンまたはオフに切り替えます。

**注**: また、AI アクセスと完全データ クエリの各パーミッションも付与する必要があります。これらのパーミッションをユーザーに付与すると、すべての機能が既定でオンになり、ダッシュボードで利用できるようになります。バージョン 2026.3.1 以降、ユーザーは Tableau Agent で直接パーミッションを要求することもできます。詳細については、「[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm#DashboardAgent)」を参照してください。

ダッシュボードの Tableau Agent は、以下の機能をサポートしています。

- **ダッシュボード Q&A**: ユーザーは、自然言語を使って、「何が」や「なぜ」といった質問ができます。たとえば、「緊急ケアに分類されるカリフォルニア州の施設で、平均待機時間が 90 分を超えるのはどこですか?」や「「顧客 A」の利益が大幅なマイナスになっているのはなぜですか?」といった質問ができます。この機能により、ユーザーは \[完全データ クエリ\] のパーミッションが付与されている場合、ダッシュボード内のデータと参照元データ ソースをさらに深く掘り下げることができます。
- **ダッシュボードの概要**: ダッシュボード内のビジュアライゼーションをスキャンし、ダッシュボードの内容を閲覧者に伝える概要を返します。これにより、ユーザーはダッシュボードに関するコンテキストをすばやく把握し、ダッシュボードが自分に適しているかどうかを判断できます。
- **ダッシュボードのインサイト**: ダッシュボードの Viz に基づいて一連のインサイトのサマリーを作成します。ダッシュボードのインサイトを使用すると、ダッシュボードの利用者は各 Viz の最も重要なインサイトにすばやく注目できます。
    
    ![Tableau Agent の \[設定の構成\] ペイン。](Img/tab_gai_dashboard_config_desktop_264.png)

ダッシュボードの作成者は、ダッシュボードのインサイト機能で考慮する Viz のみを含めるようにインサイト設定を変更することもできます。

![ビジュアライゼーションを含める、または除外するオプションを表示する Tableau Agent の \[設定の構成\] ペイン。](Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

詳細については、「Tableau Agent (ベータ版) を使用してダッシュボードを探索する」を参照してください。

## Tableau Agent と Tableau Trust

Tableau Agent (Tableau Cloud の) は [Einstein Trust Layer](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm) 上に構築されており、そのセキュリティ、ガバナンス、信頼のすべての機能を継承しています。Tableau Agent の操作中に大規模言語モデル (LLM) に送信されたデータと会話は LLM に保存されません。モデルのトレーニングにお客様のデータが使用されることはありません。Tableau の AI、Einstein Trust Layer の詳細については、「[Tableau の AI](https://help.tableau.com/current/tableau/ja-jp/about_tableau_gai.htm)」を参照してください。

Tableau Server (バージョン 2025.3 以降) の Tableau Agent は、Einstein Trust Layer を使用しません。代わりに、大規模言語モデル プロバイダーに直接接続されます。詳細については、「[Tableau の AI と信頼](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm)」と[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

## Tableau Agent の課金に関する考慮事項

**注**: 2025 年 10 月以降、Tableau の AI では、AI の使用時に Einstein Request クレジットが消費されなくなります。Data 360 サービスなどの他のサービスでは、引き続き他のタイプのクレジットが消費される可能性があります。Data 360 クレジットには、データ サービス クレジットと Flex クレジットが含まれています。消費されるクレジットの種別と数は、Salesforce 組織で選択したクレジットモデルによって異なります。詳細については、Salesforce ヘルプセンターの[「Einstein Request & Flex Credit Rate Card の更新に関する FAQ」](https://help.salesforce.com/s/articleView?id=005197697&type=1)および[「監査とフィードバックに関する請求の考慮事項」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)を参照してください。

Tableau Cloud に接続して生成 AI 機能を使用するときに、Tableau の AI 設定の一部として Einstein のデータ収集と保存 (監査証跡とも呼ばれる) 機能を使用すると、Data 360 クレジットが消費される可能性があります。詳細については、[「Tableau の AI の使用量」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage.htm)を参照してください。

Tableau Server に接続して生成 AI 機能を使用するときは、組織独自の LLM プロバイダーに接続することになります。リクエストは Einstein Trust Layer を経由せず、関連する請求も発生しません。使用量については、お客様の特定の LLM プロバイダーとの契約に従って、直接請求されます。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

## Tableau Agent を使い始める

\[表示形式\] の横にあるツールバーで Agent アイコン ![Tableau Agent のアイコン](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/tab_gai_desktop_agent_icon.png) を選択して、Tableau Agent を開くことができます。

アイコンは、次の条件を満たす場合にのみ表示されるか、有効になります。

- **Tableau Cloud**: インターネット接続がアクティブであり、Web オーサリング用に Tableau Cloud+ または Tableau+ と Tableau の AI が有効になっている Tableau Cloud サイトに[サインイン](https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm#tableau-cloud)している。また、Tableau Agent にアクセスするためのパーミッションも必要です。詳細については、「[サイトで Tableau の AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」を参照してください。
    
    - Tableau Cloud+ または Tableau+ をお持ちでないものの、Tableau Agent の機能を試したい場合は、Tableau Agent の機能を利用できる Tableau Cloud の無料トライアル版にサインアップしてください。トライアルを開始するには、この[フォーム](https://www.tableau.com/ja-jp/products/trial)に記入するか、営業担当者にお問い合わせください。
- **Tableau Server** (バージョン 2025.3 以降): Tableau の AI が Web 作成向けに構成され、オンになっている Tableau Server サイトにサインインしている。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。
- ワークシート タブでデータ ソースに接続している。
- ストーリーでは Tableau Agent は使用できません。バージョン 2026.3 以降では、Tableau Cloud に接続している場合は、ダッシュボードの Tableau Agent の設定を構成できますが、それ以外の機能は利用できません。Tableau Server サイトに接続している場合、ダッシュボードの Tableau Agent は使用できません。詳細については、「[ダッシュボードの Tableau Agent](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm)」を参照してください。

パフォーマンスを向上させるために、データ抽出またはファイルベースのデータに対して Tableau Agent を使用することをお勧めします。Viz 作成の Tableau Agent は、ライブ接続や、ファイルタイプが .hyper、.csv、.txt、.xlsx のアップロードされたファイルでも機能します。現在、キューブはサポートされていません。

Tableau Agent の機能と最良の結果を得るための方法については、「[Tableau Agent でデータを探索する](https://help.tableau.com/current/online/ja-jp/web_author_einstein.htm)」および「[Tableau エージェントに関する　FAQ](https://help.tableau.com/current/online/ja-jp/web_author_einstein_faq.htm)」を参照してください。