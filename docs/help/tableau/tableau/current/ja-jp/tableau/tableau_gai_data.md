---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c11b3b5705f5ecb9084d58050bd6aa1c073e4ceb6f4921d1a85c102426afbd0
title: Tableau の AI とデータの使用状況
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau/tableau_gai_data.md
canonical_url: https://help.tableau.com/current/tableau/ja-jp/tableau_gai_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c34b567ca86383032f35ed567f2bb97e0843f150ec12d25f2bf25356946effe5
description: Details what customer data each AI in Tableau feature sends to the generative AI model and how it is used.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau の AI とデータの使用状況

Tableau の AI はデータに基づいて構築されています。Tableau のお客様は、Tableau AI を有効にした機能でどのようなデータが使用されているかを知ることが重要です。

この表には、[メイン サービス契約 (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf) に定義されているように、お客様が当社のサービスに送信したデータである顧客データと、ユーザーの Tableau とのインタラクションに関連するデータである使用データの両方が記載されています。

Tableau の AI を有効にした機能に送信されたデータは、サービスや機能の改善、または追加費用なしでアクセスできる新機能の開発に使用される場合があります。

**注記**: このリストに記載されている機能は、グローバル モデルを使用していません。グローバル モデルとは、Tableau の複数のお客様から集約された匿名の傾向を検索するモデルです。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>製品</b>
                            </td>
                            <td><b>機能</b>
                            </td>
                            <td><b>使用されるデータ</b>
                            </td>
                            <td><b>使用される生成 AI モデル</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td>Pulse の Tableau Agent<p>Tableau Pulse のインサイト サマリー</p></td>
                            <td>
                                <p>メトリクス定義これには、メジャー、時間ディメンション、集計、調整可能なディメンション フィルター、通貨単位、カスタム単位名が含まれます。</p>
                                <p>Tableau Pulse メトリクスの作成に使用されるパブリッシュされたデータ ソースでお客様が提供するデータ。AI コンテキストを強化するために、パブリッシュされたデータ ソースのメタデータは使用されません。</p>
                                <p>Tableau Pulse でメトリクス定義を作成する際にお客様が提供するデータ。</p>
                                <p>上記のデータの組み合わせから導き出される統計的インサイト。</p>
                            </td>
                            <td>
                                <p>Azure OpenAI</p>
                                <p>(モデルのサポートは地域によって異なります)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Server</td>
                            <td>Tableau Agent - Viz 作成の支援</td>
                            <td>お客様が Tableau Agent のテキスト ボックスに入力する質問。<p>Metadata descriptions of the data sources used with Tableau Agent</p><p>データ ソース内のフィールド。これには、キャプション、説明 (viz の生成にのみ使用)、役割、フィールド タイプ、データ型、既定の集計、計算式、フィールド テーブル名、viz 内のフィールドの配置が含まれます。</p><p>ID や名前、LUID、有効な計算関数などのデータソース メタデータ。</p><p>Tableau Agent で使用されるデータ ソースからのデータ サンプル (個別値 1,000 件以下)。</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI、Azure OpenAI、カスタム ゲートウェイ (任意のモデル)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Server</td>
                            <td>Tableau Agent - <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> での Viz 作成における AI 支援カラー パレット</td>
                            <td>
                                <p>ユーザーがテキスト ボックスに入力するカラー パレットの説明。</p>
                                <p>カラー パレットのタイプ (カテゴリ、発散、または連続)。</p>
                            </td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI、Azure OpenAI、カスタム ゲートウェイ (任意のモデル)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、Tableau Server (バージョン 2026.3 以降)</td>
                            <td>
                                <p>ダッシュボードの Tableau Agent - ダッシュボードのサマリーとインサイトの作成、データに関する質問への回答。</p>
                                <p><span class="note"><b>注</b>: Tableau Server のダッシュボードの Tableau Agent は現在ベータ版です。</span>
                                </p>
                            </td>
                            <td>
                                <p>ダッシュボードの概要:</p>
                                <ul>
                                    <li>
                                        <p>ダッシュボードの画像 (base64 でエンコードされた文字列)。</p>
                                    </li>
                                    <li>
                                        <p>ダッシュボード メタデータ。これには、ダッシュボードのタイトルとシートのメタデータ (シート ID、シートのタイトル、データソースの LUID) のリストが含まれます。</p>
                                    </li>
                                </ul>
                                <p>ダッシュボード インサイト:</p>
                                <ul>
                                    <li>
                                        <p>ダッシュボードの画像 (base64 エンコード文字列)。</p>
                                    </li>
                                    <li>
                                        <p>データ ガイドの外れ値。これには、ディメンションのキャプション、書式設定されたメジャー値、メジャーのキャプション、およびツールヒント (作成者が有効にしている場合) のリストが含まれます。</p>
                                    </li>
                                    <li>
                                        <p>Pulse のインサイト。これには、インサイトテキスト (メジャーとディメンションの名前と値) や、ダッシュボード メタデータ (ダッシュボードのタイトルやシート メタデータのリスト (シート ID、シート タイトル、データソース LUID) など) が含まれます。</p>
                                    </li>
                                </ul>
                                <p>ダッシュボード Q&amp;A:</p>
                                <ul>
                                    <li>
                                        <p>ダッシュボードに適用されているフィルターの名前と値。これには、カテゴリの選択、数値範囲、日付範囲、ワイルドカード パターン、適用対象のシート名などが含まれます。</p>
                                    </li>
                                    <li>
                                        <p>テーブル名と列名、列のデータ型、列の説明、テーブルのリレーションシップ (結合の定義) などのデータソース データ。</p>
                                    </li>
                                    <li>
                                        <p>クエリによって返されるデータ値。フィールド値の小さなサンプルが LLM に送信され、LLM がデータを理解するのに役立てられます。生成された SQL が、データソース全体に対して実行されます。</p>
                                    </li>
                                </ul>
                            </td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI、Azure OpenAI、カスタム ゲートウェイ (任意のモデル)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td>
                            <td>Tableau Agent - Tableau Prep でのフローの支援</td>
                            <td>お客様が Tableau Agent のテキスト ボックスに入力する質問。<p>お客様が Tableau Agent を通じて送信するフィードバック。</p><p>Tableau Agent で使用するデータ ソースとフロー ステップのメタデータ記述 (データ ソースのフィールドやフロー内のフィールドの配置など)。</p><p>フィールド名 (説明ではない) とフィールド データ型</p><p>Tableau Agent で使用されるデータ ソースからのデータのサンプル。データ ソースから除外されるデータはありません。</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI、Azure OpenAI、カスタム ゲートウェイ (任意のモデル)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td>
                            <td>Tableau Agent - Tableau Prep での計算作成の支援</td>
                            <td>お客様が Tableau Agent のテキスト ボックスに入力する質問。<p>計算済みフィールド (フィールド名やデータ型など) を含む Tableau Prep フロー ステップのメタデータ。</p></td>
                            <td>
                                <p>Tableau Cloud: Azure OpenAI</p>
                                <p>Tableau Server: OpenAI、Azure OpenAI、カスタム ゲートウェイ (任意のモデル)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud</td>
                            <td>Tableau Catalog - データ ソース、ワークブック、テーブルの説明の下書き</td>
                            <td>データ アセット (データ ソース、ワークブック、テーブル) のメタデータの説明。</td>
                            <td>Azure OpenAI</td>
                        </tr>
                    </tbody>
                </table>