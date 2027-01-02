---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18dc5d4cf8b118512761993f820cb3b4b6394f7177a2ecf0eab286f9c0fd2334
title: アップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_upgrades.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_upgrades.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffd0f90ad72ec63f70a21f029b5b1118383e253aa5dcbf6ed2459b9d2fa55bbe
description: Blueprint guidance on planning and communicating Tableau upgrades and version compatibility.
---
[メイン コンテンツに進む](#main-content)

# アップグレード

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

部門の枠を超えたプロジェクトチームは組織の[分析戦略](https://help.tableau.com/current/blueprint/ja-jp/bp_discovery_process.htm)策定の一環として、[Tableau のアップグレード計画とプロセスチェックリスト](https://help.tableau.com/current/blueprint/ja-jp/bp_upgrade_planning_checklist.htm)を使い、アップグレードの指針を規定しました。アップグレードの頻度、バージョンの選択、およびバージョンの互換性について最初に決定し、アップグレードをいつ、どのように実行するかを定義します。早い段階でこうした部分に対応しておくと、管理者はユーザーの期待をうまく管理できるようになり、新機能を求める社内の声に応えなくてもよくなります。プロジェクトチームはまた、このトピックで取り上げられているソフトウェアアップグレードプロセスに備えて、周知や教育、サポートの計画も策定しておく必要があります。

## バージョンの互換性

Tableau Server、Tableau Cloud、Tableau Desktop、Tableau Prep Builder は定期的にアップデートされています。新しいリリースでは、プラットフォームのアーキテクチャの変更を伴う可能性がある新機能も登場することがあります。そのような変更があるため、アップグレードはまずテスト環境で総合的なテストを行って、アップグレード後の問題を低減する必要があります。毎回のアップグレードで、以下のリンク先のトピックを確認し、バージョンの互換性を評価してください。

- [Tableau Desktop と Tableau Server 間のバージョンの互換性](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm)
- [ワークブック バージョン互換性](https://help.tableau.com/current/pro/desktop/ja-jp/publish_version_compatibility.htm)
- [Tableau Prep とのバージョン互換性](https://help.tableau.com/current/prep/ja-jp/prep_conductor_compatibility.htm)
- [Tableau Cloud とのバージョン互換性](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm#tableau-online-compatibility)

## アップグレードの周知

Tableau Server 管理者は行われるアップグレードをユーザーに通知するために、Tableau Server の[サインインメッセージ](https://help.tableau.com/current/server/ja-jp/maintenance_set.htm#SignInCustom)や、[ウェルカムバナーのメッセージ](https://help.tableau.com/current/server/ja-jp/maintenance_set.htm#カスタマイズ)を使って、ダウンタイムのスケジュールを周知する必要があります。サインインメッセージは、\[サーバー設定\] > \[全般\] から設定できます (下図参照)。

![Tableau Server のサインイン ページをカスタマイズするためのフォーム。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_sign_in_message.png)

ウェルカムバナーは、\[サーバー設定\] > \[カスタマイズ\] から設定できます (下図参照)。

![折れ線グラフと「Tableau サイト - 分析と組織が出会う場所」というテキストが表示された灰色のバナー。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_welcome_banner.png)

Tableau Cloud は完全ホスティング型ソリューションなので、Tableau がメンテナンスします。Tableau Cloud のメンテナンス日時は、サインイン後のポップアップ メッセージで事前に以下のように通知されます。

![予定されているメンテナンス期間を示すダイアログ。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_tol_maintenance.png)

## ソフトウェアのアップグレードプロセス

Tableau Server の場合、システム管理者と Tableau Server 管理者がソフトウェアのアップグレードを行い、まずテスト環境からサーバー環境のアップグレードを始めます。テスト環境で検証が終わり次第、本番環境と、該当する場合はディザスタリカバリ環境でも、アップグレードのスケジュールを設定します。また、Resource Monitoring Tool が導入されている場合は、そのマスターサーバーとエージェントもアップグレードする必要があります。

2018.2 以降のバージョンでは、Windows 版 Tableau Server で [Tableau Services Manager (TSM)](https://help.tableau.com/current/server/ja-jp/tsm_overview.htm) を使用することができます。Windows 版 Tableau Server ではバージョン 2018.2 以降、Linux 版 Tableau Server では 2018.1 以降で利用可能です。TSM の導入にともない Tableau Server アップグレード プロセスが変わりました。TSM は Web ベースのサーバー構成と管理のユーティリティで、サーバー構成と tabadmin コマンド ラインのユーティリティに代わるものです。TSM は、Tableau Server のインストールおよび構成の管理に使用されます。

TSM 以前のバージョンの Tableau Server (2018.1 以前) から TSM で実行するバージョンにアップグレードする際は、特殊なアップグレード ステップを行う必要があります。この手順は、Tableau サービスマネージャー導入以前から、Tableau サービスマネージャー導入以降へのアップグレードでのみ必要です。TSM 以前のバージョンの Tableau Server on Windows は 2018.2 よりも古いバージョンです。TSM 以前のバージョンの例は 9.3、10.5、および 2018.1、です。Tableau Server のバージョンを決定する方法の詳細については、[「サーバーのバージョン表示」](https://help.tableau.com/current/server/ja-jp/version_server_view.htm)を参照してください。

デスクトップ管理者とモバイル管理者は、Tableau Server と Tableau Cloud のどちらの導入環境でも、Tableau Desktop、Tableau Prep Builder、Tableau Mobile のパッケージ化と更新に責任を負います。導入環境に応じて、tabcmd、Tableau Cloud で使う Tableau Bridge、Content Migration Tool などの他のアプリケーションも見直し、アップグレードしてください。

毎回のアップグレードで、以下の点を評価する必要があります。

- Tableau の使用状況の理解: アップグレードにより、既存のユースケースにどのような影響があり得るか、どのような新しいユースケースが実現可能になり得るか
- データの監視と測定による現導入環境の評価: トポロジ、コンテンツ、ユーザー数
- 将来像との比較: データソース、構成の変更、キャパシティと予定されているユーザーオンボーディングのスケジュールの比較
- 既存のソフトウェアバージョンのリストアップ: クライアントマシン、ドライバー、モバイルデバイス
- プログラムの依存関係の特定:埋め込み分析、API 関連、マルチインスタンス展開、クライアント ソフトウェアのバージョンと互換性
- 改善するべき点の把握など、成果を挙げたものと挙げなかったものを理解するために、事後評価の予定を立てる

Tableau Server をアップグレード ([Windows](https://help.tableau.com/current/server/ja-jp/sug_plan.htm)| [Linux](https://help.tableau.com/current/server-linux/ja-jp/sug_plan.htm)) する前に、以下に示したアップグレードプロセスのチェックリストを確認して記入する必要があります。これは [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_ja-JP.xlsx) に含まれているため、要件に合わせてカスタマイズできます。また、Tableau Cloud を利用している場合は、「アップグレードに関する調査」の最初の 2 項目に記入した後、「[クライアントアップグレードの実行](#client_upgrade)」の項目までスキップしてください。該当する専門分野で変更が必要な場合は、エンタープライズアーキテクト、データベース管理者、セキュリティ管理者、ネットワーク管理者からも意見を聞く必要があるかもしれません。

注: TSM 以前のバージョンから TSM バージョンへのアップグレードに関連する特定のタスクは、以下の表でアスタリスクが付けられています。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">アップグレードの調査</p>
                            </th>
                            <th>
                                <p class="Hyperlink">可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">不可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p><a href="https://www.tableau.com/ja-jp/support/releases/server" class="Hyperlink">Tableau Server</a> | <a href="https://www.tableau.com/ja-jp/support/releases/online" class="Hyperlink">Tableau Cloud</a> のリリース ノートを確認してください。</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/whatsnew_server.htm" class="Hyperlink">Tableau Server の新機能と変更点</a> | <a href="https://help.tableau.com/current/online/ja-jp/whatsnew_online.htm">Tableau Cloud の新機能</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><span class="Hyperlink">Tableau Server 2018.1 以前から TSM へのアップグレード</span><a href="https://help.tableau.com/current/server-linux/ja-jp/sug_upgrade_10_5.htm">Linux</a> | <a href="https://help.tableau.com/current/server/ja-jp/sug_pretsm_to_tsm.htm">Windows</a> | <a href="https://community.tableau.com/s/question/0D54T00000C5RkrSAF/tableau-server-upgrade-steps-from-pretsm-20181-or-older-to-tsm-20182-or-newer">Tableau コミュニティフォーラムの投稿</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/tabadmin-to-tsm.htm"><span class="Hyperlink">tabadmin と TSM の機能比較</span></a>*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ワークロードへの対応に十分なキャパシティの確認</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>既存ハードウェアへのインストール</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/upgrade_migrate.htm" class="Hyperlink">新しいハードウェアへの移行</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm" class="Hyperlink">互換性の問題の検出と解決</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Server アップグレードに向けた準備</p>
                            </th>
                            <th>
                                <p class="Hyperlink">可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">不可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>Tableau Server のアーキテクチャや構成の設計に関するドキュメントで、記載されている設定を見直し検証する</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>カスタマイズ</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>SMTP 構成</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>SSL の構成と証明書</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>SAML の構成、証明書、IdP メタデータファイル</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Kerberos 構成</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>OpenID 構成</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>追加ノードの構成</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>プロジェクト、ワークブック、ビュー、データソースの数の確認</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ユーザーとグループの数の確認</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>新しい Tableau Server バージョンの<a href="https://www.tableau.com/ja-jp/support/releases/server" class="Hyperlink">セットアップファイルのダウンロード</a></p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/db_backup.htm" class="Hyperlink">Tableau Server データのバックアップ</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>製品のメンテナンス ステータスのチェック</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Server アップグレードのテスト</p>
                            </th>
                            <th>
                                <p class="Hyperlink">可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">不可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#create-test-environment" class="Hyperlink">テスト環境の準備</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#upgrade-test-environment" class="Hyperlink">テスト環境のアップグレード</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#confirm-existing-functionality" class="Hyperlink">Tableau Server の機能の確認</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>サーバープロセス</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ユーザー アクセス</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ワークブックとデータ ソースのパブリッシュ</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>パブリッシュされたワークブックの表示</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>サブスクリプションと抽出更新</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>パーミッション</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>コマンドラインユーティリティと API</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#パフォーマンスおよびユーザー受け入れテスト" class="Hyperlink">パフォーマンスおよびユーザー受け入れテスト</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/perf_resources.htm" class="Hyperlink">パフォーマンス リソース</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#パフォーマンスおよびユーザー受け入れテスト" class="Hyperlink">ワークブックのパフォーマンスのテスト</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#test-new-features" class="Hyperlink">新機能のテスト</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_test.htm#communicate" class="Hyperlink">アップグレード予定期間の周知</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

注: TSM 以前のバージョンから TSM バージョンへのアップグレードに関連する特定のタスクは、以下の表でアスタリスクが付けられています。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink">Server アップグレードの実行</p>
                            </th>
                            <th>
                                <p class="Hyperlink">可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">不可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>アップグレード実施中の周知</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>サブスクリプションとスケジュール設定の無効化</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>アップグレード前の Tableau Server データのバックアップ。「<a href="https://help.tableau.com/current/server/ja-jp/db_backup.htm"><span class="Hyperlink">Tableau Server データのバックアップ</span></a>」を参照してください。</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>すでにインストールされている、Tableau サービスマネージャー導入以前のバージョンの Tableau Server をアンインストールし、tsbak ファイルを別の場所に保存する*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/sug_plan.htm"><span class="Hyperlink">Tableau Server のアップグレード</span></a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>最初のノードのインストール</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>クラスターへの別のノードのインストール</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>アップグレードスクリプトの実行とインストールの完了</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau サービスマネージャーへのログインと Tableau Server の起動</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>収集したファイルの復元*</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>アップグレードの検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Server プロセスのステータスの検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Server の設定の検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>サブスクリプションとスケジュールの有効化</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Server プロセスの変更 (必要な場合)</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ユーザーアクセスの再検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ワークブックとデータ ソースのパブリッシュの確認</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>パブリッシュされたワークブックの表示</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>パーミッションの再検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>コマンドラインユーティリティと API の検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Server へのログイン</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>プロジェクト、ワークブック、ビュー、データ ソースの数を確認します</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ユーザーとグループの数を確認します</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>データベース接続の検証</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>バックアップスクリプトの実行</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/rmt-admin-upgrade.htm">Resource Monitoring Tool のマスターサーバーとエージェントのアップグレード</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>アップグレード完了の周知</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p class="Hyperlink"><a name="client_upgrade">クライアントアップグレードの実行</a>
                                </p>
                            </th>
                            <th>
                                <p class="Hyperlink">可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">不可</p>
                            </th>
                            <th>
                                <p class="Hyperlink">N/A</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>クライアントソフトウェアのアップグレードの周知 (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Prep Builder、tabcmd、Content Migration Tool、Tableau Mobile、Tableau Bridge)</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_upgrade.htm"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> および Tableau Prep Builder のアップグレード</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/tabcmd.htm#tabcmd-install">tabcmd のアップグレード</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/cmt-upgrade.htm">Content Migration Tool のアップグレード</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_intro.htm">Tableau Mobile のアップグレード (自動更新、MDM へのパブリッシュ)</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://kb.tableau.com/articles/howto/how-to-upgrade-tableau-bridge?lang=ja-jp">Tableau Bridge のアップグレード (Tableau Cloud 用)</a>
                                </p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                    </tbody>
                </table>