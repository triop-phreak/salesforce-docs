---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14b1dffe750c4e61aa91754b7b883f85f4825d741112d9189f1025443cc36004
title: Tableau の AI と信頼
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87737f178e47cc88c9ea1b5cb0a8de7150bbbcd1914f8370cd9588ee7e4a7c8d
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[メイン コンテンツに進む](#main-content)

# Tableau の AI と信頼

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

新しいテクノロジーでイノベーションを起こす間、データを安全に保つことが重要です。Tableau の AI では、信頼を第一の価値と位置づけ、正確で安全なエクスペリエンスを提供しながら、利用者のデータの安全性を確保するよう努めています。

バージョン 2025.3 以降では、Tableau Server で Tableau Agent を使用できるようになります。Tableau Server で Tableau Agent を使用するには、OpenAI や Azure OpenAI などの独自の大規模言語モデル (LLM) プロバイダーに接続する必要があります (バージョン 2026.2 以降で利用可能)。独自の LLM プロバイダーを使用する場合、リクエストは Einstein Trust Layer を経由せず、Salesforce の大規模言語モデル (LLM) プロバイダー契約も使用されません。PII 保護を含むすべてのデータ処理は、独自のプロバイダーと設定したプロビジョニングによって管理されます。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

このトピックのコンテンツは、Tableau Cloud で Tableau の AI 機能を使用することに主に焦点を合わせています。Tableau Server で Tableau の AI 機能を使用することに関連するコンテンツについては、明確に言及しています。

## Tableau の AI と利用者のデータ

Tableau Cloud では、利用者のデータを安全に保つために、Salesforce が Azure OpenAI などの大規模言語モデル (LLM) プロバイダーと契約を結んでいます。組織は、そのプライベート データが LLM のトレーニングに使用されることなく、生成 AI の機能を活用できます。

Tableau Server では、独自の API キーを使用して直接、またはカスタム ゲートウェイ (バージョン 2026.3 以降) 経由で、お使いの LLM プロバイダーに接続します。LLM プロバイダーとの契約および関連設定が、組織のデータ セキュリティ ポリシーに準拠していることを確認してください。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

## 信頼できる生成 AI

_Tableau Cloud にのみ適用されます。_

Salesforce の Einstein Generative AI ソリューションは、信頼できる生成 AI のための 5 つの原則に基づいて設計、開発、提供されています。

- **正確さ**: モデルの正確さ、精度、再現性を優先し、可能な限りモデルの出力を説明と情報源で裏付けます。エンド ユーザーと共有する前に、モデルの出力を人間がチェックすることをお勧めします。
- **安全性**: 業界をリードする技術を通じて、製品で使用しているモデルからのバイアス、毒性、有害な出力を検出して軽減するよう取り組んでいます。
- **透明性**: モデルと機能は、可能な限りデータの出所を尊重し、利用者のデータに基づいていることを保証します。
- **エンパワーメント**: 当社の製品は人々の能力を高め、仕事の効率と目的意識を高めるものであるべきだと考えています。
- **持続可能性**: 私たちは、正確さを優先し、二酸化炭素排出量を削減する適切なサイズのモデルの構築するように努めています。

信頼できる AI の詳細については、[「Salesforce リサーチ: 信頼できる AI」](https://www.salesforceairesearch.com/trusted-ai)を参照してください。

## Tableau の AI がサポートする言語とロケール

Tableau の AI 機能は英語 (en\_US) をサポートしています。バージョン 2025.1 (2 月リリース) 以降、このセクションに記載されている機能領域で、Tableau Agent および Tableau Pulse でサポートされる言語のサブセットが追加されました。現在、Tableau Catalog の生成 AI およびダッシュボード Q&A 機能の Tableau Agent は英語 (en\_US) のみをサポートしています。

- Tableau Pulse のインサイト サマリーと「Q&A に聞く」のセマンティック マッチングの改善
- Pulse の Tableau Agent (2025.2 以降)
- Tableau Prep Web 作成の Tableau Agent
- Tableau Prep Builder の Tableau Agent (2025.2 以降)
- Viz 作成の Tableau Agent
- ダッシュボードの Tableau Agent - 概要とインサイト (Tableau Cloud バージョン 2026.2.4 以降)
- Tableau Desktop の Tableau Agent

### PII、データ セキュリティ、多言語サポート

PII のサポートは、Tableau Agent を Tableau Cloud で使用するか、Tableau Server で使用するかによって異なる場合があります。

#### Tableau Cloud

Einstein Trust Layer は、地域と言語に固有の PII パターンを念頭に置いて設計されています。Tableau の AI 機能は Tableau Cloud に接続するときに、サポートされている言語に対する Einstein Trust Layer とセキュリティ制御を継承します。一部の言語では、パターンベースのデータ マスキング、毒性検出、または監査データとフィードバック データが完全にはサポートされていない場合があります。

サポートされているデータ型と言語ごとに使用可能な有毒性検出、および生成 AI で収集される監査データの種類の詳細については、Salesforce ヘルプの「[Einstein Trust Layer リージョンおよび言語のサポート](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5)」、「[生成 AI 監査およびフィードバックデータ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)」、および「[大規模言語モデルのデータ マスキング](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5)」を参照してください。

#### Tableau Server (バージョン 2025.3 以降)

Tableau の AI 機能は Tableau Server に接続するときに、Einstein Trust Layer を経由しません。その代わりに、リクエストは直接またはカスタム ゲートウェイを通じて、ご自身の LLM プロバイダーに送信されます。これには、さまざまな言語の PII マスキングが含まれます。利用者には、Tableau Agent がサポートする言語全体で、サービスと契約によって PII が効果的に検出および保護されるようにする責任があります。

データ ソース フィルターを使用した行レベルのセキュリティが尊重されます。

詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

### 機能領域別の言語とロケール

Tableau Cloud または Tableau Server (バージョン 2025.3 以降) で Tableau Agent を使用する場合、生成 AI の応答で使用される言語は、\[マイ アカウント設定\] の \[言語\] 設定に基づいています。\[マイ アカウント設定\] の設定が \[未指定\] に設定されている場合は、代わりにブラウザーの言語設定が使用されます。

Tableau Desktop および Tableau Prep Builder で Tableau Agent を使用する場合、生成 AI の応答で使用される言語は、\[ヘルプ\] > \[言語を選択\] メニューで選択した言語に基づいています。

現在、以下の言語をサポートしています。

#### Tableau Pulse のインサイトのサマリーと Pulse の Tableau Agent

**注**: Einstein Trust Layer のマスキングは 6 つのコア言語をサポートしています。その他の言語では、応答品質が低下する可能性があります。メトリクス名は元の言語のまま維持されます。サポートしていないロケールでは、入力言語の検出が変化する場合があります。

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>言語</b></td><td><b>コード</b></td></tr><tr><td>中国語 (簡体字)</td><td>zh_CN</td></tr><tr><td>中国語 (繁体字)</td><td>zh_TW</td></tr><tr><td>オランダ語</td><td>nl_NL</td></tr><tr><td>英語 (英国)</td><td>en_GB</td></tr><tr><td>英語 (米国)</td><td>en_US</td></tr><tr><td>フランス語 (カナダ)</td><td>fr_CA</td></tr><tr><td>フランス語 (フランス)</td><td>fr_FR</td></tr><tr><td>ドイツ語</td><td>de_DE</td></tr><tr><td>イタリア語</td><td>it_IT</td></tr><tr><td>日本語</td><td>ja_JP</td></tr><tr><td>韓国語</td><td>ko_KR</td></tr><tr><td>ポルトガル語 (ブラジル)</td><td>pt_BR</td></tr><tr><td>スペイン語</td><td>es_ES</td></tr><tr><td>スウェーデン語</td><td>sv_SE</td></tr><tr><td>タイ語</td><td>th_TH</td></tr></tbody></table>

#### Tableau Prep Web 作成の Tableau Agent

**注**: パターンベースのデータ マスキングと有毒性検出は、現在フランス語 (カナダ)、韓国語、ポルトガル語に対応していません。

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>言語</b></td><td><b>コード</b></td></tr><tr><td>中国語 (簡体字) (2025.3 から利用可能)</td><td>zh_CN</td></tr><tr><td>中国語 (繁体字) (2025.3 から利用可能)</td><td>zh_TW</td></tr><tr><td>オランダ語 (2025.3 から利用可能)</td><td>nl_NL</td></tr><tr><td>英語 (英国)</td><td>en_GB</td></tr><tr><td>英語 (米国)</td><td>en_US</td></tr><tr><td>フランス語 (カナダ) (2025.2 から利用可能)</td><td>fr_CA</td></tr><tr><td>フランス語 (フランス)</td><td>fr_FR</td></tr><tr><td>ドイツ語</td><td>de_DE</td></tr><tr><td>イタリア語</td><td>it_IT</td></tr><tr><td>日本語</td><td>ja_JP</td></tr><tr><td>韓国語 (2025.2 から利用可能)</td><td>ko_KR</td></tr><tr><td>ポルトガル語 (ブラジル)</td><td>pt_BR</td></tr><tr><td>スペイン語</td><td>es_ES</td></tr><tr><td>スウェーデン語 (2025.3 から利用可能)</td><td>sv_SE</td></tr><tr><td>タイ語 (2025.3 から利用可能)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Prep Builder の Tableau Agent

Tableau Prep Builder の Tableau Agent は、バージョン 2025.2 以降から使用できます

**注**: パターンベースのデータ マスキングと有毒性検出は、現在フランス語 (カナダ)、韓国語、ポルトガル語に対応していません。

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>言語</b></td><td><b>コード</b></td></tr><tr><td>中国語 (簡体字) (2025.3 から利用可能)</td><td>zh_CN</td></tr><tr><td>中国語 (繁体字) (2025.3 から利用可能)</td><td>zh_TW</td></tr><tr><td>オランダ語 (2025.3 から利用可能)</td><td>nl_NL</td></tr><tr><td>英語 (英国)</td><td>en_GB</td></tr><tr><td>英語 (米国)</td><td>en_US</td></tr><tr><td>フランス語 (カナダ) (2025.2 から利用可能)</td><td>fr_CA</td></tr><tr><td>フランス語 (フランス)</td><td>fr_FR</td></tr><tr><td>ドイツ語</td><td>de_DE</td></tr><tr><td>イタリア語</td><td>it_IT</td></tr><tr><td>日本語</td><td>ja_JP</td></tr><tr><td>韓国語 (2025.2 から利用可能)</td><td>ko_KR</td></tr><tr><td>ポルトガル語 (ブラジル)</td><td>pt_BR</td></tr><tr><td>スペイン語</td><td>es_ES</td></tr><tr><td>スウェーデン語 (2025.3 から利用可能)</td><td>sv_SE</td></tr><tr><td>タイ語 (2025.3 から利用可能)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Web 作成およびダッシュボードの概要とインサイト

**注**: パターンベースのデータ マスキングと有毒性検出は、現在フランス語 (カナダ)、韓国語、ポルトガル語に対応していません。

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>言語</b></td><td><b>コード</b></td></tr><tr><td>中国語 (簡体字) (2025.3 から利用可能)</td><td>zh_CN</td></tr><tr><td>中国語 (繁体字) (2025.3 から利用可能)</td><td>zh_TW</td></tr><tr><td>オランダ語 (2025.3 から利用可能)</td><td>nl_NL</td></tr><tr><td>英語 (英国)</td><td>en_GB</td></tr><tr><td>英語 (米国)</td><td>en_US</td></tr><tr><td>フランス語 (カナダ) (2025.2 から利用可能)</td><td>fr_CA</td></tr><tr><td>フランス語 (フランス)</td><td>fr_FR</td></tr><tr><td>ドイツ語</td><td>de_DE</td></tr><tr><td>イタリア語</td><td>it_IT</td></tr><tr><td>日本語</td><td>ja_JP</td></tr><tr><td>韓国語 (2025.2 から利用可能)</td><td>ko_KR</td></tr><tr><td>ポルトガル語 (ブラジル)</td><td>pt_BR</td></tr><tr><td>スペイン語</td><td>es_ES</td></tr><tr><td>スウェーデン語 (2025.3 から利用可能)</td><td>sv_SE</td></tr><tr><td>タイ語 (2025.3 から利用可能)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Desktop の Tableau Agent

**注**: パターンベースのデータ マスキングと有毒性検出は、現在フランス語 (カナダ)、韓国語、ポルトガル語に対応していません。

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>言語</b></td><td><b>コード</b></td></tr><tr><td>中国語 (簡体字) (2025.3 から利用可能)</td><td>zh_CN</td></tr><tr><td>中国語 (繁体字) (2025.3 から利用可能)</td><td>zh_TW</td></tr><tr><td>オランダ語 (2025.3 から利用可能)</td><td>nl_NL</td></tr><tr><td>英語 (英国)</td><td>en_GB</td></tr><tr><td>英語 (米国)</td><td>en_US</td></tr><tr><td>フランス語 (カナダ) (2025.2 から利用可能)</td><td>fr_CA</td></tr><tr><td>フランス語 (フランス)</td><td>fr_FR</td></tr><tr><td>ドイツ語</td><td>de_DE</td></tr><tr><td>イタリア語</td><td>it_IT</td></tr><tr><td>日本語</td><td>ja_JP</td></tr><tr><td>韓国語 (2025.2 から利用可能)</td><td>ko_KR</td></tr><tr><td>ポルトガル語 (ブラジル)</td><td>pt_BR</td></tr><tr><td>スペイン語</td><td>es_ES</td></tr><tr><td>スウェーデン語 (2025.3 から利用可能)</td><td>sv_SE</td></tr><tr><td>タイ語 (2025.3 から利用可能)</td><td>th_TH</td></tr></tbody></table>

## LLM 選択と地理的 LLM 要求ルーティング

_Tableau Cloud にのみ適用されます。_

Tableau Agent では、Salesforce が管理する大規模言語モデル (LLM) の選択はサポートされていません。代わりに、Tableau はパフォーマンス、精度、コストに基づいて、使用する最適なモデルをテストして選択します。

Tableau Agent で使用されるモデルは、Einstein 生成 AI プラットフォームを介した地理的ルーティングをサポートしています。最寄りの Azure OpenAI インスタンスへの距離は、接続している Salesforce 組織の Data Cloud リージョンによって決まります。Data Cloud 地域でモデルを利用できない場合、または利用可能な容量が不足している場合、リクエストは米国地域にルーティングされます。

お使いのバージョンの Tableau Agent で現在使用されている特定の LLM モデルの詳細については、「[Tableau の AI とデータの使用状況](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_data.htm)」を参照してください。地理的 LLM 要求ルーティングの詳細については、Salesforce ヘルプの「[Einstein 生成 AI プラットフォームでの地理的 LLM 要求ルーティング](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5)」および「[地理的ルーティング モデル](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models)」を参照してください。

## Einstein Trust Layer の動作

_Tableau Cloud にのみ適用されます。_

Tableau Cloud における Tableau の AI は Einstein AI を活用しており、Einstein Trust Layer とセキュリティ制御を継承しています。

### Tableau Pulse

インサイトのサマリーは、テンプレート化されたインサイトと、決定論的な統計モデルを使用して計算された値に基づいて作成されます。Tableau Pulse は、制限された安全な空間でインサイトを検出できる、メトリクス レイヤーも基にしています。Tableau Pulse は生成 AI を使用して、Tableau によって生成されたインサイトの言語を強化および合成します。その結果、ユーザーがすぐに利用できるわかりやすい言葉でインサイトが要約されます。

「Q&A に聞く」のより優れたセマンティック マッチにより、あらゆる言語のセマンティック マッチが強化されます。質問とインサイトのテキストは、セマンティック マッチの計算プロセスの一部として OpenAI に送信されます。OpenAI へのすべての呼び出しは Einstein Trust Layer を経由します。

Pulse の Tableau Agent は統計アルゴリズムを使用して、グループ化されたメトリクスを調べ、関連性、関心、調査の価値があるインサイトを明らかにします。Pulse の Tableau Agent は、生成 AI を使用して、直感的に理解できる主要なインサイト、関連する Viz、ソース参照、提案された補足質問を生成します。Tableau の AI が活用されているため、データに関して、自分の言葉で質問して、回答を自然言語で得ることができます。

Pulse の Tableau Agent は、Tableau Cloud でサポートされている言語に合わせて、多言語の質問と回答をサポートしています。質問の候補、フォローアップの質問、インサイトの概要は、サイトの言語設定に合わせて調整されます。Pulse の Tableau Agent は、ユーザーが質問する際に入力言語を検出し、LLM による回答をその言語でシームレスに返します。これは、サイトやデータの言語が異なる場合でも同様です。メトリクス名とフィルターは、明確さと一貫性を保つために、常に元の作成された言語のままになります。

**注**: Einstein Trust Layer のマスキングは 6 つのコア言語をサポートしています。その他の言語では、応答品質が低下する可能性があります。メトリクス名は元の言語のままになります。サポートしていないロケールでは、入力言語の検出が変化する場合があります。

Pulse の Tableau Agent は、Einstein Trust Layer を介して、高度なパターン マッチングと機械学習技術を使用し、プロンプト内の機密データを検出します。名前やメール アドレスなどの個人を特定できる情報 (PII) は、機械学習を使用して自動的にマスキングされます。最良の結果を得るために、明確なエンティティ識別子と一貫性のあるフィールド ラベルを使用してデータを構造化し、あいまいさを最小限に抑え、マスキングを適用したときに正確な結果が得られるようにすることを検討してください。

### Tableau Agent

**注**: データの処理に関しては、Tableau Agent を Tableau Cloud で使用しているか、Tableau Server で使用しているかによって、いくつかの違いがあります。詳細については、「[Tableau Server (バージョン 2025.3 以降) で動作する Tableau Agent](#Tableau)」を参照してください。どの接続を使用していても、LLM からは Viz、計算、Prep フロー計画、またはアセットの説明が返され、すぐに確認できます。

Tableau Agent で Viz を返す、ダッシュボードを分析する、計算を作成または説明する、フローのクリーニングと変換やクリーニングの提案を行う、あるいはアセットの説明を提案できるようにするには、まず Tableau Agent をデータに組み込む必要があります。

Tableau Agent を起動すると、接続しているデータ ソースに対してクエリを実行し、要約を作成します。この要約には、フィールドのキャプション、Tableau Desktop または Tableau Catalog のコメント (最初の 150 文字) に基づくフィールドの説明、データの役割、データ型などのフィールド メタデータが含まれます。また、データ型が文字列 (テキスト) の場合は、最大 1000 個の一意のフィールド値がサンプリングされます。このサマリーは、Tableau Agent がデータのコンテキストを理解できるように、Large Language Model (LLM) に送信され、ベクトルの埋め込みが作成されます。要約の作成は Tableau 内で行われ、ベクトルの埋め込みが作成されるとすぐに、要約のコンテキスト データは LLM によって忘れられます。

バージョン 2026.3.1 以降、ダッシュボード Q&A の回答を改善するために、Tableau Agent を起動すると、お客様のデータが自動的にサンプリングされるようになりました。詳細については、[「ダッシュボード Q&A」](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard-narratives.htm#dashboard-qa)を参照してください。

会話ペインに質問やリクエストを入力すると、ユーザーの入力内容、Viz (Web 作成) の現在の状態を説明するメタデータ、Tableau Prep フロー、会話ペインのこれまでの文脈などで構成される複合プロンプトが、Einstein Trust Layer を介して LLM に流れます。

Tableau Cloud で Tableau Agent を使用している場合、プロンプトは Einstein Trust Layer を経由して LLM に渡されます。

Einstein Trust Layer を使用すると、個人識別情報 (PII) を LLM に送信する前に、パターンベースのデータ マスキングを使用してマスキングできます。機械学習とパターン マッチングの技術を使用して、プロンプト内の PII は汎用的なトークンに置き換えられ、その後、応答でマスキングが解除されて元の値に戻されます。PII マスキングの詳細については、Salesforce ヘルプの[「Einstein Trust Layer リージョン言語サポート」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5)を参照してください。

応答は Einstein Trust Layer を経由して戻り、有害性がチェックされ、マスクされたデータのマスクが解除されます。サードパーティの LLM プロバイダーとの間で実施されているゼロ データ保持ポリシーにより、LLM に送信されたデータは保持されず、応答が返された後に削除されます。

このような技術により、当社の製品は信頼できる方法で生成 AI を採用しています。同時に、利用者のデータはグローバル モデルのトレーニングには一切に使用されません。

Einstein Trust Layer について詳しく知るには、Salesforce ヘルプの「[Einstein Trust Layer: Design for Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5)」を参照するか、Salesforce Trailhead の「[Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer)」モジュールを受講してください。

## Tableau Server (バージョン 2025.3 以降) で動作する Tableau Agent

**注**: Tableau Server では、Viz 作成機能と Tableau Prep データ準備機能で Tableau Agent を使用できます。バージョン 2026.3 以降、ダッシュボードの Tableau Agent は Tableau Server+ でベータ版として利用できます。

Tableau Server で Tableau Agent を使用している場合は、OpenAI や Azure OpenAI といった組織の LLM プロバイダーを使用することになります (Tableau Server バージョン 2026.2 以降で利用可能)。バージョン 2026.3 以降では、カスタム ゲートウェイに接続して任意のモデルを使用することもできます。

質問を入力したり、会話ペインで何かを質問したりするときに、プロンプトでは Einstein Trust Layer が使用されません。つまり、個人情報を非表示にしてデータを管理する Tableau の組み込み機能は動作しません。代わりに、Tableau はユーザーの質問と、フィールドごとの値の小さなランダム サンプルを LLM アカウントに送信します。

プロバイダー側で発生するデータ保護または PII マスキングについては、利用者が責任を負います。独自の LLM プロバイダー契約と関連設定が、組織のデータ セキュリティ ポリシーに準拠していることを確認してください。

詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

## Tableau Studio で動作する Tableau Agent

**注**: Tableau Studio の Tableau Agent を使用するには、Tableau Desktop バージョン 2026.3.1 以降、Creator 以上のサイト パーミッション、および対象ライセンスを使用して Tableau サイトにサインインしている必要があります。詳細については、[「Tableau Studio で Tableau Agent を使用する」](https://help.tableau.com/current/pro/desktop/ja-jp/tableau-studio-agent.htm)を参照してください。  
データの処理方法は、Tableau Cloud と Tableau Server のどちらのサイトにサインインするかによって異なります。どちらを使用しても、LLM から返される Viz、計算、拡張機能などを確認できます。

### Tableau Agent をデータに紐づける

データ ソースに接続して Tableau Agent を開くと、Tableau Studio がデータ ソースに対してクエリを実行し、サマリーを作成します。サマリーは LLM に送信されてベクトル埋め込みが作成され、Tableau Agent がデータのコンテキストを理解できるようになります。LLM は、埋め込みが作成されるとすぐにサマリーを忘れます。

### 要求の送信

Tableau Agent 画面でリクエストを入力すると、Tableau Studio は入力されたこと、ワークブックの現在の状態に関するメタデータ、および会話内の以前のメッセージを 1 つのプロンプトにまとめます。

- **Tableau Cloud:** プロンプトは Einstein Trust Layer を経由して LLM に渡されます。設定済みの Salesforce 組織に接続している場合、Einstein Trust Layer は、プロンプトが送信される前にパターンベースのデータ マスキングを使用して個人情報をマスキングし、応答でマスキングを解除します。お客様のデータは LLM に保持されず、グローバル モデルのトレーニングに使用されることもありません。
- Tableau Server: プロンプトでは Einstein Trust Layer が使用されません。Tableau Studio は、リクエストに加えて、値の小さなランダム サンプルをフィールドごとに組織の LLM プロバイダーに直接送信します。個人情報保護、データ保持、およびセキュリティがどのように管理されるかは、そのプロバイダーとの契約によります。

カスタム Salesforce 組織を接続せずに既定の Tableau Agent 設定を使用する場合は、Einstein Trust Layer が事前に有効化されている共有 Salesforce 組織に接続されます。

### コンピューターに保存されている情報

Tableau Agent はチャット履歴を保存し、設定などの詳細を記憶します。記憶は「マイ Tableau リポジトリ/Tableau Agent/.memories」に保存されます。

### 結果の確認

Tableau Agent が作成したものはすべて、使用したり共有したりする前に見直してください。チャットでメッセージを編集しても、ワークブックへの変更は元に戻りません。これらを元に戻すには、\[元に戻す\] を使用します。

## 生成 AI 出力のレビュー

Tableau の AI は、インサイトを迅速に見いだし、ビジネス上の意思決定をより賢明に行い、生産性を向上させるのに役立つツールです。このテクノロジーは人間の判断に代わるものではありません。LLM によって生成された出力は、データ分析に組み込んだり、組織のユーザーと共有したりしますが、この出力に対して最終的に責任を負うのはあなたです。

Tableau Prep フローで使用するステップの提案、計算の生成、追跡するメトリクスのインサイトの要約、データからのビジュアライゼーションの作成、データ アセットの説明の下書きなど、LLM の出力が正確かつ適切であることを常に検証することが重要です。

コンテンツをフロー、ビジュアライゼーション、分析に組み込む前に、コンテンツの正確性と安全性に注意してください。

- **正確さ**: 生成 AI は、事実や既存の情報源に基づいていない出力を作り上げてしまう「幻覚」を起こすことがあります。提示されたことを取り入れる前に、重要な点が間違っていないか確認してください。たとえば、提示された計算構文は Tableau でサポートされているでしょうか。
- **バイアスと有害性**: AI は人間が造ったものであり、人間が作成したデータに基づいて学習するため、歴史的に疎外されたグループに対する偏見が含まれる可能性もあります。まれに、一部の出力に有害な表現が含まれる場合があります。出力をチェックして、ユーザーにとって適切であるか確認してください。
- **データの準備**: AI 向けにデータを最適化して、Tableau Agent を最大限に活用します。これらの[ベスト プラクティス](https://help.tableau.com/current/online/ja-jp/web_author_einstein_best_practice.htm)を適用するか、ダッシュボードの Tableau Agent がビジネスを理解できるように、ワークブックにビジネス設定をアップロードしてください。Tableau Knowledge を使用している場合、ダッシュボードの Tableau Agent は、ユーザーのリクエストを処理して回答する際に、グローバルなビジネス設定を使用することもできます。詳細については、[「ダッシュボード Q&A の応答品質の向上」](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa)および[「Tableau Knowledge について」](https://help.tableau.com/current/online/ja-jp/tableau_knowledge_about.htm)を参照してください。

出力が標準やビジネス ニーズを満たしていない場合は、それを使用する必要はありません。一部の機能では、回答をデータに適用する前に直接編集でき、最初からやり直して別の出力を生成することもできます。出力を改善するために、サムアップ ボタンやサムダウン ボタンを使って、何が間違っていたかを知らせください。