---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07f40085c7f321cb876226acc65b2a87194f14eeac79b8aed919128a1b34c6da
title: サーバー設定 (全般とカスタマイズ)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/maintenance_set.md
canonical_url: https://help.tableau.com/current/server/ja-jp/maintenance_set.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66988e9d683c333e8419f27910d418002b493c910493f6275c61467ad93e2c38
description: Reference for general and customization server settings on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# サーバー設定 (全般とカスタマイズ)

次の設定は \[サーバー - 設定\] の \[全般\] および カスタマイズ ページで使用できます。

サーバー上に複数のサイトがある場合、これらの設定の多くは \[サーバー設定\] ページから \[サイト設定\] ページに移動します。これらの設定には、\[Moves to Site Settings on multi-site servers (複数サイト サーバーのサイト設定に移動)\] というマークが表示されます。

## 全般

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 261px;">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 437px;">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;">設定</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: left;">説明</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>サイト名と ID</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザー インターフェイスに表示されるサイト名と、サイトの URL に表示される ID を指定します。([既定] サイトを編集している場合は、ID を変更できません)。<p>URL の "#/site" の部分を変更することはできません (例: http://localhost/#/site/sales)。マルチサイト サーバー環境では、これらの設定が既定サイト以外のサイトの URL に表示されます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ストレージ</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">[サーバーの上限]</span> または <span class="uicontrol">[GB]</span> のいずれかを選択します。[GB] を選択した場合は、パブリッシュされたワークブックや抽出などのデータ ソースに適用するストレージ容量の制限に必要な GB 数を入力します。<p>サーバーの上限を設定してサイトがそれを超えた場合、パブリッシャーはサイトが制限内に戻るまで、新しいコンテンツをアップロードできません。サーバー管理者は、[サイト] ページの [最大容量] および [使用容量] 列を使用して、容量に対するサイトの使用量を管理できます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>リビジョン履歴</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サーバーに保存されているワークブック、フロー、およびデータ ソースの以前のバージョンの数を指定します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ユーザーの管理</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サーバー管理者のみがユーザーの追加と削除、およびサイト ロールの変更を実行できるようにするか、サイト管理者にも権限を付与するかを指定します。<p>サイト管理者にユーザーの管理権限を与える場合、サイト管理者がサイトに追加できるユーザー数を、次のいずれかを選択して指定します。</p><ul><li>[サーバーの上限] では、利用可能なサーバー接続ライセンス数を追加します。コアベースのライセンス設定を使用するサーバーについては、制限はありません。</li><li>[サイトの上限] では、サイト管理者が、指定された上限までユーザーを追加できます。</li><li>[サイト ロールの上限] では、サイト管理者が、サイトに指定されたライセンス上限まで各サイト ロールのユーザーを追加できます。</li></ul><p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/view_licenses.htm" target="_blank">「サーバー ライセンスの表示」</a>を参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Web 作成</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイトのブラウザー ベースの作成を有効にするかどうかを制御します。ワークブックの Web 作成が無効になっている場合、ユーザーはパブリッシュされたワークブックをサーバー Web 環境から作成または編集することはできませんが、代わりに、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> を使用してワークブックをもう一度パブリッシュする必要があります。フローの Web 作成が無効になっている場合、ユーザーはパブリッシュされたフローをサーバー Web 環境から作成または編集することはできませんが、代わりに、<span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> を使用してフローをもう一度パブリッシュする必要があります。<p>詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/web_author_enable.htm" target="_blank">「サイトの Web 作成アクセスと機能の設定」</a>を参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Prep Conductor</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">適切なパーミッションを持つユーザーがフローをスケジュール設定および監視できるかどうかを制御します。Tableau Prep Conductor は、Tableau <span class="mc-variable Variables.DM_sku variable">データ管理</span> の一部です。詳細については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_conductor_get_started.htm" target="_blank">「Tableau Prep Conductor について」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Catalog</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau Server または Tableau Cloud サイトが <span class="mc-variable Variables.DM_sku variable">データ管理</span> でライセンス設定されている場合は、Catalog 機能をオフにします。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/dm_catalog_enable.htm#disable-catalog" target="_blank">「Catalog の無効化」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>メール設定</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">アラートとサブスクリプションの自動メールに表示される送信元アドレスとメッセージ フッターを指定します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>スケジュールされた更新を実行した後のワークブック パフォーマンス</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最近表示したワークブックをスケジュールされた更新で事前に計算し、それらのワークブックをより速く開きます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/perf_workbook_scheduled_refresh.htm" target="_blank">「スケジュールされた更新後のワークブック パフォーマンスの設定」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ワークブック パフォーマンスのメトリクス</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイト ユーザーがワークブックの実行方法 (読み込みの速度など) に関するメトリクスを収集できるようにします。記録を開始するには、ワークブックの URL にパラメーターを追加する必要があります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/perf_record_create_server.htm" target="_blank">「パフォーマンスの記録の作成」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>[管理対象のキーチェーンのクリーン アップ]</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイト管理者は、サイトで OAuth 接続用に保存された認証資格情報キーチェーンを管理できます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/protected_auth.htm#removing-unused-keychain-records" target="_blank">「OAuth 接続」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>[抽出更新タスクを自動的に一時停止する]</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau ではリソースを節約するために、非アクティブなワークブックの抽出更新タスクを自動的に中断することができます。この機能は、毎週またはより頻繁に実行される更新スケジュールのみに適用されます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/extract_auto_suspend.htm" target="_blank">「非アクティブなワークブックの抽出更新を自動的に中断する」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ユーザーの表示状態</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">他のユーザーに表示されるユーザー名とグループ名を制御します。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/user_visibility.htm" target="_blank">「サイト ユーザーの表示状態の管理」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>「データに聞く」の可用性</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データ ソースに対して既定で「データに聞く」を有効にするか無効にするかを制御します。「データに聞く」では、ユーザーは会話言語を使用してデータを照会し、自動的に Viz を表示できます。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/ask_data.htm" target="_blank">「「データに聞く」機能を使用した自動的なビューの構築」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>「データの説明を見る」の可用性</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">適切なパーミッションを持つサイト ユーザーが「データの説明を見る」を実行できるかどうか、および作成者が「データの説明を見る」の設定にアクセスできるかどうかを制御します。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/explain_data_control_access.htm" class="xref">「データの説明を見る」へのアクセスの制御</a>を参照してください。「データの説明を見る」の詳細については、<a href="https://help.tableau.com/current/server/ja-jp/explain_data.htm" class="xref">「データの説明を見る」を使用して、インサイトをより早く発見する</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>[データベースおよびテーブルに関するメタデータへの自動アクセス]</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">派生パーミッションを使用して、外部アセットに対する特定の機能をユーザーに自動的に付与します。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/dm_perms_assets.htm#derived_checkbox" target="_blank">「派生パーミッションをオフにする」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>[系列の機密データ]</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">関連するメタデータに対する適切なパーミッションをユーザーが持っていない場合に、系列の機密データを難読化するか、またはフィルターリングするかを指定します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/dm_perms_assets.htm#lineage_checkbox" target="_blank">「系列の機密データ」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><strong>保存中の抽出の暗号化</strong>
                                </p>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau Server に保存中の .hyper 抽出を暗号化できます。Server 管理者は、サイト上のすべての抽出の暗号化を実施したり、特定のパブリッシュ済みワークブックやデータ ソースに関連付けられたすべての抽出をユーザーが暗号化するのを許可したりできます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/security_ear.htm" target="_blank">「保存中の抽出の暗号化」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Tableau Mobile</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>オフラインのプレビューを有効にする</p>
                                        <p>ユーザーが Tableau Mobile のサイトにアクセスしたときに、オフライン プレビューを生成して表示するかどうかを制御します。詳細については、「Tableau Mobile 展開ガイド」の<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_snapshots.htm" target="_blank">「デバイスでの Tableau Mobile データの管理」</a>を参照してください。</p>
                                    </li>
                                    <li>
                                        <p>アプリ ロックを有効にする</p>
                                        <p>Tableau Mobile でユーザーがサイトを開くには、生体認証方法またはデバイス パスコードが必要です。詳細については、「Tableau Mobile 展開ガイド」の<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#enable-app-lock-for-added-security" target="_blank">「アプリ ロックを有効にしてセキュリティを強化する」</a>を参照してください。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>共有</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーが他のユーザーとアイテムを直接共有できるようにします。アイテムが共有されると、受信者は通知を受け取り、アイテムは受信者の [自分と共有] ページに追加されます。この設定が有効でない場合、ユーザーは共有するリンクのみをコピーできます。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/shareworkbooks.htm" target="_blank">「Web コンテンツの共有」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>コメント</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーが各ビューの [コメント] サイド ペインにコメントを追加し、@mentions で他の Tableau ユーザーにメールで通知できるかどうかを制御します。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/comment.htm" target="_blank">「ビューのコメント」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>データ主導アラート</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データが重要なしきい値に到達したときに、ユーザーが自動でメールを受信できるようにします。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm" target="_blank">データドリブン アラートの送信</a>に関するページを参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>タグ付け</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーがアイテムに追加できるタグの数を指定します。既定の制限は 50 タグで、最大は 200 タグです。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/tags.htm" target="_blank">「タグの使用」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ビューの推奨事項</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">推奨事項をサイトに表示するかどうか、および推奨アイテムを見たユーザーの名前を推奨ツールヒントに表示するかどうかを制御します。<p class="note"><b>注:</b> Tableau Server を使用している場合、管理者が推奨を無効にすることができます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>アクセス権の要求</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ユーザーはコンテンツまたはプロジェクトの所有者にアクセス権の要求を送信できます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/Request_access.htm" target="_blank">「サイト ユーザーにコンテンツへのアクセスを要求できるようにする」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>クロスデータベース結合</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">複数のソースからのデータを結合するときに、結合プロセスが実行される場所を指定します。詳細については、Tableau ユーザーヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm#integration" target="_blank">「異なるデータベースのテーブルを組み合わせる」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>メトリクス コンテンツのタイプ</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>サイトでメトリクスを使用できるかどうかを制御します。有効にすると、ユーザーはビューからメトリクスを作成でき、メトリクスはコンテンツ タイプとして表示されます。無効にすると、メトリクスはサイトに表示されないか、同期を継続します。ただし、この機能をもう一度有効にすると、以前に作成したメトリクスを再び表示できます。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/metrics_admin.htm" target="_blank">Tableau Cloud ヘルプ</a>または <a href="https://help.tableau.com/current/server/ja-jp/metrics_admin.htm" target="_blank">Tableau Server ヘルプ</a>の「メトリクスのセットアップ」を参照してください。</p>
                                <div class="note--warning">
                                    <p><strong>従来のメトリクス機能の廃止</strong>
                                    </p>
                                    <p>Tableau の従来のメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。2023 年 10 月に、Tableau は Tableau Cloud および Tableau Server バージョン 2023.3 に従来のメトリクスを埋め込む機能を廃止しました。Tableau Pulse では、メトリクスを追跡し、データについて質問するためのエクスペリエンスが向上しました。新しいエクスペリエンスの詳細については、<a href="https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm">「Tableau Pulse を使用したメトリクスの作成」</a>を参照し、廃止される機能のについては、<a href="https://help.tableau.com/current/online/ja-jp/metrics_create.htm">「メトリクスの作成とトラブルシューティング (廃止)」</a>を参照してください。</p>
                                </div>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>サイトにおける抽出のタイム ゾーン</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サイトにおける抽出ベースのデータ ソースの既定タイム ゾーンは、協定世界時 (UTC) です。サイト管理者は、別のタイム ゾーンを設定できます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/tz_for_extracts.htm" target="_blank">「サイトのタイム ゾーンを抽出用に設定する」</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>今すぐ実行</b>
                                <p>複数サイト サーバーでは、これはサーバー設定 (ページ下部) と [サイト設定] の両方に表示されます。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>サーバー管理者はこの設定を使用して、ユーザーが抽出更新、フロー実行、サブスクリプションを手動で実行することを許可またはブロックできます。この設定は、サーバー レベルで適用して Tableau Server 上のすべてのサイトを含めたり、サイト レベルで適用して特定のサイトのみを含めたりすることができます。</p>
                                <ul>
                                    <li>既定では、このオプションはユーザーが手動でジョブを実行できるように設定されています。ユーザーによるジョブの手動実行を防止するには、このチェック ボックスをオフにします。</li>
                                    <li>これは、ユーザーが Web インターフェース、REST API 呼び出し、tabcmd コマンドによって手動で開始したジョブにのみ適用されます。スケジュールされたタスクによって開始されたジョブは、引き続きスケジュール時刻に実行され、影響を受けません。</li>
                                    <li><span class="uicontrol">[今すぐ実行]</span> を選択すると、ユーザーは Web 上のデータ ソースの接続タイプ (ライブ/抽出) を変更できます。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>通知の管理</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">抽出ジョブ、フローの実行、または他のユーザーによるコンテンツやコメント内のメンションの共有などのイベント通知を、サイト ユーザーが受信する方法を制御します。通知は、通知センターを介して Tableau サイトに表示するか、メールで送信できます。通知が有効になっている場合、ユーザーは [アカウント設定] ページで通知設定を構成できます。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>フロー サブスクリプション</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フローの所有者がフローの出力データを含むメールを、自分自身や他のユーザー宛てにスケジュールに基づいて送信できるかどうかを制御します。フロー サブスクリプションを許可する場合、フロー出力データをサブスクリプション メールに含めるかどうか、およびフロー出力ファイルをメールに添付するかどうかを制御することができます。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/prep_conductor_subscribe_to_flow.htm" class="xref">フロー実行の成功をユーザーに通知する</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Web ページ オブジェクト</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">これらのダッシュボード オブジェクトでターゲット URL を表示できるかどうかを制御します。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_create.htm#Be_security-savvy" target="_blank">Web ページ オブジェクトのセキュリティ</a>に関するページを参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>[パーソナル スペース]</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Creator および Explorer サイトのユーザーがコンテンツを作成してプライベート パーソナル スペースに保存できるようにします。パーソナル スペースがオンになっている場合、ユーザーのストレージ制限を設定できます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/personal_space.htm" class="xref">パーソナル スペースでプライベート コンテンツを作成および編集</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>コレクション</strong>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">コレクションを利用できるかどうかを制御します。コレクションをオンにすると、ユーザーはコンテンツを整理するためのコレクションを作成したり、他のユーザーが利用できるコレクションを閲覧したりすることができます。詳細については、「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/collections.htm">コレクション内のアイテムを整理する</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>OAuth クライアント レジストリ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">コネクタのサブセットの場合、サイトのカスタム OAuth クライアントを登録すると、サーバー用に構成された OAuth クライアントを上書きできます。カスタム OAuth クライアントを登録することにより、新規および既存の接続で、サーバー全体の OAuth クライアントの代わりにサイトレベルの OAuth クライアントを使用できるようになります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/protected_auth.htm#custom_oauth_server" class="xref">サイトのカスタム OAuth の設定</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ビューの高速化</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Creator および Explorer のサイト ユーザーが、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ワークブックのビューをアクセラレートして読み込み時間を短縮できるかどうかを制御します。ビューの高速化を許可する場合、高速化するビューの最大数を設定し、高速化タスクが繰り返し失敗するビューの高速化を自動的に停止するように選択できます。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/data_acceleration.htm">ビューの高速化</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">スタート ページ</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">すべてのユーザーに対し、サーバーの現在の既定のスタート ページにリンクします。既定のスタート ページを変更する方法の詳細については、<a href="https://help.tableau.com/current/server/ja-jp/maintenance_startpg.htm" class="xref">すべてのユーザーの既定のスタート ページの設定</a>を参照してください。個々のユーザーがこの設定を上書きできます (詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm" target="_blank">「プロファイルおよびアカウント設定へのアクセス」</a>を参照してください)。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ゲスト アクセス</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau Server アカウントにサインインしなくても埋め込みビューの表示と操作を許可します。ゲスト ユーザー アカウントにパーミッションを割り当て、各ビューに対して許可する操作を制御できます。このオプションはコア ベースのサーバー ライセンスでのみ使用可能です。<p>これは、<a href="https://help.tableau.com/current/server/ja-jp/config_general.htm">セットアップ</a>時に選択できる <span class="uicontrol">[自動ログオンを有効にする]</span> オプションでは使用できません。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>コンテンツ内の埋め込み認証資格情報</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>パブリッシャーに対し、データ ソース、フロー、またはワークブックへの認証資格情報の埋め込みを許可する</p>
                                        <p>パブリッシュされたワークブックまたはフローにパスワードを付けることで、データ ソースに接続する Web ユーザーを自動的に認証することをパブリッシャーに許可します。パスワードはワークブックまたはフローの入力時に追加され、サーバーからのみアクセス可能です。たとえば、ワークブックを <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> で開くときは、引き続きユーザー名とパスワードを入力してデータ ソースに接続する必要があります。この設定をオフにすると、既存の埋め込みパスワードはすべて保存されますが、認証には使用されません。この設定を再びオンにしても、ユーザーはパスワードを再度埋め込む必要はありません。</p>
                                    </li>
                                    <li>
                                        <p>パブリッシャーに対し、フローの実行や抽出の更新スケジュールの設定を許可する</p>
                                        <p>パブリッシャーがワークブックやフローをスケジュールに割り当てることを許可します。このオプションは、<span class="uicontrol">[パブリッシャーにデータ ソース、フロー、またはワークブックへの認証資格情報の埋め込みを許可する]</span> が有効になっている場合にのみ使用できます。この設定を有効にすると、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ユーザーには [パブリッシュ] ダイアログ ボックスでスケジュール オプションが表示されます。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="sign_in_custom"></a><b>サインインのカスタマイズ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>サーバー サインイン ページにカスタム注記を追加します。[サインイン] 設定でテキストを追加できます。オプションで URL を追加し、テキストをリンクにすることができます。このメモは、ユーザーがサインイン エラーを受け取った場合にも表示されます。</p>
                                <p>カスタム ノートは Tableau Mobile では表示されません。Tableau Server が<a href="https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm" target="_blank">アイデンティティ プール</a>を使用して構成されている場合、サインイン カスタマイズ ノートは、すべてのサインイン オプションの下にある Tableau Server のランディング ページと、最初のプール (TSM で構成済み) ユーザーがユーザー名とパスワードを入力するページの両方に表示されます。</p>
                                <p>カスタム注記を設定するには、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> のサイトにサインインします。左側のナビゲーション ペインで、ドロップダウンのサイト一覧から <span class="uicontrol">[すべてのサイトの管理]</span> を選択します。<span class="uicontrol">[設定]</span> を選択し、<span class="uicontrol">[サインインのカスタマイズ]</span> にメッセージを追加します。</p>
                                <p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/customize.htm" class="xref">サーバーのカスタマイズ</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="Recommendations_admin"></a><strong>推奨トレーニングのスケジュール</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">推奨情報には、データ ソースとテーブルの推奨情報 (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の場合) とビューの推奨情報 (Tableau Server の場合) の 2 つの形式があります。推奨事項は、コンテンツの人気度、あるいは現在のユーザーと似た別のユーザーが使用しているコンテンツに基づいて提案されます。<p>トレーニングスケジュールは、推奨事項を最新に保つために、新しいコンテンツと新しい利用状況の情報をサーバーが確認する頻度を制御します。新しいコンテンツには、新規および更新済みのデータ ソースおよびワークブックが含まれます。新しい利用状況の情報には、"Laura Rodriquez が Food Catering データ ソースを使用" や "Henry Wilson が Monthly Sales ビューにアクセスした" といった情報が含まれます。</p><p>サーバーのパフォーマンスに影響がある場合は、サーバーの負荷が低いときにこのプロセスが実行されるようにスケジュールしてください。パフォーマンスへの影響を追跡するには、<a href="https://help.tableau.com/current/server/ja-jp/adminview_backgrnd_nonextract.htm" class="xref">抽出以外のバックグラウンド タスク</a> ビューの[推奨トレーナー]または[ビュー推奨トレーナー] タスクを探します。</p><p>推奨事項を無効化する場合は、<a href="https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#recommendations">tsm configuration set</a> オプションの「recommendations.enabled」を false にします。ビューの推奨事項のみを無効にする場合は、オプション "recommendations.vizrecs.enabled" を false に変更します。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">接続されたクライアント</span>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">モバイル ユーザーが Tableau Server に接続する度に毎回サインインして認証資格情報を提供する必要があるかどうか、またはデバイスが初回に正しく認証された後は認証資格情報を入力しなくてもデバイスを Tableau Server に接続できるかをコントロールします。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/devices_connected_credentials.htm" class="xref">自動クライアント認証を無効にする</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>言語とロケール</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">サーバーのユーザー インターフェイスで使用する言語やビューに使用するロケールを制御します。ユーザーは自分の [アカウント設定] ページでこの設定をオーバーライドできます。なお、言語とロケールの決定に使用される最初の設定は Web ブラウザーの設定です。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/lang_intro.htm" class="xref">Tableau Server の言語とロケール</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>データ ソースの保存済み認証資格情報</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>
                                        <p>ユーザーに対し、データ ソースのパスワードの保存を許可する</p>
                                        <p>ユーザーに [パスワードを保存する] を選択し、複数のアクセスとブラウザー、デバイスにわたってデータ ソース パスワードを保存できるように許可します(既定では、ユーザーは「ログアウトするまでパスワードを保存する」ように選択でき、1 回のブラウザー セッションの間のみ、パスワードを保存することができます)。</p>
                                        <p>管理者はいつでも、<a href="https://help.tableau.com/current/server/ja-jp/maintenance_clearpw.htm">すべての保存済みパスワードをクリアする</a>ことができます。また、ユーザーは自分の保存済みパスワードをクリアできます。</p>
                                    </li>
                                    <li>
                                        <p>ユーザーに対し、データ ソースの OAuth アクセス トークンの保存を許可する</p>
                                        <p>ユーザーによるアクセス トークンのユーザー設定への保存を許可します。アクセス トークンは OAuth 接続をサポートするクラウド データ ソースによって提供されます。また、アクセス トークンはデータへのアクセスを許可するためにユーザー名とパスワードの代わりに使用されます。</p>
                                        <p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/protected_auth.htm" class="xref">OAuth 接続</a>を参照してください</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">リンクされたタスク</span>
                                <p>複数サイト サーバーでは、これは [サーバー設定] と [サイト設定] の両方に表示されます。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>サーバー管理者はこの設定を使用して、フロー タスクを順に実行するスケジュール設定をユーザーに許可します。また、ユーザーが <span class="uicontrol">[今すぐ実行]</span> を使用して、スケジュールされたフロー タスクをトリガーして実行できるようにすることも可能です。</p>
                                <p>この設定は、サーバー レベルで適用して、Tableau Server 上のすべてのサイトを含めることができます。この設定は、サイト レベルで無効にして、特定のサイトのみを含めることができます。</p>
                                <p>リンクされたタスクをスケジュールした後にサーバー設定をオフにした場合、実行中のタスクはすべて完了しますが、スケジュール済みのリンクされたタスクは非表示になり、<span class="uicontrol">[スケジュールされたタスク]</span> タブに表示されなくなります。</p>
                                <p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/prep_conductor_schedule_flow_task.htm#linked_tasks" target="_blank">「リンクされたタスクのスケジュール」</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p><span class="uicontrol">フロー パラメーター</span>
                                </p>
                                <p>複数サイト サーバーでは、これは [サーバー設定] と [サイト設定] の両方に表示されます。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>ユーザーは、パラメーターを含むフローをスケジュールして実行できます。<br></p>
                                <p>管理者は、フロー パラメーターで任意の値が受け入れられるようにすることもできます。このオプションを有効にすると、フロー ユーザーはパラメーターに任意の値を入力できるため、ユーザーがアクセスすべきではないデータがパブリッシュされる可能性があります。</p>
                                <p>パラメーターは、ファイル名、パス、テーブル名のインプット ステップ、またはカスタム SQL クエリを使用する場合は、ファイル名、パス、テーブル名のアウトプット ステップ、およびフィルターまたは計算値の任意のステップ タイプに入力できます。</p>
                                <p>フロー パラメーターの設定は、サーバー レベルで適用して、Tableau Server 上のすべてのサイトを含めることができます。この設定は、サイト レベルで無効にして、特定のサイトのみを含めることができます。</p>
                                <p>パラメーターを使用する方法についての詳細は、Tableau Prep ヘルプの「<a href="https://help.tableau.com/current/prep/ja-jp/prep_parameters.htm" target="_blank">フローでパラメーターを作成して使用する</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Active Directory の同期</strong>
                                <p>サーバーが AD アイデンティティ ストア用に構成されている場合にのみ表示されます。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Active Directory グループを定期的に同期する</span>オプションを選択した後で、指定したスケジュールに基づいて <span class="mc-variable Variables.ProductName variable">Tableau Server</span> 内のすべての Active Directory の同期をコントロールします。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/groups_globalsync.htm#assertions" class="xref">サーバー上のすべての外部ディレクトリ グループの同期</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>既定の設定へのリセット</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">セットアップ後に変更された上記のサーバー設定がすべて元の状態に戻ります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a name="assertions"></a><b>グループ メンバーシップのアサーション</b>
                                <p>複数サイトのサーバーでは、これは [サーバー設定] と [サイト設定] の両方に表示されます。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>ユーザーが Tableau Server に認証されるときにグループ メンバーシップを動的にアサートすることにより、ローカル グループのメンバーシップを IdP または接続済みアプリを通じて制御および管理できるようになります。SAML アサーションまたは JSON Web トークン (JWT) で追加の設定が必要です。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/groups_create_local.htm#assertions" class="xref">アサーションを使用した動的グループ メンバーシップ</a>を参照してください。</p>
                                <p><b>注:</b> サイト レベルの設定を有効にするには、サーバー全体の設定を有効にしておく必要があります。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="group_sets"></a><b>グループ セット</b>
                                <p>複数サイト サーバーの [サイト設定] に移動します。</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">[グループ セット]</span> ページと、グループ セットを作成する機能を有効にします。グループ セットは、特定のユーザー (サーバー管理者、サイト管理者、プロジェクト所有者、コンテンツ所有者) が使用できます。グループ セットを使用するとパーミッション ルールを適用することができ、パーミッションがグループ セットに基づいているコンテンツにアクセスするには、ユーザーがグループ セット内のすべてのグループのメンバーである必要があります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/group_sets.htm" class="xref">グループ セットの操作</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## カスタマイズ

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 261px;">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <th class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: left;">設定</th>
                                <th class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: left;">説明</th>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ウェルカムバナー</strong>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                    <p>すべてのサーバー ユーザーに表示するホーム ページのウェルカム バナーにカスタム メッセージを追加します。カスタム メッセージには、最大 120 文字のテキストとハイパーリンク、および段落区切りを 1 つ含めることができます。管理者は、サーバーの既定の Tableau ウェルカム バナーを無効にすることもできます。</p>
                                    <p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/customize.htm" class="xref">サーバーのカスタマイズ</a>を参照してください。</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## モバイル

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                        <colgroup><col style="width: 196px;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td><b>設定</b>
                                </td>
                                <td><b>説明</b>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Tableau Mobile</strong>
                                </td>
                                <td>
                                    <p>&nbsp;</p>
                                </td>
                            </tr>
                            <tr>
                                <td>アプリ ロック</td>
                                <td>ユーザーがこのサイトを Tableau Mobile で開くには、生体認証方式またはデバイスのパスコードが必要です。詳細については、「Tableau Mobile 展開ガイド」の「<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#enable-app-lock-for-added-security" target="_blank">アプリ ロックを有効にしてセキュリティを強化する</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>オフライン プレビュー</td>
                                <td>ユーザーが Tableau Mobile のサイトにアクセスしたときに、オフライン プレビューを生成して表示するかどうかを制御します。詳細については、「Tableau Mobile 展開ガイド」の<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_snapshots.htm" target="_blank">「デバイスでの Tableau Mobile データの管理」</a>を参照してください。</td>
                            </tr>
                            <tr>
                                <td><strong>モバイル セキュリティ ポリシー</strong>
                                    <p>バージョン 2023.1.0 の追加</p>
                                </td>
                                <td>一部のセキュリティ ポリシーは自動的に有効になり、無効にすることはできません。モバイル セキュリティ ポリシーは、Tableau Mobile の MAM バージョンでは利用できません。<p><strong>注: </strong>サイト レベルで構成されたモバイル セキュリティ ポリシーは、サーバーレベルのモバイル セキュリティ ポリシーよりも優先順位が高くなります。</p></td>
                            </tr>
                            <tr>
                                <td>
                                    <p>ジェイルブレイク検出</p>
                                </td>
                                <td>「ジェイルブレイク」または「ルート化」されたデバイスを使用している Tableau Mobile アプリ ユーザーが Tableau のコンテンツにアクセスできるかどうかに加えて、ジェイルブレイクまたはルート化されたデバイスが検出されたときに発生する応答のレベルを制御します。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>マルウェア検出 (Android のみ)</td>
                                <td>モバイル デバイスでマルウェア検出を有効にするかどうかに加えて、マルウェアが検出されたときに発生する応答のレベルを制御します。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                            </tr>
                            <tr>
                                <td>ポリシーの更新を行わないオフラインの最大日数</td>
                                <td>モバイル デバイスがオフラインの状態でアプリを使用できる最大日数を設定するかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                            </tr>
                            <tr>
                                <td>デバッグの防止</td>
                                <td>モバイル デバイスでデバッガーを防止するかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                            </tr>
                            <tr>
                                <td>画面共有とスクリーンショット (Android のみ)</td>
                                <td>Tableau Mobile ユーザーがアプリ内でスクリーンショットを撮ったり、画面共有を使用したりできるかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                            </tr>
                        </tbody>
                    </table>