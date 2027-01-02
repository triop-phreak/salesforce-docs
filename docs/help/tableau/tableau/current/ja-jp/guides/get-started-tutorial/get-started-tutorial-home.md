---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c78f439577d4a9f820b7d79cbe40920897a5508f62857dbde895ffcb2ba01ee
title: "チュートリアル: Tableau Desktop を始める前に"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c907c095f7935f0b07f43903a8b2ef24101065e230191f54d0f11bfcc66362a
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[メイン コンテンツに進む](#main-content)

# チュートリアル: Tableau Desktop を始める前に

##### データの接続、データ ビジュアライゼーションの作成、結果のプレゼンテーション、他のメンバーとのインサイトの共有の方法を学習します。

本チュートリアルでは、Tableau Desktop の特長と機能について順を追って説明します。このチュートリアルを進めていくことで、Tableau ワークブック内で複数の viz を作成します。これから取り組む手順とワークブックは、大手小売りチェーンの本社に勤務する従業員についてのストーリーに基づいています。ビジネスや業績に関する質問に回答することで、ストーリーが姿を現します。

Tableau Desktop のデータに接続する方法や、いくつかの有用なビューを作成したり、発表したり、共有する方法を学びます。その過程で、主要な機能を適用する方法を学びます。ステップを完了するために 1 時間から 3 時間取り分けてください。

## このようなストーリーです...

あなたが大手の小売チェーンの従業員であると仮定します。上司は四半期の売上高レポートを入手し、一部の商品の売上が他の商品より良いこと、および一部のエリアの収益が、期待したほど上がらなかったことに気づきました。上司は最終的な収益に興味があります:全体的な売り上げと収益性を見て、数字が何によって引き起こされたのかを探ることが仕事です。

上司から、改良点を特定し、結果をチームに発表するようにも言われました。チームは結果を探索し、会社の商品ラインの売上と収益性を改善する対策を講じることができます。

これから Tableau Desktop を使って商品データのシンプルなビューを作成し、商品の売上高と収益性を地域ごとにマッピングします。結果のダッシュボードを作成し、発表するストーリーを作ります。その後、リモート チーム メンバーが閲覧できるように結果を Web 上で共有します。

バックグラウンドや例については「**詳細**」セクションを展開してください。試してみてください。

詳細: データへの接続

最初は Superstore サンプル データ ソースを参照しながら進んでください。(方法は示されます。) Tableau Desktop のコア機能に慣れたら、これらのステップを自分のデータで試してください。

「スーパーストア」のデータ セットをダウンロードするには、[\[Tableau Public のサンプル データ\]](https://public.tableau.com/app/learn/sample-data) ページからアクセスします。

<table class="table-list">
                    <thead>
                        <tr>
                            <th>
                                <h2 is="heading-item" :level="2" id="ステップ">ステップ</h2>
                            </th>
                            <th>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-connect.htm" class="xref">ステップ 1: データへの接続</a>
                                </h5>
                                <div class="mobile-hide">スタート ページの詳細およびデータへの接続方法について学習します。</div>
                            </td>
                            <td class="table-list__link">
                                <p><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-connect.htm" class="link">ステップに進む</a>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-drag.htm" class="xref">ステップ 2: ドラッグ アンド ドロップによる初期表示</a>
                                </h5>
                                <div class="mobile-hide">Tableau ワークスペースについて知り、Tableau の用語を学習してデータの調査を開始します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-drag.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-focus.htm" class="xref">ステップ 3: 結果に焦点を当てる</a>
                                </h5>
                                <div class="mobile-hide">より深い質問を尋ね、追加ツールを使用してビューを微調整し、データに関するインサイトを得ます。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-focus.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-explore.htm" class="xref">ステップ 4:&nbsp;データを地理的に調査する</a>
                                </h5>
                                <div class="mobile-hide">トレンドが見つかるかどうか確認するため、データをマップに示す方法について学習します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-explore.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-drilldown.htm" class="xref">ステップ 5: ドリルダウンによる詳細表示</a>
                                </h5>
                                <div class="mobile-hide">データの詳細をドリルダウンし、[上位] フィルターを作成する方法を学習します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-drilldown.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-build.htm" class="xref">ステップ 6: インサイトを示すダッシュボードの構築</a>
                                </h5>
                                <div class="mobile-hide">作成したビジュアライゼーションを表示するようダッシュボードを構築し、フォーマットする方法について学習します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-build.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-story.htm" class="xref">ステップ 7: プレゼンテーション用ストーリーの構築</a>
                                </h5>
                                <div class="mobile-hide">結果をプレゼンテーションで示すためのストーリーを構築し、フォーマットする方法について学習します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-story.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-share.htm" class="xref">ステップ 8: 結果の共有</a>
                                </h5>
                                <div class="mobile-hide">Tableau Server や Tableau Cloud を使用して結果を組織と共有するか、Tableau Public を使用してそれらを世界中で共有します。</div>
                            </td>
                            <td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-share.htm" class="link">ステップに進む</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm" class="xref">学習ライブラリ</a>
                                </h5>
                                <div class="mobile-hide">これであなたはデータの第一人者です。これらの追加リソースについての学習を続けてください。</div>
                            </td>
                            <td class="table-list__link">
                                <p><a href="https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm" class="link">ライブラリに移動</a>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>