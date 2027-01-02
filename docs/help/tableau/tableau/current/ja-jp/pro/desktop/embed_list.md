---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9df6e7152d73f6b6fc7ce375215bfe5f746872fb306cd344698abc1cd3b729c9
title: ビューのコード パラメーターの埋め込み
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_list.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_list.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b184d8ee39da20b7967df1832e5978bfd98475229158530982c92cdb2d1a7fc
description: Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# ビューのコード パラメーターの埋め込み

> [!TIP]
> 
> Tableau Server 2022.3 以降と Tableau Cloud の埋め込みコードは、埋め込み API v3 を使用するように変更されました。埋め込み API v3 の現在のクラスとメソッドのリストについては、[埋め込み API ヘルプ](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html)の「[埋め込み API リファレンス](https://help.tableau.com/current/api/embedding_api/ja-jp/reference/index.html)」を参照してください。このトピックの情報は、埋め込みの以前のバージョン (Tableau JavaScript API v1 および v2 を使用) を対象としています。

埋め込みの以前のバージョンのパラメーター

次のいずれかの方法を使用して埋め込みビューを構成できます。

- [JavaScript タグ用オブジェクト パラメーター](#Object_params)
- [iframe タグ用 URL パラメーター](#URL_params)

## JavaScript タグ用オブジェクト パラメーター

<table class="table--plain">
                            <thead>
                                <tr class="TableStyle-Basic-Border-Head-Header1">
                                    <th>オブジェクト パラメーター</th>
                                    <th>値</th>
                                    <th>説明</th>
                                    <th>例</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>dataDetails</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>ツールバーの [データ詳細] ボタンを非表示にします。このボタンで、ユーザーはそのビュー内で使用されるデータの詳細を確認できます。</td>
                                    <td><code>&lt;param name='dataDetails' value='no' /&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>showDataDetails</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>Tableau Catalog が有効になっている場合は、[データの詳細] ペインが開いた状態のビューが表示されます。</td>
                                    <td><code>&lt;param name='showDataDetails' value='yes' /&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>alerts</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>ツールバーの [アラート] ボタンを非表示にします。このボタンで、ユーザーはデータ主導アラートを作成します。</td>
                                    <td><code>&lt;param name='alerts' value='no'/&gt;</code>
                                        <br>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>customViews</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>ツールバーの [ビュー] ボタンを非表示にします。このボタンで、ユーザーはカスタム ビューを保存します。</td>
                                    <td><code>&lt;param name='customViews' value='no'/&gt;</code>
                                        <br>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>device</code>
                                    </td>
                                    <td><code>desktop; tablet; phone</code>
                                    </td>
                                    <td>ダッシュボードがモバイル デバイス用のレイアウトを持っている場合、画面サイズにかかわりなく、特定のレイアウトが表示されます。このパラメーターが設定されていない場合、Tableau Server または Tableau Cloud が画面のサイズを検出し、適切なレイアウトを読み込みます。例として<a href="https://help.tableau.com/current/pro/desktop/ja-jp/embed_dashboard.htm" class="xref">ダッシュボードを埋め込む</a>を参照してください。</td>
                                    <td><code>&lt;param name='device' value='phone'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>filter</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>ビューが開いたときに表示されるデータをフィルターします。URL パラメーターによってフィルターすることもできます。</td>
                                    <td><code>&lt;param name='filter' value='Team=Blue'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>host_url</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>必須。URL に表示されるサーバー名です。</td>
                                    <td><code>&lt;param name='host_url' value='http://myserver.exampleco.com/'&gt;</code>
                                        <p><code>&lt;param name="host_url" value="http://localhost/"&gt;</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>linktarget</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>外部ハイパーリンクのターゲット ウィンドウ名です。</td>
                                    <td><code>&lt;param name="linktarget" value="_blank"/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>load-order</code>
                                    </td>
                                    <td>数値</td>
                                    <td>複数のビューを埋め込む場合に、ページでの読み込み順序を決めます。負の数を指定できます。</td>
                                    <td><code>&lt;param name="load-order" value="2"/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>mobile</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>モバイル デバイス用のタッチ操作に最適化されたクイック フィルターを表示します。</td>
                                    <td><code>&lt;param
						name='mobile' value='yes'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>name</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>次のような構造のオブジェクト パラメーターが必要です。[ワークブック名]/[シート名]/[オプションのカスタム ビュー名]<p> オプションのカスタム ビュー名を次のように書式設定します:username@domain/[custom view name]<br><br>Tableau Server または Tableau Cloud の URL を参照して <code>name</code> の値を確認する場合、URL の最後にあるセッション ID (<code>:iid=<i>&lt;n&gt;</i></code>) を除外します。</p></td>
                                    <td><code>&lt;param name='name' value='ExampleCoSales/Sales'/&gt;</code>
                                        <p><code>&lt;param
name='name' value='ExampleCoSales/Sales/jsmith@example.com/EastRegionSales'/&gt;</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:original_view</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td><code>name</code> パラメーターがワークブックまたはシートの URL を参照する (明示的にカスタム ビューを参照しない) 場合、このパラメーターを含めると、ビューを元のビューとして表示します。</td>
                                    <td><code>&lt;param name='filter' value=':original_view=yes'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>path</code>
                                        <p>(Tableau Server のみ。Tableau Cloud には適用されない)</p>
                                    </td>
                                    <td>文字列</td>
                                    <td>信頼できる認証の場合にのみ、<code>ticket</code> パラメーターと共に使用できません。<code>name</code> パラメーターの値を上書きし、URL として使用します。詳細については、Tableau Server 管理者ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/trusted_auth_webURL.htm" target="_blank">「チケット付きビューの表示」</a>を参照してください。</td>
                                    <td><code>&lt;param name='path' value='trusted/Etdpsm_Ew6rJY-9kRrALjauU/views/workbookQ4/SalesQ4'/&gt;</code>
                                        <p><code>http://tableauserver/trusted/Etdpsm_Ew6rJY-9kRrALjauU/views/workbookQ4/SalesQ4?:embed=yes&amp;:tabs=yes</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>showShareOptions</code>
                                    </td>
                                    <td><code>true</code>; <code>false</code></td>
                                    <td>埋め込みビューで [共有] オプションを表示するかどうかを制御します。</td>
                                    <td><code>&lt;param name='showShareOptions' value='true' /&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>site_root</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>必須。サイトの名前です。既定のサイト値は null (<code>value=''</code>) です。サーバーがマルチサイトで、信頼できる認証を使用する場合は、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/trusted_auth_webURL.htm" target="_blank">「チケット付きビューの表示」</a>を参照してください。</td>
                                    <td><code>&lt;param name='site_root' value='/#/Sales'/&gt;</code>
                                        <p><code>&lt;param name='site_root' value=''/&gt;</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>subscriptions</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>ツールバーの [サブスクリプション] ボタンを非表示にします。このボタンで、ユーザーはビューのスナップショットを定期的に受け取るためのメール登録をセットアップします。</td>
                                    <td>
                                        <p><code>&lt;param name='subscriptions' value='no'/&gt;</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>tabs</code>
                                    </td>
                                    <td><code>yes; no</code>
                                    </td>
                                    <td>タブの表示または非表示を切り替えます。</td>
                                    <td><code>&lt;param name='tabs' value='yes'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>ticket</code>
                                        <p>(Tableau Server のみ。Tableau Cloud には適用されない)</p>
                                    </td>
                                    <td>文字列</td>
                                    <td>信頼できる認証の場合にのみ、<code>path</code> オブジェクト パラメーターと共に使用できません。信頼できるチケットの償還の URL を構築するために、<code>name</code> オブジェクトと共に使用する必要があります。詳細については、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/trusted_auth_webURL.htm" target="_blank">「チケット付きビューの表示」</a>を参照してください。</td>
                                    <td><code>&lt;param name='ticket' value='9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5'/&gt;</code>
                                        <p><code>http://tableauserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes&amp;:tabs=yes</code>
                                        </p>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>toolbar</code>
                                    </td>
                                    <td><code>yes; no; top</code>
                                    </td>
                                    <td>ツールバーは既定で一番下に表示されます。このパラメーターが <code>top</code>に設定されている場合、ツールバーはビューの上に配置され、<code>no</code> に設定した場合、ツールバーは埋め込みビューから除外されます。</td>
                                    <td><code>&lt;param name='toolbar' value='top'/&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>tooltip</code>
                                    </td>
                                    <td><code>yes; no</code>
                                    </td>
                                    <td>このパラメーターを <code>no</code> に設定している場合は既定でツールヒントが表示されますが、ツールヒントは埋め込みビューから除外されます。</td>
                                    <td><code>&lt;param name='tooltip' value='no'/&gt;</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

## iframe タグ用 URL パラメーター

注: URL パラメーターを追加する前に、URL の最後の `:iid=[#]` を削除します。これは、現在のブラウザー セッションの一時的なビュー カウンターです。

<table class="table--plain">
                            <colgroup><col>
                            <col style="width: 101px;">
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr class="TableStyle-Basic-Border-Head-Header1">
                                    <th>URL パラメーター</th>
                                    <th>値</th>
                                    <th>説明</th>
                                    <th>例</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:dataDetails</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>ツールバーの [データ詳細] ボタンを非表示にします。このボタンで、ユーザーはそのビュー内で使用されるデータの詳細を確認できます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:dataDetails=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:showDataDetails</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>Tableau Catalog が有効になっている場合は、[データの詳細] ペインが開いた状態のビューが表示されます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:showDataDetails=yes</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:alerts</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>埋め込みビューの [アラート] ボタンを非表示にします。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:alerts=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:customViews</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td><span class="uicontrol">[変更を保存する]</span> オプション。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:customViews=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:device</code>
                                    </td>
                                    <td><code>desktop; tablet; phone</code>
                                    </td>
                                    <td>ダッシュボードがモバイル デバイス用のレイアウトを持っている場合、画面サイズにかかわりなく、特定のレイアウトが表示されます。このパラメーターが設定されていない場合、Tableau Server または Tableau Cloud が画面のサイズを検出し、適切なレイアウトを読み込みます。例として<a href="https://help.tableau.com/current/pro/desktop/ja-jp/embed_dashboard.htm" class="xref">ダッシュボードを埋め込む</a>を参照してください。</td>
                                    <td><code>http://tabserver/views/sales/sales_dashboard?:device=tablet</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:display_count</code>
                                        <p>(Tableau Public のみ)</p>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>左下の Tableau ロゴをクリックするときの合計ページビュー数を表示します。</td>
                                    <td><code>https://public.tableau.com/en-us/s/gallery/what-emoji-say-about-music?:display_count=yes</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:embed</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>必要な URL パラメーター。上部のナビゲーション エリアを非表示にして、ビューを Web ページに適切にブレンドできます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:format</code>
                                    </td>
                                    <td><code>pdf; png</code>
                                    </td>
                                    <td>ビューを PDF ファイルまたは .png ファイルとして表示します。</td>
                                    <td><code>http://tabserver/views/Sales/Q2?:format=pdf</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:highdpi</code>
                                    </td>
                                    <td><code>false</code>
                                    </td>
                                    <td>高解像度ディスプレイおよびデバイス用に標準的な DPI (1 インチあたりのドット数) を使用したビューのレンダリングを行います。</td>
                                    <td><code>http://tableauserver/views/Sales/Q2?:highdpi=false</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:linktarget</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>外部ハイパーリンクのターゲット ウィンドウ名です。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:linktarget=_blank</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:openid_hd</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>OpenIDConnect で認証するときに使用されます。ユーザーが属するホスト ドメインを指定します。たとえば、ドメイン選択のペインをレンダリングしたくない場合は、このオプションを使用できます。<code>:openid_login_hint</code> と組み合わせて使用して、完全なユーザー識別子を指定します。</td>
                                    <td><code>http://tabserver/views/Sales/Q2?:openid_hd=example.com</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:openid_login_hint</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>OpenIDConnect で認証するときに使用されます。完全なユーザー識別子 (メールアドレス) を指定します。<code>:openid_hd</code> と組み合わせて使用して、ユーザーが属するホスト ドメインを指定します。</td>
                                    <td><code>http://tabserver/views/Sales/Q2?:openid_login_hint=tara@example.com</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td>:<code>record_performance</code><p>(Tableau Server のみ。Tableau Cloud には適用されない)</p></td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>ビューのパフォーマンスの記録を開始します。URL の後、セッション ID (<code>:iid=<i>&lt;n&gt;</i></code>) の直前にこれを追加します。詳細については、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/perf_record_create_server.htm" target="_blank">「パフォーマンスの記録の作成」</a>を参照してください。</td>
                                    <td><code>http://tabserver/views/Sales2013/Regions?:recordperformance=yes</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><a name="refresh_param"></a><code>:refresh</code>
                                    </td>
                                    <td><code>yes</code>
                                    </td>
                                    <td>Tableau Server または Tableau Cloud からの最新のデータを使用してビューをレンダリングします。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/refresh.htm" class="xref">データの更新または自動更新の一時停止</a>を参照してください。<p class="note"><b>ヒント:</b> ビューを継続的に更新するには、Web ページの <code>&lt;head&gt;</code> セクションで、<code>&lt;meta http-equiv="refresh" content="#"&gt;</code> を追加します。ここで、<code>#</code> は更新間隔 (秒) です。</p></td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:refresh=yes</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:render</code>
                                    </td>
                                    <td><code>true</code>; <code>false</code>; number</td>
                                    <td>クライアント側レンダリングが有効な場合 (既定)、<code>false</code> に設定するとセッションのサーバー側レンダリングが強制的に実行されます。これを <code>true</code> に設定すると、セッションのクライアント側レンダリングが強制的に実行されます。<p>ビューがサーバーによってレンダリングされる上記の複雑性のしきい値を設定するために、1 ～ 100 の数値を入力できます。詳細については、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/browser_rendering.htm" target="_blank">「クライアント側レンダリングについて」</a>を参照してください。</p></td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:render=false</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:revert</code>
                                    </td>
                                    <td><code>all; filters; sorts; axes; shelves</code>
                                    </td>
                                    <td>項目を元の状態に戻します。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:revert=all</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:showAppBanner</code>
                                    </td>
                                    <td><code>false</code>
                                    </td>
                                    <td>モバイル Web ブラウザーで [Tableau Mobile で開く] のバナーを非表示にします。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:showAppBanner=false</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:showAskData</code>
                                    </td>
                                    <td><code>false</code>
                                    </td>
                                    <td>埋め込みビューのツールバーで [データに聞く] ボタンを非表示にします。既定では、[データに聞く] ボタンが表示されます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:showAskData=false</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:showShareOptions</code>
                                    </td>
                                    <td><code>true</code>; <code>false</code></td>
                                    <td>埋め込みビューで [共有] オプションを表示するかどうかを制御します。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:showShareOptions=true</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:showVizHome</code>
                                        <p>(Tableau Public のみ)</p>
                                    </td>
                                    <td><code>yes; no</code>
                                    </td>
                                    <td>Tableau Public のコンテンツ ナビゲーション インターフェイスを表示または非表示にします。他の Web ページに Viz を埋め込むときは no に設定します。</td>
                                    <td><code>https://public.tableau.com/en-us/s/gallery/what-emoji-say-about-music?:showVizHome=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:subscriptions</code>
                                    </td>
                                    <td><code>no</code>
                                    </td>
                                    <td>埋め込みビューの [サブスクライブ] ボタンを非表示にします。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:subscriptions=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:tabs</code>
                                    </td>
                                    <td><code>yes; no</code>
                                    </td>
                                    <td>タブの表示または非表示を切り替えます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:tabs=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:toolbar</code>
                                    </td>
                                    <td><code>yes; no; top</code>
                                    </td>
                                    <td>このパラメーターが設定されていない場合、ツールバーは下部に既定で表示されます。<code>no</code> の場合、ツールバーは埋め込みビューから除外されます。<code>top</code> の場合、ツールバーはビューの上に配置されます。</td>
                                    <td><code>http://tabserver/views/Date-Time/DateCalcs?:embed=yes&amp;:toolbar=no</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td><code>:tooltip</code>
                                    </td>
                                    <td><code>yes; no</code>
                                    </td>
                                    <td>このパラメーターが設定されていない場合、ツールヒントがビューに既定で表示されます。<code>no</code> に設定されている場合、ツールヒントは埋め込みビューから除外されます。</td>
                                    <td><code>http://tabserver/views/workbookQ4/SalesQ4?:embed=yes&amp;:tooltip=no</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>