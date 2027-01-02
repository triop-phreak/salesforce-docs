---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5922fd49ef276e89137a432a8cd78147271fa69a1134d23456556db4cb02c3cb
title: Einstein Discovery 予測を Tableau に統合する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b9033bf73855b860b7a88b8bf2d79ad49c7d32a20bbdcd5cf36bd055d9925a8
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Einstein Discovery 予測を Tableau に統合する

Einstein Discovery による動的な予測を Tableau のビューやダッシュボードで表示できます。Tableau 2021.1 以降では、次の方法で Einstein Discovery の予測機能を利用できます。

- [Einstein Discovery の分析拡張機能](#Analytic)に接続して、Einstein Discovery を使用した予測モデルを Tableau から操作する。
- 生成された [Einstein Discovery の表計算スクリプト](#Access)を Tableau の計算フィールドに貼り付けて、Tableau ワークブックに予測を埋め込む。
- [Einstein Discovery のダッシュボード拡張機能](#Einstein)を使用して、Tableau のデータに基づくオンデマンドで動的な予測をユーザーへ提供する。
- Tableau Prep で [Einstein Discovery 予測をフローに追加](https://help.tableau.com/current/prep/ja-jp/prep_predictions.htm)する。これにより、フロー出力を予測で強化することができ、オプションで改善と主要因を使用することもできます。

**注:** Tableau の Einstein Discovery の概要については、「[Tableau の Einstein Discovery](https://www.tableau.com/ja-jp/products/add-ons/einstein-discovery)」ページと [tableau.com](https://www.tableau.com/ja-jp/) の「[デモ](https://www.tableau.com/ja-jp/learn/webinars/einstein-discovery-tableau-demo)」を参照してください。

## Einstein Discovery とは

Einstein Discovery は、機械学習モデルと包括的な統計分析を使用して、人工知能の力でデータ分析を強化する分析ツールです。Einstein Discovery は、数百万行のデータをすばやく選別して、重要な相関関係を見つけて結果を予測し、予測結果を改善する方法を提案します。

Einstein Discovery の詳細については、[Trailhead](https://trailhead.salesforce.com/ja/home) の 「[Einstein Discovery を使用してインサイトを取得する](https://trailhead.salesforce.com/ja/content/learn/trails/wave_analytics_einstein_discovery)」トレイルを参照してください。

**注**: Tableau の Einstein Discovery は、[salesforce.com](https://www.salesforce.com/) によって提供されます。適用条件については、[salesforce.com](https://www.salesforce.com/) との契約を確認してください。

## アクセス要件

Tableau で Einstein Discovery 予測を構成して使用するには、Tableau ワークブックで予測を表示するユーザーに、Salesforce と Tableau で特定のライセンス、アクセス、パーミッションが必要です。

#### Salesforce の要件

Tableau と Einstein Discovery の統合は Tableau バージョン 21.1 以降でサポートされています。統合には次が必要です。

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><thead>
                            <tr>
                                <th class="table--plain" style="text-align: left;">要件</th>
                                <th class="table--plain" style="text-align: left;">説明</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Salesforce のライセンス</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>次のいずれかのライセンス:</p>
                                    <ul>
                                        <li>Einstein Discovery in Tableau のライセンス</li>
                                        <li>Tableau CRM Plus のライセンス</li>
                                        <li>Einstein Predictions のライセンス</li>
                                    </ul>
                                    <p>これらのライセンスの利用には追加料金が発生します。</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Salesforce のユーザー アカウント</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Einstein Discovery にアクセスするように構成されたアカウントの場合。</p>
                                    <p>Einstein Discovery in Tableau のライセンスを使用する場合は、ユーザー アカウントに <b>Connect API を介して Einstein Discovery の推奨事項を表示する</b>システム パーミッションを割り当てる必要があります。</p>
                                    <p>Tableau CRM Plus のライセンスと Einstein Predictions のライセンスのいずれかを使用する場合:</p>
                                    <ul>
                                        <li>すでに導入している Einstein Discovery 予測を使用して予測を取得するには、アカウントに「<b>Einstein Discovery 推奨事項の表示</b>」のシステム権限が割り当てられている必要があります。</li>
                                        <li>Einstein Discovery で予測を構築、展開、管理するには、アカウントに <b>Einstein Discovery を管理するパーミッション</b>を割り当てる必要があります。</li>
                                    </ul>
                                    <p>ユーザアカウントを構成するには、Salesforce ヘルプの「<a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Salesforce ヘルプのトピック「Einstein Discovery の設定」へのリンク。" alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einstein Discovery の設定</a>」を参照してください。</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>管理者設定</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Salesforce 管理者は、次の操作を行う必要があります。</p>
                                    <ul>
                                        <li><b>分析拡張機能</b>: Salesforce を構成して Tableau Server 用の<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">接続アプリを作成</a>します (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">基本</a>)。この操作は Tableau Server でのみ必要です。</li>
                                        <li><b>ダッシュボードの拡張機能</b>: Tableau Server または Tableau Cloud の Web サイト ドメインを Salesforce クロス オリジン リソース共有 (CORS) の許可リストに追加します。</li>
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>

#### Tableau の要件  
  

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><thead>
                            <tr>
                                <th class="table--plain" style="text-align: left;">要件</th>
                                <th class="table--plain" style="text-align: left;">説明</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Tableau のライセンスとパーミッション</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Einstein Discovery のダッシュボードの拡張機能を構成する作成者には、Creator または Explorer のライセンスと、ワークブックの編集と保存を行えるパーミッションが必要です。</p>
                                    <p>Einstein Discovery のダッシュボードの拡張機能で予測を利用するには、Creator、Explorer、Viewer は Salesforce 組織アカウントにサインインする必要があります。</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Tableau のユーザー アカウント</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Tableau Cloud および Tableau Server では、Salesforce ユーザー アカウントのログイン情報を Tableau ユーザー アカウントと共に保存できます。</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>管理者設定</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>Tableau Server 管理者は、Tableau サーバーを OAuth 用に構成する必要があります (Tableau から予測へのアクセスを有効にします)。詳細については、Tableau Server ヘルプの「<a href="https://help.tableau.com/current/server/ja-jp/config_einstein_extensions.htm" target="_blank">Einstein Discovery 統合の構成</a>」を参照してください。</p>
                                    <p>パブリッシュされた表計算でユーザーが予測を確認できるようにするには、Tableau Server 管理者はサイトの分析拡張機能を有効にする必要があります。詳細については、Tableau Server ヘルプの「<a href="https://help.tableau.com/current/server/ja-jp/config_r_tabpy.htm" target="_blank">分析拡張機能を使用した接続の構成</a>」を参照してください。</p>
                                    <p>Tableau Server 構成の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/config_einstein_extensions.htm" target="_blank">Einstein Discovery 統合の構成 (Tableau Server)</a>」を参照してください。</p>
                                    <p>Tableau Cloud 構成の詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/config_einstein_extensions.htm" target="_blank">Einstein Discovery 統合の構成 (Tableau Cloud)</a>」を参照してください。</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## Einstein Discovery 予測の分析拡張機能のサポート

Tableau の Einstein Discovery を使用すると、組織のすべての Tableau ユーザーが、信頼性が高く直感的な Einstein Discovery の予測と改善を活用できるようになります。ワークブックの作成者は、Salesforce の [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) の予測モデルと動的に統合された、ビジュアライゼーションとダッシュボードを構築して共有できます。

作成者は、Einstein Discovery の分析拡張機能をワークブックで使用できるように設定し、計算フィールドを使用する Tableau に Einstein Discovery による予測を直接埋め込むことができます。

![Einstein Discovery に接続するためのメッセージを含むダイアログ ボックス。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/external_analytics_05.png)

### Tableau の計算フィールドでの Einstein Discovery 予測へのアクセス

Tableau を Einstein Discovery の分析拡張機能に接続すると、計算フィールドに予測を直接埋め込むことができます。Salesforce で Model Manager を使用して Tableau の表計算スクリプトを自動生成し、そのスクリプトを計算フィールドに貼り付けて Tableau ワークブックで使用できるようにします。表計算スクリプトは、Salesforce に導入された予測モデルに対して、予測 ID を呼び出して必要なデータを渡すことによりアクセスします。

![時間どおりの配達の予測モデルを定義するスクリプトを表示するコード スニペット。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/EDpredictions_calcfieldscript.png)

予測機能によって強化されたビジュアライゼーションを Tableau Desktop、Tableau Cloud、または Tableau Server で作成したり、Web にパブリッシュしたりできます。

詳細については、「[Einstein Discovery](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm#Einstein2)」の「[分析拡張機能を使用した式の受け渡し](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm)」を参照してください。

## Tableau の Einstein Discovery ダッシュボード拡張機能

Einstein Discovery のオンデマンドで解釈可能な予測を Tableau ダッシュボードで統合します。作成者は、ワークシートとダッシュボードを作成し、選択した Einstein Discovery 予測の定義を使用できるように Einstein Discovery のダッシュボードの拡張機能を構成します。これにより、ダッシュボードでソース データを使用して予測を導出します。ダッシュボードの閲覧者と利用者は、Tableau ビジュアリゼーションでさまざまなマークをクリックして予測を探索できます。

![Einstein Discovery からの予測を含むダッシュボードの例](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/EDpredictions_dashext_intro.gif)

詳細については、「[Einstein Discovery ダッシュボードの拡張機能を使用して、Tableau で予測を探索する](https://help.tableau.com/current/pro/desktop/ja-jp/einstein_discovery_dashboard_extension.htm)」を参照してください。

## このセクションの他の記事