---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92e5b4e316f6b7ffe9550c02bb0122c00acb2ff3aa6a734a674e0feecf03da5a
title: サイト設定リファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/sites_add.md
canonical_url: https://help.tableau.com/current/online/ja-jp/sites_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70c9327883a5f970a723a394508933725095331f5d5ba9e6748c698f11a53d74
description: Reference for site settings available in Tableau Cloud and Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# サイト設定リファレンス

以下の設定を使用して、自分の組織に合うようにサイトをカスタマイズします。サイト設定を表示および編集するには、Tableau Cloud のサイト管理者または Tableau Server のサーバー管理者である必要があります。

サイト設定の表示は、Tableau Cloud と Tableau Server で異なります。使用できる設定は、サイトの構成と、Tableau Cloud と Tableau Server のどちらを使用するかによって異なります。Ctrl+F (Windows) または Command+F (macOS) を押して設定を検索すると、以下の特定の設定を簡単に見つけることができます。

## サイト設定へのアクセス

- (Tableau Cloud) ホーム ページで、サイド ペインを展開し、下部にある \[設定\] をクリックします。
    
    ![設定オプションを備えた Tableau Cloud ナビゲーション メニュー。](/tableau/current/ja-jp/online/ja-jp/Img/site_settings_sidebar.png)
- (Tableau Server) 既存のサイトを編集している場合は、\[サイト\] ページでそのサイトを選択し、**\[設定の編集\]** を選択します。または、単一サイトの展開で、サイド ペインの下部にある \[設定\] をクリックします。
    
    ![Tableau サイトの設定の編集。](/tableau/current/ja-jp/online/ja-jp/Img/sites_ms_edit.png)

