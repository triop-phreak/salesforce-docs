---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2cca37f2f81a5e7e3b37fa27b718fd319cfdeac1532a1842f54bac4b832a49a
title: Tableau の AI 機能
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau/tableau_gai_solutions.md
canonical_url: https://help.tableau.com/current/tableau/ja-jp/tableau_gai_solutions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a134f6baf1aaa68449262b886f1210541618324c9f0f22a1b28fbc03273190d0
description: Lists all Einstein AI features in Tableau Cloud, Desktop, and Server with version requirements and prerequisites.
---
[メイン コンテンツに進む](#main-content)

# Tableau の AI 機能

次の Tableau 機能を使用して、生成 AI のパワーを探索します。Tableau の AI 機能は英語 (en\_US) をサポートしています。バージョン 2025.1 (2 月リリース) 以降、Tableau の AI では、追加言語のサブセットがサポートされます。詳細については、[Tableau の AI がサポートする言語とロケール](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm#supported_language)を参照してください。

Einstein Trust Layer の上に構築されているため、Tableau Cloud に接続すると、ユーザーエクスペリエンスにシームレスに統合されたデータとプライバシーの制御を通じて、データは安全に保たれます。詳細については Salesforce ヘルプの[「Einstein Trust Layer」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5)を参照してください。

**注**: 既定では、Tableau の AI 機能はオフになっています。Tableau の AI 機能を使用するには、Tableau Cloud または Tableau Server サイトの Tableau の AI サイト設定をオンにするように管理者に依頼してください。詳細については、Tableau Cloud ヘルプの「[Tableau Cloud サイトで AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」または Tableau Server ヘルプの「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 139px;">
                    <col style="width: 212px;">
                    <col style="width: 168px;">
                    <col style="width: 25%;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>製品</b>
                            </td>
                            <td><b>機能</b>
                            </td>
                            <td><b>利用可能なバージョン</b>
                            </td>
                            <td><b>何をするのか</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest" target="_blank">Pulse によるインサイトの要約</a>
                            </td>
                            <td>2024.1 以降</td>
                            <td>最も重要なメトリクスのインサイトを要約して、簡潔な自然言語で概要を作成します。</td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau">「Q&amp;A に聞く」の向上したセマンティック マッチ</a>
                            </td>
                            <td>2025.1 以降</td>
                            <td>「Q&amp;A に聞く」のあらゆる言語で向上したセマンティック マッチをサポートします。</td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/pulse_ask_discover_qa.htm#enhanced-qa-discover">Pulse の Tableau Agent</a>
                            </td>
                            <td>2025.1 以降</td>
                            <td>グループ化されたメトリクスを調べ、主要なインサイト、関連する Viz、ソース参照、提案された補足質問を表示します。</td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td><a href="https://help.tableau.com/current/online/ja-jp/web_author_einstein.htm" target="_blank">Viz 作成の Tableau Agent</a>
                            </td>
                            <td>2024.2 (8月) 以降</td>
                            <td>
                                <p>AI アシスタントとして機能し、データの探索、ビジュアライゼーションの作成、計算フィールドの作成と説明、インサイトの発見に役立ちます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Server</td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm" target="_blank">Viz 作成の Tableau Agent</a>
                            </td>
                            <td>2025.3 以降</td>
                            <td>AI アシスタントとして機能し、データの探索、ビジュアライゼーションの作成、計算フィールドの作成と説明、インサイトの発見に役立ちます。</td>
                        </tr>
                        <tr>
                            <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>
                            </td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm" target="_blank">Viz 作成の Tableau Agent</a>
                            </td>
                            <td>2025.1 以降</td>
                            <td>
                                <p>AI アシスタントとして機能し、データの探索、ビジュアライゼーションの作成、計算フィールドの作成と説明、インサイトの発見に役立ちます。</p>
                                <p>Tableau Cloud+ または Tableau+ を使用して Tableau Cloud サイトに接続し、Tableau の AI を有効にしているか、Tableau Server サイトに接続し、Tableau の AI を有効にしている必要があります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、Tableau Prep Builder</td>
                            <td><a href="https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm" target="_blank">Tableau Prep の Tableau Agent</a>
                            </td>
                            <td>2025.2 以降</td>
                            <td>
                                <p>Tableau Prep でサポートしている構文を使用して、データをクリーニングおよび変換し、フローの計算フィールドを構築することにより、フローの構築を支援する AI アシスタントとして機能します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Server</td>
                            <td><a href="https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm" target="_blank">Tableau Prep の Tableau Agent</a>
                            </td>
                            <td>2025.3 以降</td>
                            <td>Tableau Prep でサポートしている構文を使用して、データをクリーニングおよび変換し、フローの計算フィールドを構築することにより、フローの構築を支援する AI アシスタントとして機能します。</td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、Tableau Server</td>
                            <td>
                                <p><a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードの Tableau Agent</a>
                                </p>
                                <p><span class="note"><b>注</b>: Tableau Server のダッシュボードの Tableau Agent は現在ベータ版です。</span>
                                </p>
                            </td>
                            <td>
                                <p>ダッシュボード解説とダッシュボード Q&amp;A (2026.2.4 以降)</p>
                                <p>ダッシュボード解説とダッシュボード Q&amp;A (Tableau Server バージョン 2026.3 以降。Tableau Server+ が必要です)</p>
                            </td>
                            <td>
                                <p>ダッシュボードを分析して、ダッシュボードに関する概要サマリーを作成したり、ダッシュボードのチャートに基づくインサイトのサマリーを作成したり、または自然言語を使用してデータに関する質問を行えるようにします。</p>
                                <p><b>注</b>: AI へのアクセスと フル データ クエリのパーミッションが必要です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Desktop</td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードの Tableau Agent</a>
                            </td>
                            <td>ダッシュボードの Tableau Agent の構成設定</td>
                            <td>Tableau Cloud (Tableau Cloud+、Tableau +、Tableau Cloud トライアル版) に接続している場合、ダッシュボードの作成者は、ダッシュボード ユーザーが [ダッシュボードの概要]、[ダッシュボードのインサイト]、[ダッシュボード Q&amp;A] の機能にアクセスできるように設定を構成できます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm" target="_blank">「Tableau Agent でビューを構築し、データを探索する」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/qs_content_page.htm#gen-ai-description" target="_blank">Tableau Catalog の Tableau Agent</a>
                            </td>
                            <td>2024.2</td>
                            <td>データ ソース、ワークブック、テーブルの説明を自動的に作成します。</td>
                        </tr>
                    </tbody>
                </table>