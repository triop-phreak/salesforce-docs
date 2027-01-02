---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 980ba431fe6640d6b78309c96e533fab8844c801fcb3eee99457ddad18edd091
title: 移行に関する制限事項
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-migration_limitations.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-migration_limitations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6ea93a3f968959bc0aacb6cac8c3805919714855ce662fdb142e7e8cc782670
description: Review Content Migration Tool limitations for version compatibility and unsupported content.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 移行に関する制限事項

Tableau Content Migration Tool を使用した移行には特定の制限事項があります。移行計画を作成する前に、以下のセクションを確認して、バージョンの互換性と移行されないコンテンツについて学習してください。

## Tableau コンテンツとの互換性

Content Migration Toolでは、過去 8 つのバージョンの Tableau で保存されたワークブックとパブリッシュされたデータ ソースを移行できます。CMT では、バージョン 2018.1.x より前に保存されたワークブックとパブリッシュされたデータ ソースは、サポートされていません。詳細については、[Tableau Content Migration Tool の使用開始](https://help.tableau.com/current/server-linux/ja-jp/cmt-getting-started.htm)を参照してください。

Tableau の以前のバージョンでは認識されない機能や形式がコンテンツに含まれている場合、コンテンツを以前のバージョンへ移行しようとすると失敗する可能性があります。非互換性が見つかった場合は Content Migration Tool によって通知され、移行は失敗します。

## 構成

次の構成は、Content Migration Tool を使用したときに移行先サイトに移行されません。

- [ユーザー](https://help.tableau.com/current/server/ja-jp/users_add.htm)
- [グループ](https://help.tableau.com/current/server/ja-jp/users_add_group.htm)
- [サイト設定 (カスタム ロゴ、ビューの推奨事項など)](https://help.tableau.com/current/server/ja-jp/sites_add.htm)

## データ接続

既存のデータ ソースは移行できますが、移行中に変更および修正できるのは、以下の表に示す接続のタイプを使用するデータ ソースのみです。詳細については、「[移行計画: ワークブック](https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_workbooks.htm)」と「[移行計画: パブリッシュ済みデータ ソース](https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_datasources.htm)」に記載されている「データ ソースの変換」を参照してください。

<table style="width: 100%;">
                        <colgroup><col>
                        <col>
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td>
                                    <p>Actian Matrix</p>
                                    <p>Actian Vectorwise</p>
                                    <p>Amazon Athena</p>
                                    <p>Amazon Aurora</p>
                                    <p>Amazon EMR</p>
                                    <p>Amazon Redshift</p>
                                    <p>Apache Drill</p>
                                    <p>Aster Database</p>
                                    <p>Box</p>
                                    <p>Cloudera Hadoop</p>
                                    <p>タブ区切りテキスト ファイル</p>
                                    <p>EXASOL</p>
                                    <p>Firebird</p>
                                    <p>Google アナリティクス</p>
                                    <p>Google BigQuery</p>
                                    <p>Google Cloud SQL</p>
                                </td>
                                <td>
                                    <p>Google ドライブ</p>
                                    <p>HortonWorks Hadoop Hive</p>
                                    <p>HP Vertica</p>
                                    <p>IBM DB2</p>
                                    <p>IBM&nbsp;Netezza</p>
                                    <p>Map R Hadoop Hive</p>
                                    <p>Microsoft Access</p>
                                    <p>Microsoft Analysis Services</p>
                                    <p>Microsoft Excel</p>
                                    <p>Microsoft Excel Direct</p>
                                    <p>Microsoft OneDrive</p>
                                    <p>Microsoft SQL Server</p>
                                    <p>MySQL</p>
                                    <p>OData</p>
                                    <p>Oracle</p>
                                    <p>Oracle Essbase</p>
                                </td>
                                <td>
                                    <p>Pivotal Greenplum Database</p>
                                    <p>PostgreSQL</p>
                                    <p>Progress OpenEdge</p>
                                    <p>Salesforce</p>
                                    <p>SAP HANA</p>
                                    <p>SAP Sybase ASE</p>
                                    <p>SAP Sybase IQ</p>
                                    <p>Snowflake</p>
                                    <p>Spark SQL</p>
                                    <p>統計ファイル</p>
                                    <p>Tableau 抽出</p>
                                    <p>Tableau Server データ ソース</p>
                                    <p>Teradata</p>
                                    <p>テキスト ファイル</p>
                                    <p>Web データ コネクタ</p>
                                    <p>その他のデータベース (ODBC)</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## サポートされないコンテンツ

次のコンテンツは、Content Migration Tool を使用したときに移行先サイトに移行されないため、追加の構成が必要です。

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                        <colgroup><col>
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td><b>コンテンツ</b>
                                </td>
                                <td><b>必要なアクション</b>
                                </td>
                            </tr>
                            <tr>
                                <td>「データに聞く」レンズ</td>
                                <td>ユーザーは、移行先サイトで「データに聞く」レンズをもう一度作成する必要があります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/ask_data_lenses.htm" class="xref">特定の対象者に焦点を当てた「データに聞く」のレンズを作成する</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>コレクション</td>
                                <td>ユーザーは、移行先サイトでコレクションをもう一度作成する必要があります。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/collections.htm" target="_blank">コレクション</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>コメント</td>
                                <td>ユーザーは、宛先先サイトでビューにコメントをもう一度追加する必要があります。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/comment.htm" target="_blank">ビューのコメント</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>カスタム ビュー</td>
                                <td>ユーザーは、移行先サイトでカスタム ビューをもう一度作成する必要があります。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/customview.htm" target="_blank">カスタムビューの使用</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>データの鮮度に関するポリシー</td>
                                <td>パブリッシュ時に、サイトの既定値が設定されます。鮮度に関する特定のポリシーが必要な場合は、ユーザーがポリシーを手動で設定する必要があります。詳細については、<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ヘルプの「<a href="https://help.tableau.com/current/online/ja-jp/data_freshness_policy.htm" target="_blank">データの鮮度に関するポリシーの設定</a>」または <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ヘルプの「<a href="https://help.tableau.com/current/server/ja-jp/data_freshness_policy.htm" target="_blank">データの鮮度に関するポリシーの設定</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>データの役割</td>
                                <td>ユーザーは、移行先サイトでデータの役割をもう一度作成する必要があります。詳細については、<span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> ヘルプの「<a href="https://help.tableau.com/current/prep/ja-jp/prep_validate_data.htm" target="_blank">データの役割を使用したデータの検証</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>データ ソース認証</td>
                                <td>次のサイト ロールと機能がある場合は、移行先サイトでデータ ソースを認定できます。<ul><li><p>サイト管理者 Creator</p></li><li><p>データ ソースが含まれたプロジェクトでプロジェクト リーダー機能を持つ Creator または Explorer (パブリッシュ可能)</p></li></ul><p>詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/datasource_certified.htm" class="xref">ユーザーが信頼できるデータを見つけられるように認証を使用する</a>」を参照してください。</p></td>
                            </tr>
                            <tr>
                                <td>データ主導アラート</td>
                                <td>ユーザーは、移行先サイトでダッシュボードとビューのデータ主導アラートをもう一度作成する必要があります。データ主導アラートが作成されると、ビューにアクセスできるすべてのユーザーが既存のアラートに自分自身を追加できます。<p>詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm" target="_blank"><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> または <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> からのデータ主導アラートの送信</a>」を参照してください。</p></td>
                            </tr>
                            <tr>
                                <td>ワークブックおよびデータ ソースの説明</td>
                                <td>コンテンツ アイテムを所有しているか、適切なパーミッションがあれば、移行先サイトでアイテムの説明を編集できます。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/qs_content_page.htm" target="_blank">説明の追加または編集</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>埋め込み認証資格情報</td>
                                <td>
                                    <p>セキュリティ上の理由から、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ではダウンロード プロセス中にデータ ソースから埋め込みの認証資格情報が削除されます。</p>
                                    <ul>
                                        <li>
                                            <p><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> から <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> への移行時に埋め込みの認証資格情報を含めるには、[Migrate Embedded Credentials for Workbooks (ワークブックの埋め込み認証資格情報を移行)] および [Migrate Embedded Credentials for Data Source (データ ソースの埋め込みの認証資格情報を移行)] パブリッシュ オプションを使用します。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/cmt-migration_embedded_credentials.htm" class="xref">認証資格情報が埋め込まれたワークブックとデータ ソースの移行</a>」を参照してください。</p>
                                        </li>
                                        <li>
                                            <p><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> サイトへのパブリッシュ時に埋め込みの認証資格情報を含めるには、Set Connection Info (接続情報の設定) データ ソース変換を使用します。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_datasources.htm" class="xref">移行計画: パブリッシュ済みデータ ソース</a>を参照してください。</p>
                                        </li>
                                    </ul>
                                    <p class="note"><b>注:</b> CMT は、OAuth 接続での埋め込みの認証資格情報の移行をサポートしていません。OAuth 認証資格情報を移行するには、Set Connection Info (接続情報の設定) データ ソース変換を使用します。</p>
                                </td>
                            </tr>
                            <tr>
                                <td>外部資産</td>
                                <td>外部資産のカスタマイズされた属性は、移行先サイトに移行されません。たとえば、タグ、証明書、データ品質に関する警告、説明、パーミッション、ユーザーの連絡先、テーブル、列をもう一度作成する必要があります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/dm_perms_assets.htm" class="xref">外部資産でのパーミッションの管理</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>抽出更新スケジュール</td>
                                <td>抽出更新スケジュールは、<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 移行先サイトに移行できません。<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> でデータを更新するには、抽出更新を手動で実行するか、新しい抽出更新スケジュールを作成します。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/schedule_add.htm" target="_blank">「<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> での更新のスケジュール」</a>を参照してください。</td>
                            </tr>
                            <tr>
                                <td>お気に入り</td>
                                <td>ユーザーは、移行先サイトでお気に入りのコンテンツをもう一度選択する必要があります。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/favorites.htm" target="_blank">お気に入りとしてマークする</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>フロー</td>
                                <td>フローをスケジュールに従って実行するには、ユーザーは Tableau Prep を使用してフローを移行先サイトにもう一度パブリッシュする必要があります。詳細については、Tableau Prep ヘルプの「<a href="https://help.tableau.com/current/prep/ja-jp/prep_conductor_publish_flow.htm" target="_blank"><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> または <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> へのフローのパブリッシュ</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>増分抽出の更新</td>
                                <td>移行先サイトで、増分抽出の更新が完全抽出の更新に変更されました。ユーザーは、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> で増分更新を再設定し、移行後に移行先サイトに抽出したデータをパブリッシュする必要があります詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm#configure-an-incremental-extract-refresh" target="_blank">抽出の更新</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>メトリクス</td>
                                <td>
                                    <p>メトリクスの履歴値はビューから削除されるため、ユーザーは移行先サイトでメトリクスをもう一度作成する必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/metrics_create.htm" class="xref">メトリクスの作成とトラブルシューティング (廃止)</a>を参照してください。従来のメトリクス機能は、2024 年 2 月の Tableau Cloud、Tableau Server バージョン 2024.2 で廃止されました。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/metrics_create.htm">「メトリクスの作成とトラブルシューティング (廃止)」</a>を参照してください。</p>
                                </td>
                            </tr>
                            <tr>
                                <td>リビジョン履歴</td>
                                <td>以前のバージョンのワークブックを移行先サイトに移行するには、ユーザーは保持したいバージョンをダウンロードして、ワークブックを移行先サイトにもう一度パブリッシュする必要があります。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/qs_revision_history.htm" target="_blank">コンテンツのリビジョンの操作</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>サブスクリプション</td>
                                <td>ユーザーは、移行先サイトでビューとワークブックをもう一度サブスクライブする必要があります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/subscribe_user.htm" class="xref">ビューまたはワークブックへのサブスクリプションの作成</a>」を参照してください。</td>
                            </tr>
                            <tr>
                                <td>ワークブックとビューのサムネイル</td>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> を使用して移行されたワークブックとビューは、移行計画にビューが異なる方法でレンダリングされる変換が含まれている場合でも、元のサムネイルを保持します (データ接続が変更される場合など)。<p>サムネイルを更新するには、展開先サイトでワークブックまたはビューを編集し、もう一度保存します。詳細については、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/web_author_build_view.htm" target="_blank">Web での Tableau ビューの編集</a>」を参照してください。</p></td>
                            </tr>
                            <tr>
                                <td>
                                    <p>仮想接続</p>
                                </td>
                                <td>ユーザーは、移行先サイトで仮想接続をもう一度作成する必要があります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_conn.htm" class="xref">仮想接続の作成</a>」を参照してください。</td>
                            </tr>
                        </tbody>
                    </table>