## \[全般\] タブ

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>設定</b>
                            </td>
                            <td><b>説明</b>
                            </td>
                        </tr>
                        <tr>
                            <td>[サイト名と ID] (Tableau Server 管理者のみ)</td>
                            <td>ユーザー インターフェイスに表示されるサイト名と、サイトの URL に表示される ID を指定します。([既定] のサイトを編集している場合は、ID を変更できません)。<p>URL の "#/site" の部分を変更することはできません (例: http://localhost/#/site/sales)。マルチサイト サーバー環境では、これらの設定が既定サイト以外のサイトの URL に表示されます。</p></td>
                        </tr>
                        <tr>
                            <td>[ストレージ] (Tableau Server 管理者のみ)</td>
                            <td><span class="uicontrol">[サーバーの上限]</span> または <span class="uicontrol">[GB]</span> のいずれかを選択します。[GB] を選択した場合は、パブリッシュされたワークブックや抽出などのデータ ソースに適用するストレージ容量の制限に必要な GB 数を入力します。<p>サーバーの上限を設定してサイトがそれを超えた場合、パブリッシャーはサイトが制限内に戻るまで、新しいコンテンツをアップロードできません。サーバー管理者は、[サイト] ページの [最大容量] および [使用容量] 列を使用して、容量に対するサイトの使用量を管理できます。</p></td>
                        </tr>
                        <tr>
                            <td>[リビジョン履歴] (Tableau Server 管理者のみ)</td>
                            <td>サーバーに保存されているワークブック、フロー、およびデータ ソースの以前のバージョンの数を指定します。</td>
                        </tr>
                        <tr>
                            <td>[Tableau Prep Conductor]</td>
                            <td>適切なパーミッションを持つユーザーがフローをスケジュール設定および監視できるかどうかを制御します。Tableau Prep Conductor は <span class="mc-variable Variables.DM_sku variable">データ管理</span> の一部です。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/prep_conductor_online_intro.htm" target="_blank">「Tableau Prep Conductor」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Web 作成</td>
                            <td>サイトのブラウザー ベースの作成を有効にするかどうかを制御します。ワークブックの Web 作成が無効になっている場合、ユーザーはパブリッシュされたワークブックをサーバー Web 環境から作成または編集することはできませんが、代わりに、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> を使用してワークブックをもう一度パブリッシュする必要があります。フローの Web 作成が無効になっている場合、ユーザーはパブリッシュされたフローをサーバー Web 環境から作成または編集することはできませんが、代わりに、<span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> を使用してフローをもう一度パブリッシュする必要があります。<p>詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/web_author_enable.htm" target="_blank">「サイトの Web 作成アクセスと機能の設定」</a>を参照してください。</p></td>
                        </tr>
                        <tr>
                            <td><a name="ManageUsers"></a>[ユーザーの管理] (Tableau Server 管理者のみ)</td>
                            <td>サーバー管理者のみがユーザーの追加と削除、およびサイト ロールの変更を実行できるようにするか、サイト管理者にも権限を付与するかを指定します。<p>サイト管理者にユーザーの管理権限を与える場合、サイト管理者がサイトに追加できるユーザー数を、次のいずれかを選択して指定します。</p><ul><li>[サーバーの上限] では、利用可能なサーバー接続ライセンス数を追加します。コアベースのライセンスを使用するサーバーについては、制限はありません。</li><li>[サイトの上限] では、サイト管理者が、指定された上限までユーザーを追加できます。</li><li>[サイト ロールの上限] では、サイト管理者が、サイトに指定されたライセンス上限まで各サイト ロールのユーザーを追加できます。</li></ul><p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/view_licenses.htm" target="_blank">「サーバー ライセンスの表示」</a>を参照してください。</p></td>
                        </tr>
                        <tr>
                            <td>[ゲスト アクセス] (Tableau Server 管理者のみ)</td>
                            <td>Tableau Server アカウントを持たないユーザーが、ゲスト アクセス パーミッションが設定されているビューを表示できます。<p class="note"><b>注:</b> Tableau Server を使用している場合、管理者が [ゲスト アクセス] を無効にすることができます。</p></td>
                        </tr>
                        <tr>
                            <td>[Tableau Catalog]</td>
                            <td>Tableau Server または Tableau Cloud サイトが <span class="mc-variable Variables.DM_sku variable">データ管理</span> でライセンス設定されている場合は、Catalog 機能をオフにします。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/dm_catalog_enable.htm#disable-catalog" target="_blank">「Catalog の無効化」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[スケジュールされた更新後のワークブック パフォーマンス] (Tableau Server 管理者のみ)</td>
                            <td>最近表示したワークブックをスケジュールされた更新で事前に計算し、それらのワークブックをより速く開きます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/perf_workbook_scheduled_refresh.htm" target="_blank">「スケジュールされた更新後のワークブック パフォーマンスの設定」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[ワークブック パフォーマンス メトリクス] (Tableau Server 管理者のみ)</td>
                            <td>サイト ユーザーがワークブックの実行方法 (読み込みの速度など) に関するメトリクスを収集できるようにします。記録を開始するには、ワークブックの URL にパラメーターを追加する必要があります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/perf_record_create_server.htm" target="_blank">「パフォーマンスの記録の作成」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>管理対象キーチェーンのクリーンアップ (Tableau Server 管理者のみ)</td>
                            <td>サイト管理者は、サイトで OAuth 接続用に保存された認証資格情報キーチェーンを管理できます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/protected_auth.htm#removing-unused-keychain-records" target="_blank">「OAuth 接続」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[抽出更新タスクを自動的に一時停止する]</td>
                            <td>Tableau ではリソースを節約するために、非アクティブなワークブックの抽出更新タスクを自動的に中断することができます。この機能は、毎週またはより頻繁に実行される更新スケジュールのみに適用されます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/extract_auto_suspend.htm" target="_blank">「非アクティブなワークブックの抽出更新を自動的に中断する」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>リンクされたタスク</p>
                                <p>(Tableau Server およびサイト管理者のみ)</p>
                            </td>
                            <td>
                                <p>サーバー管理者は、ユーザーがスケジュールを設定してフロー タスクを順に実行できるようにします。また、ユーザーが <span class="uicontrol">[今すぐ実行]</span> を使用して、スケジュールされたフロー タスクをトリガーして実行できるようにすることも可能です。</p>
                                <p>この設定は、サーバー レベルで適用して、Tableau Server 上のすべてのサイトを含めることができます。この設定は、サイト レベルで無効にして、特定のサイトのみを含めることができます。</p>
                                <p>リンクされたタスクをスケジュールした後にサーバー設定をオフにした場合、実行中のタスクはすべて完了しますが、スケジュール済みのリンクされたタスクは非表示になり、<span class="uicontrol">[スケジュールされたタスク]</span> タブに表示されなくなります。</p>
                                <p>詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks" target="_blank">リンクされたタスクのスケジュール</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a name="email_language"></a>メールの言語 (Tableau Cloud のみ)</td>
                            <td>新しいユーザーに送信されるサイト招待メールの既定の言語を設定します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/email_language.htm" class="xref">招待メールの言語の設定</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[メール設定] (Tableau Server 管理者のみ)</td>
                            <td>アラートとサブスクリプションの自動メールに表示される送信元アドレスとメッセージ フッターを指定します。</td>
                        </tr>
                        <tr>
                            <td>[サイトの招待通知] (Tableau Cloud のみ)</td>
                            <td>シングルサインオン認証を使用するサイトの場合、新しいユーザーがサイトに追加されたときに招待メールを送信します。</td>
                        </tr>
                        <tr>
                            <td>[サイトのロゴ] (Tableau Cloud のみ)</td>
                            <td>サイト名とともに表示される画像を指定します。</td>
                        </tr>
                        <tr>
                            <td>スタート ページ</td>
                            <td>ユーザーがサインインしたときに表示されるサイト ページを制御します。既定では、ホーム ページが表示されますが、代わりに、[すべてのプロジェクト]、[すべてのワークブック]、または他のページを開くことができます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/maintenance_startpg.htm" target="_blank">「すべてのユーザーの既定のスタート ページの設定」</a>を参照してください。<p class="note"><b>注:</b> Tableau Server を使用している場合、管理者がこのサイト設定を上書きすることができます。</p></td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - 展開 (Tableau Cloud のみ)</td>
                            <td>Tableau Pulse をすべてのユーザーに対して利用可能にするか、ユーザーのグループに対して利用可能にするか、どのユーザーに対しても利用可能にしないかを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#site-setting">Tableau Pulse 用にサイトをセットアップする</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><a name="pulse-digest"></a>Tableau Pulse - ダイジェスト - ユーザーがメールと Slack のダイジェストとアラートを受信できるようにする (Tableau Cloud のみ)</td>
                            <td>ユーザーが別のチャネルを介して Tableau Pulse のダイジェストとアラートを受信できるかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time">Tableau Pulse 用にサイトをセットアップする</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - ダイジェスト - ダイジェストの開始時刻 (Tableau Cloud のみ)</td>
                            <td>Tableau Pulse がダイジェストの生成を開始する時刻を決定します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time">Tableau Pulse 用にサイトをセットアップする</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau Pulse - ダイジェスト - 週単位および月単位のスケジュール (Tableau Cloud のみ)</td>
                            <td>週単位および月単位のダイジェストを生成する曜日と日付を決定します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#digest-time">Tableau Pulse 用にサイトをセットアップする</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau の AI (Tableau Cloud)</td>
                            <td>
                                <p>このセクションには、Tableau 機能で生成 AI を有効にするかどうかを制御する複数の設定が含まれています。</p>
                                <p>一部の生成 AI 機能では、Tableau+ と、Einstein Generative AI がセットアップされた Salesforce 組織への接続が必要です。Tableau の AI 機能を有効にする方法については、「<a href="https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm" target="_blank">サイトで Tableau の AI を有効にする</a>」を参照してください。</p>
                                <p>Tableau の AI の詳細については、「<a href="https://help.tableau.com/current/tableau/ja-jp/about_tableau_gai.htm" target="_blank">Tableau の AI</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau の AI (Tableau Server)</td>
                            <td>
                                <p>このセクションには、Tableau 機能で生成 AI を有効にするかどうかを制御する複数の設定が含まれています。</p>
                                <p>バージョン 2025.3 以降で利用できるこの機能を使用すると、独自の大規模言語モデル (LLM) プロバイダーに接続して、Tableau Server で Tableau Agent を有効にし、Tableau Web 作成と Tableau Prep に活用することができます。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm" target="_blank">Tableau Server サイトで AI を有効にする</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>パーソナライズされたインサイト ランキング (Tableau Cloud のみ)</td>
                            <td>
                                <p>ユーザーが個々のインサイトに対する賛成または反対のフィードバックを提供できるかどうかを制御します。この設定がオンになっていて、ユーザーがフィードバックを提供すると、Tableau Pulse インサイト プラットフォームではそのフィードバックを基に、ユーザーに表示されるインサイトのタイプをさらにパーソナライズしてランク付けします。</p>
                                <p>この設定は、Tableau Pulse を展開するための設定とは別のものです。パーソナライズされたインサイト ランキングがオフになっている場合、ユーザーは個々のインサイトに対する賛成または反対のフィードバックを送信できなくなります。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm" target="_blank">Tableau Pulse 用にサイトをセットアップする</a>」の「パーソナライズされたインサイト ランキングをオフにする」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>[ユーザーの表示状態]</td>
                            <td>他のユーザーに表示されるユーザー名とグループ名を制御します。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/user_visibility.htm" target="_blank">「サイト ユーザーの表示状態の管理」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>「データに聞く」の可用性</td>
                            <td>データ ソースに対して「データに聞く」レンズを有効にするか無効にするかを制御します。「データに聞く」では、ユーザーは会話言語を使用してデータを照会し、自動的に Viz を表示できます。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/ask_data.htm" target="_blank">「「データに聞く」機能を使用した自動的なビューの構築」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[「データの説明を見る」の可用性]</td>
                            <td>適切なパーミッションを持つサイト ユーザーが「データの説明を見る」を実行できるかどうか、および作成者が「データの説明を見る」の設定にアクセスできるかどうかを制御します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/explain_data_control_access.htm" class="xref">「データの説明を見る」へのアクセスの制御</a>を参照してください。「データの説明を見る」の詳細については、<a href="https://help.tableau.com/current/online/ja-jp/explain_data.htm" class="xref">「データの説明を見る」を使用して、インサイトをより早く発見する</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[データベースおよびテーブルに関するメタデータへの自動アクセス]</td>
                            <td>派生パーミッションを使用して、外部アセットに対する特定の機能をユーザーに自動的に付与します。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/dm_perms_assets.htm#derived_checkbox" target="_blank">「派生パーミッションをオフにする」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[系列の機密データ]</td>
                            <td>関連するメタデータに対する適切なパーミッションをユーザーが持っていない場合に、系列の機密データを難読化するか、またはフィルターリングするかを指定します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/dm_perms_assets.htm#lineage_checkbox" target="_blank">「系列の機密データ」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[クロスデータベース結合]</td>
                            <td>複数のソースからのデータを結合するときに、結合プロセスが実行される場所を指定します。詳細については、Tableau ユーザーヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm#integration" target="_blank">「異なるデータベースのテーブルを組み合わせる」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[保存中の抽出の暗号化] (Tableau Server 管理者のみ)</td>
                            <td>Tableau Server に保存中の .hyper 抽出を暗号化できます。Server 管理者は、サイト上のすべての抽出の暗号化を実施したり、特定のパブリッシュ済みワークブックやデータ ソースに関連付けられたすべての抽出をユーザーが暗号化するのを許可したりできます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/security_ear.htm" target="_blank">「保存中の抽出の暗号化」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[Tableau サポート アクセス] (Tableau Cloud のみ)</td>
                            <td>Tableau サポート技術者がサイトにアクセスして、サポート ケースのトラブルシューティングを支援できるようにします。既定では、この機能は無効化されています。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/enable_support_access.htm" target="_blank">「サポート アクセスの有効化」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[共有]</td>
                            <td>ユーザーが他のユーザーとアイテムを直接共有できるようにします。アイテムが共有されると、受信者は通知を受け取り、アイテムは受信者の [自分と共有] ページに追加されます。この設定が有効でない場合、ユーザーは共有するリンクのみをコピーできます。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/shareworkbooks.htm" target="_blank">「Web コンテンツの共有」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[コメント]</td>
                            <td>ユーザーが各ビューの [コメント] サイド ペインにコメントを追加し、@mentions で他の Tableau ユーザーにメールで通知できるかどうかを制御します。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/comment.htm" target="_blank">「ビューのコメント」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[データドリブン アラート]</td>
                            <td>データが重要なしきい値に到達したときに、ユーザーが自動でメールを受信できるようにします。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm" target="_blank">データドリブン アラートの送信</a>に関するページを参照してください。</td>
                        </tr>
                        <tr>
                            <td>[サブスクリプション]</td>
                            <td>サイト ユーザーがビューをサブスクライブし、それらのビューに関するメールを定期的に受信できるようにします。Tableau Server では、これらのオプションは、最初に<a href="https://help.tableau.com/current/server/ja-jp/subscribe.htm" target="_blank">サブスクリプション設定を構成している</a>場合にのみ表示されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <p><a name="data-quality-warnings-in-subscriptions"></a>ビューとワークブックのサブスクリプションにおける視認性の高いデータ ラベル</p>
                            </td>
                            <td>
                                <p>サブスクリプションに関連するアップストリームの視認性の高いデータ品質の警告と機密度ラベルをメールに含めるかどうかを制御します。Tableau Server では、これらのオプションは、最初に<a href="https://help.tableau.com/current/server/ja-jp/subscribe.htm" target="_blank">サブスクリプションを有効にして構成している</a>場合にのみ表示されます。データ品質に関する警告の詳細については、<a href="https://help.tableau.com/current/online/ja-jp/dm_dqw.htm" class="xref">データ品質に関する警告の設定</a>を参照してください。機密度ラベルの詳細については、<a href="https://help.tableau.com/current/online/ja-jp/dm_labels_sensitivity.htm" class="xref">機密度ラベル</a>を参照してください。</p>
                                <p>以前のタイトルは <span class="uicontrol">[サブスクリプションのデータ品質に関する警告]</span> でした。</p>
                                <p class="note"><strong>注:</strong> データ品質の警告と機密度ラベルは、<span class="mc-variable Variables.DM_sku variable">データ管理</span> の一部である Tableau Catalog の機能です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>[タグ付け]</td>
                            <td>ユーザーがアイテムに追加できるタグの数を指定します。既定の制限は 50 タグで、最大は 200 タグです。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/tags.htm" target="_blank">「タグの使用」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[ビューの推奨事項]</td>
                            <td>推奨事項をサイトに表示するかどうか、および推奨アイテムを見たユーザーの名前を推奨ツールヒントに表示するかどうかを制御します。<p class="note"><strong>注:</strong> Tableau Server を使用している場合、管理者が推奨を無効にすることができます。</p></td>
                        </tr>
                        <tr>
                            <td>[アクセス権の要求]</td>
                            <td>ユーザーはコンテンツまたはプロジェクトの所有者にアクセス権の要求を送信できます。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/Request_access.htm" target="_blank">「サイト ユーザーにコンテンツへのアクセスを要求できるようにする」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[メトリクス コンテンツ タイプ]</td>
                            <td>サイトでメトリクスを使用できるかどうかを制御します。メトリクスをオンにすると、ユーザーはビューからメトリクスを作成でき、メトリクスはコンテンツ タイプとして表示されます。オフにすると、メトリクスはサイトに表示されなくなり、同期は続行されません。メトリクスをもう一度オンにすると、これらのメトリクスが再表示され、更新が再開されます。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/metrics_admin.htm" target="_blank">Tableau Cloud ヘルプ</a>または <a href="https://help.tableau.com/current/server/ja-jp/metrics_admin.htm" target="_blank">Tableau Server ヘルプ</a>の「メトリクスのセットアップ」を参照してください。<div class="note--warning"><p><strong>従来のメトリクス機能の廃止</strong></p><p>Tableau の従来のメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。2023 年 10 月に、Tableau は Tableau Cloud および Tableau Server バージョン 2023.3 に従来のメトリクスを埋め込む機能を廃止しました。Tableau Pulse では、メトリクスを追跡し、データについて質問するためのエクスペリエンスが向上しました。新しいエクスペリエンスの詳細については、<a href="https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm">「Tableau Pulse を使用したメトリクスの作成」</a>を参照し、廃止される機能のについては、<a href="https://help.tableau.com/current/online/ja-jp/metrics_create.htm">「メトリクスの作成とトラブルシューティング (廃止)」</a>を参照してください。</p></div></td>
                        </tr>
                        <tr>
                            <td>Web ページ オブジェクトと Web イメージ</td>
                            <td>これらの Web ページ オブジェクトとイメージ オブジェクトでターゲット URL を表示できるかどうかを制御します。詳細については、Tableau ユーザー ヘルプの<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_create.htm#Be_security-savvy" target="_blank">Web ページ オブジェクトのセキュリティ</a>に関するページを参照してください。</td>
                        </tr>
                        <tr>
                            <td>[パーソナル スペース]</td>
                            <td>Creator および Explorer サイトのユーザーがコンテンツを作成してプライベート パーソナル スペースに保存できるようにします。パーソナル スペースがオンになっている場合、ユーザーのストレージ制限を設定できます。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/personal_space.htm" class="xref">パーソナル スペースでプライベート コンテンツを作成および編集</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>カスタム ドメイン</td>
                            <td>
                                <p>カスタム ドメインを使用してトラフィックをサイトにリダイレクトすることが可能になります。<code>analytics.example.com</code> などのサブドメインを設定して、コンテンツの埋め込みとアクセスを容易にすることができます。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/custom_domain.htm" class="xref">Tableau Cloud でカスタム ドメインを使用する</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>コレクション</td>
                            <td>サイトでコレクションを使用できるかどうかを制御します。コレクションをオンにすると、ユーザーはコンテンツを整理するためのコレクションを作成したり、他のユーザーが利用できるコレクションを閲覧したりすることができます。詳細については、「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/collections.htm">コレクション内のアイテムを整理する</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[サイトにおける抽出のタイム ゾーン]</td>
                            <td>サイトにおける抽出ベースのデータ ソースの既定タイム ゾーンは、協定世界時 (UTC) です。サイト管理者は、別のタイム ゾーンを設定できます。詳細については、Tableau Server ヘルプの 「<a href="https://help.tableau.com/current/server/ja-jp/tz_for_extracts.htm" target="_blank">サイトのタイム ゾーンを抽出用に設定する</a>」または Tableau Cloud ヘルプの「<a href="https://help.tableau.com/current/online/ja-jp/tz_for_extracts.htm#tz" target="_blank">サイトのタイム ゾーンを抽出用に設定する</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[抽出容量制限の通知]</td>
                            <td>抽出ジョブ容量の問題が原因で抽出更新ジョブがキャンセルされた場合、すべてのサイト管理者にメール アラートを送信します。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>フロー パラメーター</p>
                                <p>(Tableau Server およびサイト管理者のみ)</p>
                            </td>
                            <td>
                                <p>ユーザーは、パラメーターを含むフローをスケジュールして実行できます。<br></p>
                                <p>管理者は、フロー パラメーターで任意の値が受け入れられるようにすることもできます。このオプションを有効にすると、フロー ユーザーはパラメーターに任意の値を入力できるため、ユーザーがアクセスすべきではないデータがパブリッシュされる可能性があります。</p>
                                <p>バージョン 2023.2 以降、管理者はシステム パラメーターを有効にして、ユーザーがファイルおよびパブリッシュされたデータ ソース出力タイプのフロー出力名に日付または時刻パラメーターを適用できるようにすることができます。フローを実行すると、フロー出力名に開始時間が自動的に追加されます。</p>
                                <p>パラメーターは、ファイル名、パス、テーブル名のインプット ステップ、またはカスタム SQL クエリを使用する場合は、ファイル名、パス、テーブル名のアウトプット ステップ、およびフィルターまたは計算値の任意のステップ タイプに入力できます。</p>
                                <p>フロー パラメーターの設定は、サーバー レベルで適用して、Tableau Server 上のすべてのサイトを含めることができます。この設定は、サイト レベルで無効にして、特定のサイトのみを含めることができます。</p>
                                <p>パラメーターを使用する方法についての詳細は、Tableau Prep ヘルプの「<a href="https://help.tableau.com/current/prep/ja-jp/prep_parameters.htm" target="_blank">フローでパラメーターを作成して使用する</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>[今すぐ実行]</td>
                            <td>Web、Rest API、および Tabcmd で [今すぐ実行] オプションを使用して、ジョブを手動で実行できるユーザーを制御します。既定では、このオプションはユーザーが手動でジョブを実行できるように設定されています。管理者だけがジョブを手動で実行できるようにする場合は、このチェック ボックスをオフにします。<p class="note"><b>注:</b> Tableau Server を使用している場合、管理者がこのサイト設定を無効にすることができます。</p></td>
                        </tr>
                        <tr>
                            <td>[通知の管理]</td>
                            <td>抽出ジョブ、フローの実行、または他のユーザーによるコンテンツやコメント内のメンションの共有などのイベント通知を、サイト ユーザーが受信する方法を制御します。通知は、通知センターを介して Tableau サイトに表示したり、メールで送信したり、Slack ワークスペースに送信したりできます。通知が有効になっている場合、ユーザーは [アカウント設定] ページで通知設定を構成できます。<p class="note"><b>注:</b> Tableau Server を使用している場合、サーバー管理者がこのサイトの設定を無効にすることができます。</p></td>
                        </tr>
                        <tr>
                            <td>メール通知のカスタマイズ (Tableau Cloud のみ)</td>
                            <td>
                                <p>データに基づくアラートおよびワークブックとビューのサブスクリプションの通知メールを、Tableau メール サーバーと独自の SMTP サーバーのどちらを使用して送信するかを制御します。カスタム メール サーバーへの接続には、標準の基本認証または最新の OAuth 2.0 for Microsoft 365 を使用できます。独自の SMTP サーバーを使用する場合、メール送信者の名前、メール アドレス、通知メール内のリンクのドメインをカスタマイズすることができます。2024 年 2 月の Tableau Cloud で追加されました。詳細については、Tableau Cloud ヘルプの<a href="https://help.tableau.com/current/online/ja-jp/custom_smtp.htm">「メール通知にカスタム SMTP サーバーを使用する」</a>を参照してください。</p>
                                <p>SMTP 設定とは別に、データに基づくアラートとサブスクリプションの通知メールをユーザーに送信する際に、リンクを含めるかどうかを制御します。これらのリンクは、ユーザーを Tableau サイトに誘導して、コンテンツを表示したり、アラートやサブスクリプションを管理したりできるようにします。この設定がオンになっているかどうかに関係なく、通知メールにはサブスクリプションを解除するためのリンクが必ず含まれています。2023 年 6 月の Tableau Cloud で追加されました。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>フロー サブスクリプション</td>
                            <td>フローの所有者がフローの出力データを含むメールを、自分自身や他のユーザー宛てにスケジュールに基づいて送信できるかどうかを制御します。フロー サブスクリプションを許可する場合、フロー出力データをサブスクリプション メールに含めるかどうか、およびフロー出力ファイルをメールに添付するかどうかを制御することができます。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/prep_conductor_subscribe_to_flow.htm" class="xref">フロー実行の成功をユーザーに通知する</a>」を参照してください</td>
                        </tr>
                        <tr>
                            <td>[OAuth クライアント レジストリ]</td>
                            <td>
                                コネクタのサブセットの場合、カスタム Oauth クライアントを登録すると、事前に構成された OAuth クライアント設定を上書きできます。カスタム OAuth クライアントを登録することにより、新規および既存の接続で、既定の OAuth クライアントの代わりにカスタム OAuth クライアントを使用できるようになります。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/protected_auth.htm#custom_oauth_server" target="_blank">「カスタム OAuth の構成」</a>を参照してください。
                            </td>
                        </tr>
                        <tr>
                            <td><a name="pat"></a>パーソナル アクセス トークン (Tableau Cloud のみ)</td>
                            <td>パーソナル アクセス トークン (PAT) の作成をすべてのユーザーに対して有効にするか、ユーザーのグループに対して有効にするか、またはどのユーザーに対しても有効にしないかを制御します。PAT の有効期限をカスタマイズすることもできます。これらの設定への変更は、新しい PAT にのみ適用されます。既存の PAT は引き続き有効であり、変更されません。PAT の詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/security_personal_access_tokens.htm" target="_blank">パーソナル アクセス トークン</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>ビューの高速化</td>
                            <td>Creator および Explorer のサイト ユーザーが、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ワークブックのビューをアクセラレートして読み込み時間を短縮できるかどうかを制御します。ビューの高速化を許可する場合、高速化するビューの最大数を設定し、高速化タスクが繰り返し失敗するビューの高速化を自動的に停止するように選択できます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/data_acceleration.htm">「ビューの高速化」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td><a name="assertions"></a>グループ メンバーシップのアサーション</td>
                            <td>
                                <p><span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> に接続するユーザーを認証するときにグループ メンバーシップを動的にアサートすることによって、SSO IdP または Tableau の接続済みアプリを通じてローカル グループ メンバーシップを制御および管理できるようにします。SAML アサーション、OIDC アサーション、または JSON Web トークン (JWT) で追加の設定が必要です。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm#assertions" class="xref">アサーションを使用した動的グループ メンバーシップ</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a name="group_sets"></a>グループ セット</td>
                            <td><span class="uicontrol">[グループ セット]</span> ページと、グループ セットを作成する機能を有効にします。グループ セットは、特定のユーザー (サイト管理者、プロジェクト所有者、コンテンツ所有者) が使用できます。ここで適用されるパーミッション ルールでは、グループ セットを基にしてパーミッションが設定されたコンテンツにユーザーがアクセスするには、そのユーザーがグループ セット内のすべてのグループのメンバーである必要があります。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/group_sets.htm" class="xref">グループ セットの操作</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td><a name="block_non_extracts"></a>抽出以外をブロック</td>
                            <td>
                                <p>有効にすると、抽出ではない埋め込みデータ ソース <em>ファイル</em>はアップロードできません。これらには、抽出の暗号化の対象とならない <code>.csv</code>、<code>.xls</code>、<code>.txt</code> などのファイルが含まれますが、これらに限定されません。<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>ごみ箱</td>
                            <td>サイトのごみ箱をオンにして、Explorer (公開可能) または Creator ライセンスを持つ管理者と作成者が、選択した期間、以前に削除したプロジェクト、ワークブック、およびデータ ソースを復元できるようにするかどうかを制御します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/recycle_bin.htm">「ごみ箱」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Tableau の探索 (Tableau Cloud のみ)</td>
                            <td>外部の <a href="https://www.tableau.com/ja-jp/partners" target="_blank">Tableau パートナー</a>が、自社のユーザーを Tableau Cloud の Web 作成環境に直接誘導できるようにします。この機能を有効にすると、新しいワークブックがユーザーのデータ プラットフォームからデータ ソースに接続され、ユーザーはデータ分析をより迅速に開始できるようになります。詳細については、ヘルプの<a href="https://help.tableau.com/current/api/explore-tableau/ja-jp/index.html" target="_blank">「Tableau API で探索する」</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## \[認証\] タブ (Tableau Cloud)

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>設定</b></td><td><b>説明</b></td></tr><tr><td>[認証タイプ]</td><td>ユーザーがサイトにサインインする方法、および初回のサインイン後にユーザーがサイトにアクセスする方法を指定します。認証では、ユーザーの ID を検証します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/security_auth.htm" target="_blank">「認証」</a>を参照してください。</td></tr><tr><td>[埋め込みビュー用の既定の認証タイプ]</td><td>ユーザーが埋め込みビューにサインインする方法を指定します。既定では、Tableau 認証が選択されています。</td></tr><tr><td><a name="user-attributes"></a>認証ワークフローでのユーザー アクセスの制御</td><td>コンテンツで使用されるユーザー属性関数が、接続済みアプリ、OIDC クレーム、または SAML XML 応答を介して JSON Web トークン (JWT) から渡されるユーザー属性を受け入れるようにします。ユーザー属性は Tableau に渡され、ランタイムにユーザーに表示できるデータをカスタマイズおよび制御できるようにします。詳細については、「<a href="https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_user_attributes.html" target="_blank">埋め込み API v3</a>」のヘルプ、「<a href="https://help.tableau.com/current/online/ja-jp/openid_auth_server_config.htm#user_attributes" target="_blank">OIDC</a>」、または「<a href="https://help.tableau.com/current/online/ja-jp/saml_config_site.htm#user_attributes" target="_blank">SAML</a>」のトピックを参照してください。</td></tr><tr><td>クロスドメイン アイデンティティ管理 (SCIM)</td><td>サードパーティ アイデンティティ プロバイダー (IdP) を通じてサイト上のユーザーを管理できるようにします。有効にすると、IdP の SCIM 構成で使用する値がベース URL とシークレット ボックスに設定されます。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/scim_config_online.htm" target="_blank">「外部 ID プロバイダーを介したユーザー プロビジョニングおよびグループ同期の自動化」</a>を参照してください。</td></tr><tr><td>[接続されたクライアント]</td><td>ユーザーが初めてサインイン認証資格情報を提供した後、Tableau Mobile や Tableau Bridge などの Tableau クライアントがサーバーに対して認証されたままになることを許可します。オフにすると、ユーザーは Tableau Cloud にアクセスするたびに明示的にサインインする必要があります。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/to_connected_clients.htm" target="_blank">「接続されたクライアントからサイトへのアクセス」</a>を参照してください。</td></tr></tbody></table>

## \[Bridge\] タブ (Tableau Cloud)

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>設定</b>
                            </td>
                            <td><b>説明</b>
                            </td>
                        </tr>
                        <tr>
                            <td>[クライアントが通知を実行していない]</td>
                            <td>クライアントがサイトから切断されているように見える場合、データ ソース所有者にメール アラートを送信します。</td>
                        </tr>
                        <tr>
                            <td>プール</td>
                            <td>ライブ クエリを分散し、Bridge プール内のすべてのクライアントでジョブを更新します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm" target="_blank">Bridge クライアントのプールの構成と管理</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>プライベート ネットワークの許可リスト</td>
                            <td>
                                <p>Tableau Cloud に代わって、プライベート ネットワーク データへの専用 Bridge プール アクセスを可能にするドメインを追加および管理します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## \[拡張機能\] タブ

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>設定</b>
                            </td>
                            <td><b>説明</b>
                            </td>
                        </tr>
                        <tr>
                            <td>ダッシュボードと Viz の拡張機能</td>
                            <td>ダッシュボードと Viz の拡張機能を管理および制御します。ダッシュボードの拡張機能は、カスタム ダッシュボード ゾーンで実行される Web アプリケーションであり、ダッシュボードの残りの部分を操作できます。Viz の拡張機能は、新しい Viz タイプをサポートする Web アプリケーションです。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/dashboard_extensions_server.htm" target="_blank">Tableau Cloud ヘルプ</a>または <a href="https://help.tableau.com/current/server/ja-jp/dashboard_extensions_server.htm" target="_blank">Tableau Server ヘルプ</a>の「ダッシュボードと Viz の拡張機能の管理」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[分析拡張機能]</td>
                            <td>R と Python との統合用として分析拡張機能に式を渡すために使用できる関数セットを有効にします。詳細については、<a href="https://help.tableau.com/v0.0/online/en-us/config_r_tabpy_tol.htm" target="_blank">Tableau Cloud ヘルプ</a>または <a href="https://help.tableau.com/current/server/ja-jp/config_r_tabpy.htm" target="_blank">Tableau Server ヘルプ</a>の「分析拡張機能を使用した接続の構成」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>[Tableau Prep 拡張機能]</td>
                            <td>
                                <p>Web でフローを作成する場合、ユーザーは Einstein Discovery を活用したモデルをフローに適用して、データの予測を一括でスコアリングできます。</p>
                                <p>詳細については、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">「Einstein Discovery 統合の設定</a>」を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## \[統合\] タブ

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
                            <td>[Slack 接続]</td>
                            <td>
                                <p>Slack ワークスペースと Tableau サイト間の接続を表示します。接続すると、Tableau サイト ユーザーは、接続された Slack ワークスペースで Tableau 通知を確認できます。</p>
                                <p>Tableau Cloud では、Slack ワークスペース管理者に Tableau for Slack アプリのインストールを要求し、インストール後に接続を完了することができます。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/slack_admin.htm" class="xref">Tableau と Slack ワークスペースの統合</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>[分析拡張機能]</td>
                            <td>R と Python との統合用として分析拡張機能に式を渡すために使用できる関数セットを有効にします。詳細については、<a href="https://help.tableau.com/v0.0/online/en-us/config_r_tabpy_tol.htm" target="_blank">Tableau Cloud ヘルプ</a>または <a href="https://help.tableau.com/current/server/ja-jp/config_r_tabpy.htm" target="_blank">Tableau Server ヘルプ</a>の「分析拡張機能を使用した接続の構成」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Salesforce へのパブリッシュ</p>
                                <p>(<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> および <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> のベータ版)</p>
                            </td>
                            <td>サイト ユーザーは Salesforce アプリにビューをパブリッシュすることができます。<p>ビューを Salesforce にパブリッシュすると、選択したアプリにアクセスできるユーザーは誰でも、そのコンテンツの存在を確認することができます。ただし、ビューを表示できるのは、既存の Tableau パーミッションを使用してサインインしているユーザーのみです。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/publish_to_salesforce.htm">ビューを Salesforce にパブリッシュする (ベータ版)</a>」を参照してください。</p></td>
                        </tr>
                    </tbody>
                </table>

## \[接続済みアプリ\] タブ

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
                            <td>接続済みアプリ</td>
                            <td>
                                <p>
                                    <br>
                                    Tableau 接続済みアプリの作成と管理、Tableau Cloud サイトとカスタム アプリケーション間の明示的な直接信頼関係または OAuth 2.0 信頼関係の作成と管理を行い、JSON ウェブ トークン (JWT) を使用してユーザーに代わって Tableau REST API へのアクセスをプログラムによって承認します。詳細については、Tableau Cloud ヘルプの「<a href="https://help.tableau.com/current/online/ja-jp/connected_apps.htm" target="_blank">Tableau 接続済みアプリをアプリケーションの統合に使用する</a>」を参照してください。
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## \[Mobile\] タブ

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
                            <td>アプリ ロック</td>
                            <td>ユーザーがこのサイトを Tableau Mobile で開くには、生体認証方式またはデバイスのパスコードが必要です。詳細については、「Tableau Mobile 展開ガイド」の<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm#enable-app-lock-for-added-security" target="_blank">「アプリ ロックを有効にしてセキュリティを強化する」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>オフライン プレビュー</td>
                            <td>ユーザーが Tableau Mobile のサイトにアクセスしたときに、オフライン プレビューを生成して表示するかどうかを制御します。詳細については、「Tableau Mobile 展開ガイド」の<a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_snapshots.htm" target="_blank">「デバイスでの Tableau Mobile データの管理」</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td><strong>モバイル セキュリティ ポリシー</strong>
                            </td>
                            <td>一部のセキュリティ ポリシーは自動的に有効になり、無効にすることはできません。モバイル セキュリティ ポリシーは、Tableau Mobile の MAM バージョンでは利用できません。</td>
                        </tr>
                        <tr>
                            <td>ジェイルブレイクの検出</td>
                            <td>「ジェイルブレイク」または「ルート化」されたデバイスを使用している Tableau Mobile アプリ ユーザーが Tableau のコンテンツにアクセスできるかどうかに加えて、ジェイルブレイクまたはルート化されたデバイスが検出されたときに発生する応答のレベルを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>マルウェア検出 (Android のみ)</td>
                            <td>モバイル デバイスでマルウェア検出を有効にするかどうかに加えて、マルウェアが検出されたときに発生する応答のレベルを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<blockquote><p>[!IMPORTANT]</p><p>2025 年 9 月に、Tableau Mobile はマルウェア検出設定のサポートを終了します。マルウェア検出設定は、2025 年 9 月の Tableau Cloud 設定ページと、Tableau Server バージョン 2025.2.3 の Tableau Server 設定ページから削除されました。Tableau Server の以前のバージョンでマルウェア検出を設定しても、Tableau Mobile アプリに影響しません。</p></blockquote></td>
                        </tr>
                        <tr>
                            <td>ポリシーの更新を行わないオフラインの最大日数</td>
                            <td>モバイル デバイスがオフラインの状態でアプリを使用できる最大日数を設定するかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                        </tr>
                        <tr>
                            <td>デバッグの防止</td>
                            <td>モバイル デバイスでデバッガーを防止するかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                        </tr>
                        <tr>
                            <td>画面共有とスクリーンショット (Android のみ)</td>
                            <td>Tableau Mobile ユーザーがアプリ内でスクリーンショットを撮ったり、画面共有を使用したりできるかどうかを制御します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/mobile_security_settings-admin.htm" class="xref">Tableau Mobile アプリのセキュリティ設定</a>」を参照してください。<br></td>
                        </tr>
                    </tbody>
                </table>