---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6214d28043287b463011a535401c1949c430afc93a24eefc634d5e089bfa0de6
title: Tableau Server プロセス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/processes.md
canonical_url: https://help.tableau.com/current/server/ja-jp/processes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d41a250f7f2a75d7e40af6dc97c694cd6acb9286e1f5b1adccf98c4c1326ecad
description: Understand and configure Tableau Server processes and their placement on nodes.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server プロセス

このトピックでは、プロセス構成の設定オプションについて説明します。Tableau Server プロセスを構成するには、各ノードでどのプロセスのインスタンスをいくつ実行するべきかを指定する必要があります。これには、[tsm topology set-process](https://help.tableau.com/current/server/ja-jp/cli_topology_tsm.htm#TSMSetProcess) コマンドを使用します。詳細については、[ノードのプロセス数を変更する](https://help.tableau.com/current/server/ja-jp/config_nodes.htm#ChangeProcessCount)を参照してください。

Tableau Server on Linux については、[「プロセス リファレンス」](https://help.tableau.com/current/server-linux/ja-jp/processes.htm "新しいブラウザー タブでトピックを開く")を参照してください。

下記の表で明示的に示す場合を除き、プロセスに変更を適用すると、変更の適用時に Tableau Server が実行中の場合は、それを停止します。変更の適用後、Tableau Server はプロセス構成前の状態に戻るため、適用時にサーバーが実行されていた場合は、再起動されます。

**重要**:使用するプロセス トポロジは組織のニーズによって異なります。

## ライセンス プロセス

Tableau Server の一部としてインストールされた一部のプロセスは "ライセンス" プロセスです。ライセンス プロセスを実行するには、有効な Tableau Server ライセンスが必要です。Tableau Server の一部としてインストールされている他のプロセスは、有効なライセンスと結び付けられません。これにより、次のような影響があります。

- ライセンス プロセスはすべて、定期的に最初の Tableau Server コンピューター上で実行する Tableau Server ライセンス マネージャー サービスに定期的に接続する必要があります。有効なライセンスがあることを確認できない場合や、最初のノードが利用できない場合、プロセスは実行されず、Tableau Server は適切に機能しない、または安定して機能しない場合があります。
- コア ベースの Tableau Server ライセンスを持っている場合、ライセンス プロセスを使用するノード上のコアは、ライセンスを持つコアの合計数に対してカウントされます。
    
    **注:**データ管理 とコアベースのライセンスを持っている場合は、各ライセンスに含まれるライセンスを持つコアの合計数に対してライセンス プロセスがカウントされる方法を理解する必要があります。詳細については、[データ管理 のライセンス](https://help.tableau.com/current/server/ja-jp/dm_license.htm)を参照してください。

以下の表の "ライセンス" 列は、有効なライセンス プロセスと、コアベースのライセンスのコア数に影響を与えるプロセスを特定します。

<table class="simple-table">
                    <colgroup><col style="width: 14.5%;">
                    <col style="width: 15%;">
                    <col style="width: 25%;">
                    <col style="width: 35.5%;">
                    <col style="width: 10%;">
                    </colgroup><tbody>
                        <tr>
                            <td colspan="5"><strong>Tableau Server プロセス </strong> これらのプロセスは、Tableau Server の実行時にステータスが <code>running</code> になり、Tableau Server の停止時に <code>stopped </code>になります。</td>
                        </tr>
                        <tr>
                            <td><code>tsm status -v</code><strong>に表示される名前</strong>
                            </td>
                            <td><code>tsm topology set-process</code><strong>で使用される名前</strong>
                            </td>
                            <td><strong>目的</strong>
                            </td>
                            <td><strong>注</strong>
                            </td>
                            <td><strong>ライセンス</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>分析拡張機能のマイクロサービス</td>
                            <td><code>analyticsextensions</code>
                            </td>
                            <td>分析拡張機能のマイクロサービスでは、分析拡張に式を渡すための一連の関数がサポートされ、R、Python、および Einstein Discovery と統合できます。</td>
                            <td>アプリケーション サーバー (VizPortal) がインストールされているノードに自動的にインストールされます。</td>
                            <td>なし</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_application-server.htm">アプリケーション サーバー</a>
                            </td>
                            <td><code>vizportal</code>
                            </td>
                            <td>アプリケーション サーバー (VizPortal) は、Web アプリケーションおよび REST API 呼び出しを処理し、参照と検索をサポートします。</td>
                            <td>アプリケーション サーバーがインストールされている場合は、データ エンジンもインストールされます (ノードにデータ エンジンのインスタンスが含まれていない場合)。<p>アプリケーション サーバーの最初のインスタンスがノードにインストールされると、インタラクティブなコンテナー サービスもインストールされます。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td>データに聞く</td>
                            <td>手動で構成することはできません。</td>
                            <td>「データに聞く」サービスは、「データに聞く」機能により使用されます。</td>
                            <td>Data Server が実行中のすべてのノードで自動的に実行されます。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>認証<p>追加: 2022.1</p></td>
                            <td>手動で構成することはできません。</td>
                            <td>認証サービスは、アイデンティティの移行プロセスおよびアイデンティティ プールを処理します。<p>アイデンティティの移行プロセスの完了後、認証サービスはアイデンティティ プールの管理の一環として、以下を行います。</p><ul><li>適切なアイデンティティ サービス テーブルでユーザー アイデンティティ検索し、返されたユニバーサル一意識別子 (UUID) を使用して、従来の system_user テーブルに対してクエリを実行します。適切なシステム ユーザーが見つかったら、ユーザー セッションを付与し、認証ワークフローが完了します。</li><li>構成されたアイデンティティ ストアが外部 (AD または LDAP) の場合は、変更不能なユーザー アイデンティティと追加のユーザー属性をインポートします。</li></ul></td>
                            <td>このプロセスのステータスは、tsm CLI を介してのみ使用できます。<p>ユーザー アイデンティティ プールを設定するには、アイデンティティの移行が完了し、アイデンティティ サービスがオンになっている必要があります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/identity_migration.htm" class="xref">アイデンティティの移行について</a>」および「<a href="https://help.tableau.com/current/server/ja-jp/identity_pools.htm" class="xref">アイデンティティ プール (ID プール) を使用したユーザーのプロビジョニングと認証</a>」を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_backgrounder.htm">バックグラウンダー</a>
                            </td>
                            <td><code>backgrounder</code>
                            </td>
                            <td>バックグラウンダーでは、抽出の更新、サブスクリプション、「今すぐ実行」タスク、tabcmd から開始したタスクなどのサーバー タスクを実行します。</td>
                            <td>バックグラウンダーがインストールされている場合は、データ エンジンもインストールされます (ノードにデータ エンジンのインスタンスが含まれていない場合)。<p>バックグラウンダーは単一スレッドのプロセスです。ノードにバックグラウンダーのインスタンスをさらに追加し、ジョブを並行で実行するためにノードの容量を拡張することができます。</p><p>多くの場合、サーバーを停止して再起動しなくても、実行中のサーバーの既存のノードでバックグラウンダー インスタンスの数を増減できます。ただし、データ管理のライセンスが付与されている場合やバックグラウンダーの最初のインスタンスをノードに追加する場合、またはノードからバックグラウンダーの最後のインスタンスを削除する場合を除きます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_hot_topo.htm" class="xref">Tableau Server の動的トポロジの変更</a>を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_cache-server.htm">キャッシュ サーバー</a>
                            </td>
                            <td><code>cacheserver</code>
                            </td>
                            <td>キャッシュ サーバーは、サーバー クラスタ全体で分散および共有されるクエリ キャッシュです。このインメモリ キャッシュは、さまざまなシナリオにわたってユーザー エクスペリエンスを高速化します。VizQL Server、バックグラウンダー、データ サーバー (アプリケーション サーバーも限定的に含む) は、ユーザーまたはジョブの代わりにキャッシュ サーバーへキャッシュ要求を行います。</td>
                            <td>キャッシュはシングル スレッドのため、より優れたパフォーマンスが必要な場合は、キャッシュ サーバーの追加インスタンスを実行する必要があります。<p>各ノードが 2 個以下になるように制限して、最大 6 個のキャッシュ サーバー インスタンスをインストールすることをお勧めします。当社のテストでは、Tableau Server インストールに合計 6 個を超えるキャッシュ サーバー インスタンスをインストールしてもパフォーマンスの向上が見られず、パフォーマンスに悪影響を与える可能性があることが示されています。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>クラスタ コントローラー</td>
                            <td><code>clustercontroller</code>
                            </td>
                            <td>クラスタ コントローラーは、さまざまなコンポーネントの監視、障害検出、および必要に応じてフェールオーバーの実行を担当します。</td>
                            <td>各ノードに自動的にすべてのインストールされます。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_collections-service.htm">コレクション</a>
                                <p>追加: 2021.2.0</p>
                            </td>
                            <td><code>collections</code>
                            </td>
                            <td>コレクション サービスは、コレクションとお気に入り機能のメタデータを提供します。</td>
                            <td>コレクション サービスは、アプリケーション (vizportal) がインストールされている最初のノードにインストールされます。<p>高可用性を実現するため、アプリケーション サーバーのインスタンスがインストールされているすべてのノードでコレクション サービスのインスタンスをインストールすることをお勧めします。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_collections-service.htm" class="xref">Tableau Server コレクション サービス</a>を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>接続プール<p>追加: 2023.1.0</p></td>
                            <td>&nbsp;</td>
                            <td>接続プール サービスは、リポジトリへのデータベース接続をプールするオプションを提供します。</td>
                            <td>接続プール サービスは、すべてのノードに無効な状態でインストールされています。TSM 以外では有効にすることはできません。<p>Tableau サポートからの指示がない限り、有効に<strong>しない</strong>でください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_content-exploration.htm">コンテンツの探索</a>
                                <p>追加: 2021.1.0</p>
                            </td>
                            <td><code>contentexploration</code>
                            </td>
                            <td>コンテンツ探索サービスを使用すると、Tableau Server の検索機能と参照機能が拡張します。その操作は、Index and Search Server に依存します。</td>
                            <td>コンテンツ探索サービスは最初のノードにインストールされています。<br><p>高可用性を実現するため、アプリケーション サーバーがインストールされているすべてのノードでコンテンツ探索 サービスのインスタンスをインストールすることをお勧めします。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_content-exploration.htm" class="xref">Tableau Server コンテンツ探索サービス</a>を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/data_engine2_intro.htm">データ エンジン</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>データ エンジンで、データ抽出を作成し、クエリを処理します。</td>
                            <td>ファイル ストア、VizQL Server、アプリケーション サーバー (VizPortal)、データ サーバー、Prep フロー作成、またはバックグラウンダーをインストールする場合は、自動的にインストールされます。<p><strong>注:</strong> ファイル ストアが外部で構成されている場合、データ エンジンがファイル ストアと共にインストールされることはなくなりました。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_external_filestore_storage.htm" class="xref">Tableau Server 外部ファイル ストア</a>を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td>データ プロファイリング<p>追加: 2021.4.0</p></td>
                            <td><code>dataprofiling</code>
                            </td>
                            <td>データ プロファイリング サービスは、仮想接続エディターの列プロファイリング要求を処理します。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_data-server.htm">データ サーバー</a>
                            </td>
                            <td><code>dataserver</code>
                            </td>
                            <td>データ サーバーは、Tableau Server のデータ ソースへの接続を管理します。</td>
                            <td>データ サーバーがインストールされている場合は、データ エンジンもインストールされます (ノードにデータ エンジンのインスタンスが含まれていない場合)。</td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_data-source_service.htm">データ ソース プロパティ</a>
                                <p>追加: 2020.1.0</p>
                            </td>
                            <td><code>tdsservice</code>
                            </td>
                            <td>データ ソース プロパティ サービスは、「データに聞く」などのクライアント サービスに、パブリッシュされたデータ ソースのメタデータを提供します。</td>
                            <td>データ ソース プロパティは、既定では初期ノードに追加されます。1 つの Tableau Server インストールに少なくとも 1 つのインスタンスが含まれている必要があります。パフォーマンス上の理由から、アプリケーション サーバー (VizPortal) がインストールされているノードにデータ ソース プロパティ サービスをインストールすることをお勧めします。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>データ ストーリー<p>追加: 2023.1.0</p><p>廃止済み: 2025.1.0このバージョン以降、サービスはインストールされません。</p></td>
                            <td>&nbsp;</td>
                            <td>データ ストーリー サービスは、データ ストーリーのダッシュボード拡張機能を動作させる分析エンジンを処理します。</td>
                            <td>データ ストーリーは、Tableau Server インストールのすべてのノードに自動的に追加されます。手動で構成することはできません。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>Elastic Server<p>追加: 2019.1</p><p>削除: 2022.1</p><p>バージョン 2022.1 以降では、代わりに Index and Search Server が使用されます。</p></td>
                            <td><code>elasticserver</code>
                            </td>
                            <td>Elastic Server は、「データに聞く」およびコンテンツ探索サービスで、検索可能なコンテンツのインデックスを作成する際に使用するものです。</td>
                            <td>Elastic Server プロセスは、クラスタ内の複数のノードで実行できます。任意のノードに移動することもできます。実行される Elastic Server プロセスの数は奇数にすることをお勧めします。<p>Elastic Server のヒープ サイズは、<code>elasticserver.vmopts</code> TSM 構成オプションを使用して構成できます。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm" class="xref">tsm&nbsp;configuration set のオプション</a>を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>抽出サービス<p>追加: 2021.4.0</p><p>廃止済み: 2023.3.0このバージョンおよびそれ以降のバージョンでは、仮想接続はバックグラウンダーによって処理されます。</p></td>
                            <td><code>extractservice</code>
                            </td>
                            <td>抽出サービスは、仮想接続の抽出を管理します。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_filestore.htm">ファイル ストア</a>
                            </td>
                            <td><code>filestore</code>
                            </td>
                            <td>ファイル ストアは、Tableau Server 上でローカルに実行するか、SAN または NAS ストレージを使用して外部で実行するように構成できます。<p>ローカルで構成した場合、ファイル ストアは、データ エンジン ノード全体で抽出を自動的にレプリケートします。</p></td>
                            <td>ファイル ストアのインストール時にデータ エンジンもインストールされます (ノードにデータ エンジンのインスタンスがすでに存在する場合や、ファイル ストアが外部で構成されている場合を除く)。</td>
                            <td>
                                <p>ローカル ファイル ストア: いいえ</p>
                                <p>外部ファイル ストア: <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスが必要です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_gateway.htm">ゲートウェイ</a>
                            </td>
                            <td><code>gateway</code>
                            </td>
                            <td>ゲートウェイは、ブラウザー、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、およびその他のクライアントから Tableau Server へのすべての要求を処理する Web サーバーです。</td>
                            <td>VizQL Server、Vizportal、Tableau Prep フロー作成のインスタンスがあるノードで必要です。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_index-and-search.htm" class="xref">インデックス作成/検索サーバー</a>
                                <p>追加: 2022.1</p>
                            </td>
                            <td><code>indexandsearchserver</code>
                            </td>
                            <td>Index and Search Server は、AWS OpenSearch に基づいています。Tableauは、Open Search の検索機能を使用して「データに聞く」およびコンテンツ探索サービスのデータにインデックスを作成します。<p>このサーバー プロセスは、バージョン 2022.1 以降で使用されなくなった Elastic Server に代わるものです。</p><p>バージョン 2023.3.0 では、このプロセスは検索と参照から置き換わります。</p></td>
                            <td>Index and Search Server は、クラスタ内の複数のノードで構成できます。<p>実行する Index and Search Server プロセスの合計数は奇数にすることをお勧めします。3 つ以上のノードを持つ Tableau Server クラスターでは、少なくとも 3 つの異なるノードで Index and Search Server を構成することをお勧めします。<br>Index and Search Server のヒープ サイズは、 <code>indexandsearchserver.vmopts</code> オプションを指定した <code>tsm set configuration</code> コマンドを使用して構成できます。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm" class="xref">tsm&nbsp;configuration set のオプション</a>」を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_internal-data-source_service.htm">内部データ ソース プロパティ</a>
                                <p>追加: 2020.1.0</p>
                            </td>
                            <td><code>tdsnativeservice</code>
                                <p>手動で構成することはできません。</p>
                            </td>
                            <td>内部データ ソース プロパティ サービスは、データ ソース プロパティ サービスとのみ通信する内部サービスです。</td>
                            <td>データ ソース プロパティのインスタンスがある各ノードでは、内部データ ソース プロパティの 1 つのインスタンスが自動的に構成されます。<br><br></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_messaging_service.htm">メッセージング サービス</a>
                                <p>追加: 2019.4.0</p>
                            </td>
                            <td><code>activemqserver</code>
                            </td>
                            <td>メッセージング サービスは、Tableau Server のマイクロサービス間の通信をサポートするために使用されます。</td>
                            <td>Tableau Server をインストールする際に、各ノードに自動的にインストールされています。サービスのインスタンスが 1 つ必要です。<p>Tableau Server の分散インストールでは、メッセージング サービスを別のノードに移動できます。バージョン 2020.1 では、一定の冗長性を提供するために、追加のノードにメッセージング サービスの 2 番目のインスタンスを追加できます (2019.4 では、クラスター内に複数のインスタンスを構成することはできません)。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_messaging_service.htm" class="xref">Tableau Server メッセージング サービス</a>を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_metrics.htm">メトリクス サービス</a>
                                <p>追加: 2020.2.0</p>
                                <p>廃止: 2024.2</p>
                            </td>
                            <td><code>metrics</code>
                            </td>
                            <td>メトリクス サービスは、Tableau Server でメトリクス データの読み取りと書き込みを行います。</td>
                            <td>Tableau Server をインストールする際に、1 つのインスタンスが初期ノードに自動的にインストールされます。サービスのインスタンスが 1 つ必要です。<p>必要に応じてインスタンスを追加できます。</p><p>Tableau Server のマルチノード インストールでは、各ノードにメトリクス サービスのインスタンスを最低 1 つインストールすることをお勧めします。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/server_process_metrics.htm" class="xref">Tableau Server メトリクス サービス</a>」を参照してください。</p><p>(従来のメトリクス機能は、2024 年 2 月の Tableau Cloud、Tableau Server バージョン 2024.2 で廃止されました。詳細については、<a href="https://help.tableau.com/current/online/ja-jp/metrics_create.htm">「メトリクスの作成とトラブルシューティング (廃止)」</a>を参照してください。)</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>Minerva Service<p>追加: 2021.4.0</p></td>
                            <td><code>minerva</code>
                            </td>
                            <td>Minerva Service は、仮想接続に対してクエリを実行します。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td>非リレーショナル ストレージ サービス<p>追加: 2023.1.0</p><p>廃止: 2024.1.0</p><p><strong>注:</strong> このサービスはバージョン 2023.x の CLI に表示されますが機能しません。</p></td>
                            <td><code>nrs</code>
                            </td>
                            <td>非リレーショナル ストレージ サービスは、他の Tableau サービスによって内部的に管理および使用されるマイクロサービスです。</td>
                            <td>Tableau Server の第一ノードに自動的に言インストールされます。このサービスは、システム管理者が管理することはできません。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>仮想接続サービス<p>追加: 2021.4.0</p></td>
                            <td><code>publishedconnections</code>
                            </td>
                            <td>仮想接続サービスは、仮想接続に対するクエリを処理します。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td>クエリ ゲートウェイ マイクロサービス<p>追加: 2021.4.0</p></td>
                            <td><code>querygateway</code>
                            </td>
                            <td>クエリ ゲートウェイ マイクロサービスは、クエリのタイプとソースに応じて、クエリを適切なマイクロ サービスにルーティングします。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td>クエリ ポリシー サービス<p>追加: 2021.4.0</p><p>廃止済み: 2023.3.0</p></td>
                            <td><code>querypolicy</code>
                            </td>
                            <td>クエリ ポリシー サービスは、クエリを処理するときにデータ ポリシーに関する情報を提供します。</td>
                            <td><span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスを持っている場合にのみインストールされます。その場合、バックグラウンダーがインストールされているノードに自動的にインストールされます。</td>
                            <td>はい、<span class="mc-variable Variables.DM_sku variable">データ管理</span> ライセンスが必要です</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_repository.htm">リポジトリ</a>
                            </td>
                            <td><code>pgsql</code>
                            </td>
                            <td>PostgreSQL リポジトリは、Tableau Server 用のメイン データベースです。ワークブックとユーザーのメタデータを保存します。Tableau Catalog (または Tableau メタデータ API) が有効な場合、リポジトリには Tableau のコンテンツと外部アセットのメタデータが保存されます。</td>
                            <td>1 つのクラスタに追加できるリポジトリ インスタンスは最大 2 つに制限されます。また、2 つ目のリポジトリ インスタンスを追加するには、少なくとも 3 つのノードがクラスタになければなりません。<p>&nbsp;</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process-resource-limits-manager.htm">リソース制限マネージャー</a>
                                <p>追加: 2022.1</p>
                            </td>
                            <td><code>"Resource&nbsp;Limits Manager"</code>
                            </td>
                            <td>Tableau Server リソース制限マネージャーは、設定されたリソース制限に対するバックグラウンダー リソースの使用状況を追跡し、リソース制限が正しく適用されていることを確認します。</td>
                            <td>リソース制限マネージャーは、既定で Tableau Server の初期ノードに自動的にインストールされます。Tableau Server の追加ノードで、プロセスを追加したり、これを構成したりすることはお勧めしません。</td>
                            <td>
                                <p>いいえ</p>
                                <p><span class="mc-variable Variables.ITM_name variable">Advanced Management</span> が必要です</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_saml-service.htm">SAML サービス</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>SAML サービスは Tableau Server と SAML アイデンティティ プロバイダー (IdP) 間のプロキシとして機能します。</td>
                            <td>Tableau Server をインストールした各ノードに自動的にインストールされています。<p>サイトの SAML が有効でない限り、<code>stopped </code>状態で <code>tsm status -v</code> 出力にリストされます。</p><p>SAML サービスは手動で構成できません。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_search-n-browse.htm">検索と参照</a>
                                <p>廃止済み: 2023.3.0</p>
                            </td>
                            <td><code>searchserver</code>
                            </td>
                            <td>検索と参照サービスは、サーバー上のコンテンツ メタデータの高速検索、フィルター、取得、および表示を処理します。</td>
                            <td>バージョン 2022.3.0 以降、検索と参照は使用できなくなりました。インデックス作成/検索サーバーがこのサービスに完全に置き換わります。バージョン 2023.3.0 以降、インストールされません。<p><strong>注:</strong> Tableau Server バージョン 2022.3 または 2023.1 を実行している場合は、どのインストールでも<em>検索と参照のインスタンスを複数構成しないでください</em>。インスタンスを複数構成すると、まれに安定性の問題が発生することがあります。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_prep_conductor.htm">Tableau Prep Conductor</a>
                            </td>
                            <td><code>flowprocessor</code>
                            </td>
                            <td>Tableau Prep Conductor はフローを実行し、Data Catalog で取り込めるようにフローを処理します。このプロセスでは Tableau Server のスケジュール調整機能および追跡機能を活用しているため、フロー実行を自動化してフロー出力を更新することができます。</td>
                            <td>既定では、バックグラウンダーが有効になっているノードで自動的に有効になります。ノード ロールがフローを除外するように設定されている場合、そのノードには Tableau Prep Conductor はインストールされません。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_node_roles.htm" class="xref">ノード ロールによるワークロード管理</a>を参照してください。2020.4 以降、Tableau Server でこのプロセスを有効にするために <span class="mc-variable Variables.DM_sku variable">データ管理</span> を使用する必要はありません。</td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_prep_flow_authoring.htm">Tableau Prep フロー作成</a>
                                <p>バージョン 2020.4 での追加</p>
                            </td>
                            <td><code>floweditor</code>
                            </td>
                            <td>ブラウザーで Prep のインタラクティブなフロー エクスペリエンスを提供します。</td>
                            <td>Tableau Prep フロー作成 (<code>floweditor</code>) がインストールされている場合、データ エンジン、Tableau Prep フロー サービス (<code>flowqueryservice</code>)、ゲートウェイもインストールされます。ただし、ノードにそれぞれのインスタンスが既に存在していない場合に限られます。</td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td>Tableau Prep Minerva Service<p>バージョン 2020.4 で Tableau Prep フロー サービスとして追加され、バージョン 2021.2 で名前が変更されました。</p></td>
                            <td><code>flowminerva</code>
                                <p>注: 旧称 <code>flowqueryservice</code></p>
                            </td>
                            <td>Tableau Prep フロー作成 (<code>floweditor</code>) で、データソースのクエリを実行するために使用します。</td>
                            <td>既定では、Tableau Prep フロー作成 (<code>floweditor</code>) が有効になっているノードで自動的に有効になります。</td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_statistical_service.htm">Tableau 統計サービス</a>
                                <p>追加: 2022.1</p>
                                <p>廃止済み: 2023.3</p>
                            </td>
                            <td><code>statsservice</code>
                            </td>
                            <td>Tableau 統計サービスは、「データの説明を見る」および予測モデリング関数の統計エンジンを管理します。</td>
                            <td>VizQL がインストールされているノードに自動的にインストールされます。<p>詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/server_process_statistical_service.htm" class="xref">Tableau 統計サービス</a>」を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_vizdata-service.htm" class="xref">Tableau Server VizData サービス</a>
                                <p>追加: 2024.2</p>
                            </td>
                            <td><code>vizdataservice</code>
                            </td>
                            <td>VizData サービスは、Tableau Server 上のパブリッシュされたデータ ソースへの接続を管理します。</td>
                            <td>新規インストールでは、VizData Service の 1 つまたは複数のインスタンスが最初のノードにインストールされます。インスタンスの数は利用可能なリソースによって決まります。<p>2024.2.3 へアップグレードする際、VizData サービスのインスタンスは、Data Server のすべてのインスタンスにインストールされます。</p><p><strong>注:</strong> 2024.2.3 以降、Tableau Server のインストールには、VizData Service のインスタンスが少なくとも 1 つ必要です。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_vizdata-native-service.htm" class="xref">Tableau Server VizData ネイティブ サービス</a>
                                <p>追加: 2024.2</p>
                            </td>
                            <td><code>vizdatanativeservice</code>
                            </td>
                            <td>VizData ネイティブ サービスは、Tableau Server 上の VizData サービスと通信します。</td>
                            <td>VizData ネイティブ サービスのインスタンスは、VizData サービスの各インスタンスに自動的に追加されます。</td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_vizql-data-service.htm" class="xref">Tableau Server VizQL Data Service</a>
                                <p>追加: 2025.1</p>
                            </td>
                            <td><code>vizqldataservice</code>
                            </td>
                            <td>VizQL データ サービスは標準の HTTP サービスであり、Tableau でパブリッシュされたデータ ソースにプログラムによるクエリを通じてアクセスするための API を提供します。</td>
                            <td>VizData サービス がインストールされているノードに自動的にインストールされます。<p><strong>注:</strong> VizQL データ サービスは、API を使用したプログラムによるアクセスを通じてのみ利用できます。VizQL データ サービス API の詳細については、<a href="https://help.tableau.com/current/api/vizql-data-service/ja-jp/index.html" target="_blank" title="VDS API リファレンスへのリンク">「VizQL データ サービス API リファレンス」</a>を参照してください。</p><p>サービスは、オフになっていない限り、TSM UI に表示されます。サービスをオフにするには、インスタンスを 0 に設定してから、機能フラグを「false」に設定する必要があります。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#vizqldataservice_feature" class="xref">features.VizqlDataServiceDeployWithTsm</a>」を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_vizql-server.htm">VizQL Server</a>
                            </td>
                            <td><code>vizqlserver</code>
                            </td>
                            <td>VizQL Server は、ビューを読み込んでレンダリングし、クエリを計算して実行します。</td>
                            <td>VizQL Server がインストールされている場合は、ゲートウェイとデータ エンジンもインストールされます。ただし、ノードにゲートウェイとデータ エンジンのインスタンスが含まれていない場合に限られます。<p>たいていの場合、サーバーを停止、再起動せずに実行中のサーバーの既存のノードで VizQL インスタンスの数を変更できます。ゲートウェイとデータ エンジンをインストールする VizQL やその他のプロセスがなかった既存のノードに VizQL を追加する場合は例外です。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_hot_topo.htm" class="xref">Tableau Server の動的トポロジの変更</a>を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/server/ja-jp/server_process_waii_service.htm" class="xref">Tableau Server WAII サービス</a>
                                </p>
                                <p>追加: 2026.3.0</p>
                            </td>
                            <td><code>waiiservice</code>
                            </td>
                            <td>WAII サービスは、ダッシュボードでの Tableau Agent 機能をサポートします。</td>
                            <td>自動的に初期ノードにインストールされますが、分散インストールでは別のノードに移動できます。分散インストールの場合、WAII サービスは多くのリソースを消費するため、このサービスを管理コントローラ サービスとは別のノードにインストールすることをお勧めします。サービスには 64 GB のメモリを見込んでください。また、Hyper HBI サービスと同じノードに WAII サービスをインストールすることをお勧めします。<p>サービスは TSM UI に表示されますが、サーバーに Server+ ライセンスがない限り有効にすることはできません。Server+ の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/tab_server_plus_features.htm" class="xref">Tableau Server+ について</a>」を参照してください。ダッシュボードでの Tableau Agent の詳細については、Tableau Web 作成ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードでの Tableau Agent</a>」を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_hyper-hbi.htm" class="xref">Hyper HBI サービス</a>
                                <p>追加: 2026.3.0</p>
                            </td>
                            <td><code>hyperhbi</code>
                            </td>
                            <td>Hyper HBI サービスは、ダッシュボードでの Tableau Agent 機能をサポートします。</td>
                            <td>自動的に初期ノードにインストールされますが、分散インストールでは別のノードに移動できます。分散インストールの場合、Hyper HBI サービスは多くのリソースを消費するため、Hyper HBI を Tableau 管理コントローラ サービスとは別のノードにインストールすることをお勧めします。また、Hyper HBI サービスと同じノードに WAII サービスをインストールすることをお勧めします。<p>サービスは TSM UI に表示されますが、サーバーに Server+ ライセンスがない限り有効にすることはできません。Server+ の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/tab_server_plus_features.htm" class="xref">Tableau Server+ について</a>」を参照してください。ダッシュボードでの Tableau Agent の詳細については、Tableau Web 作成ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードでの Tableau Agent</a>」を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_insights.htm" class="xref">インサイト サービス</a>
                                <p>追加: 2026.3.0</p>
                            </td>
                            <td><code>insightsservice</code>
                            </td>
                            <td>インサイト サービスは、ダッシュボードでの Tableau Agent 機能をサポートします。</td>
                            <td>自動的に初期ノードにインストールされますが、分散インストールでは別のノードに移動できます。 インサイト サービスを、時系列サービスと同じノードにインストールしてください。これらのサービスは両方とも、VizQL データ サービスと同じノードに配置されている必要があります。<p>サービスは TSM UI に表示されますが、サーバーに Server+ ライセンスがない限り有効にすることはできません。Server+ の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/tab_server_plus_features.htm" class="xref">Tableau Server+ について</a>」を参照してください。ダッシュボードでの Tableau Agent の詳細については、Tableau Web 作成ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードでの Tableau Agent</a>」を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_timeseries.htm" class="xref">時系列サービス</a>
                                <p>追加: 2026.3.0</p>
                            </td>
                            <td><code>timeseriesservice</code>
                            </td>
                            <td>時系列サービスは、ダッシュボードでの Tableau Agent 機能をサポートします。</td>
                            <td>自動的に初期ノードにインストールされますが、分散インストールでは別のノードに移動できます。インサイト サービスを、時系列サービスと同じノードにインストールしてください。これらのサービスは両方とも、VizQL データ サービスと同じノードに配置されている必要があります。<p>サービスは TSM UI に表示されますが、サーバーに Server+ ライセンスがない限り有効にすることはできません。Server+ の詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/tab_server_plus_features.htm" class="xref">Tableau Server+ について</a>」を参照してください。ダッシュボードでの Tableau Agent の詳細については、Tableau Web 作成ヘルプの「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_narratives_overview.htm" target="_blank">ダッシュボードでの Tableau Agent</a>」を参照してください。</p></td>
                            <td>はい</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Web コンテンツ スナップショット サービス</p>
                                <p>追加: 2026.3.1</p>
                            </td>
                            <td><code>webcontentsnapsvc</code>
                            </td>
                            <td>Web コンテンツ スナップショット サービスは、従来のエクスポートではキャプチャできない Web レンダリングされたコンテンツが含まれるビューの画像エクスポートを生成します。サービスは、サーバー クライアントを使用してビューを読み込み、スナップショット画像をキャプチャします。</td>
                            <td>既定では、1 つのインスタンスが実行されます。このサービスのインスタンスを実行するように各ノードを構成できます。サービスをオフにして従来のエクスポートのみを使用するには、インスタンスを 0 に設定します。<br><br>サービスは、組織のネットワーク ポリシーおよびファイアウォール設定に従います。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td colspan="5">
                                <p colspan="5"><strong>Tableau マイクロサービス コンテナ プロセス</strong> このプロセスは、 バックグラウンダーまたはアプリケーション サーバーの最初のインスタンスがノードに追加されるときに自動的に追加されます。バックグラウンダーまたはアプリケーション サーバーのすべてのインスタンスがノードから削除されると、マイクロサービス コンテナ プロセスも削除されます。</p>
                                <p colspan="5">コンテナーのステータスは、コンテナー内のマイクロサービスのステータスによって決まります。すべてのマイクロサービスを実行中の場合、コンテナー プロセスのステータスは <code>running</code> です。すべてのマイクロサービスが停止している場合、コンテナー プロセスのステータスは <code>error</code> になります。1 つまたは複数のマイクロサービスが実行され、それ以外は実行されていない場合のコンテナ サービスのステータスは <code>degraded</code> です。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_container.htm" class="xref">Tableau Server マイクロサービス コンテナー</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_container.htm">インタラクティブなマイクロサービス コンテナ</a>
                            </td>
                            <td>&nbsp;</td>
                            <td>Tableau Server 内部マイクロサービス向けのコンテナー プロセス。展開を容易にするため、またスケーラビリティ目的で一緒にバンドルされています。</td>
                            <td>これらのコンテナーとそれに含まれるマイクロサービスは手動で構成できません。マイクロサービスは時間の経過とともに変化する場合があります。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_container.htm">インタラクティブでないマイクロサービス コンテナ</a>
                            </td>
                            <td><code>noninteractive</code>
                            </td>
                            <td>Tableau Server 内部マイクロサービス向けのコンテナー プロセス。展開を容易にするため、またスケーラビリティ目的で一緒にバンドルされています。</td>
                            <td>これらのコンテナーとそれに含まれるマイクロサービスは手動で構成できません。マイクロサービスは時間の経過とともに変化する場合があります。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td colspan="5"><strong>Tableau サービス マネージャー (TSM) プロセス </strong> これらのプロセスは、TSM の初期化が完了するとステータスが <code>running</code> になり、Tableau Server が停止されてもその実行状態を維持します。</td>
                        </tr>
                        <tr>
                            <td>アクティブ化サービス<p>バージョン 2021.1 での追加</p></td>
                            <td>手動で構成することはできません。</td>
                            <td>アクティブ化サービス (実行承認サービス (ATR) とも呼ばれます) を使用すると、ライセンスを使い切る前に、Tableau Server をアクティブ化することができます。プロダクト キーの有効期限が切れるまで、構成可能な期間中に短期リースが提供されます。</td>
                            <td>バージョン 2023.1.3、2022.3.7、2022.1.15 以降では、初期ノードに自動的にインストールされます。<p>それより前のバージョンでは、ATR が有効になっているときに、初期ノードに自動的にインストールされます。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_admin-agent.htm">管理エージェント</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>TSM エージェントは、構成またはトポロジーへの変更がないか調整サービスを監視して、新しい構成を各サービス (構成) へ提供するか、新しいサービスを展開して古いものを削除します (トポロジー)。</td>
                            <td>Tableau Server をインストールした各ノードに自動的にインストールされています。<p>管理エージェントは手動で構成できません。</p><p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_admin-agent.htm" class="xref">Tableau Server 管理エージェント</a> を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-admin-controller.htm">管理コントローラー</a>
                            </td>
                            <td>別のノードに移動する以外は、管理コントローラーを手動で構成することはできません。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/distrib_ha_init_node_fail.htm" class="xref">初期ノードの障害からの回復</a>を参照してください。</td>
                            <td>TSM コントローラーは、TSM への要求を処理し、構成とトポロジの変更、およびサービス プロセス全体のワークフローを調整します。コントローラーは REST API のエンドポイント (HTTPS) としても機能します。</td>
                            <td>TSM を最初のノードにインストールする際に、自動的にインストールされます。<p>別のノードに移動する以外は、管理コントローラーを手動で構成することはできません。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/distrib_ha_init_node_fail.htm" class="xref">初期ノードの障害からの回復</a>を参照してください。</p><p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-admin-controller.htm" class="xref">Tableau Server 管理コントローラー</a>を参照してください。<a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-admin-controller.htm" class="xref">Tableau Server 管理コントローラー</a></p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_cfs.htm">クライアント ファイル サービス</a>
                            </td>
                            <td><code>clientfileservice</code>
                            </td>
                            <td>複数ノードのクラスタ内でほとんどの共有ファイルを管理するのが Client File Service (CFS) です。例えば、認証関連の証明書、キー、ファイル (OpenID、相互 SSL、SAML、Kerberos)、カスタマイズ ファイルなどが CFS によって管理されます。</td>
                            <td>自動的に最初のノードにインストールされます。他のインスタンスは、ユーザーが明示的に構成しない限りインストールされません。<a href="https://help.tableau.com/current/server/ja-jp/distrib_cfs.htm" class="xref">クライアント ファイル サービスの構成</a>を参照してください。<p>マルチノード展開では、調整サービスを展開する各ノードで CFS のインスタンスを構成することを推奨します。調整サービスを再展開しても CFS に影響はありません。</p><p>CFS は [ステータス] ページや [構成] ページには表示されませんが、<code>tsm status -v</code> コマンドの出力では表示されます。</p><p>CFS のインスタンスを表示または設定するには、<a href="https://help.tableau.com/current/server/ja-jp/cli_topology_tsm.htm" class="xref">tsm topology</a> コマンドを使用します。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_coordination.htm">調整サービス</a>
                            </td>
                            <td><code>tsm topology set-process</code> では設定できません。</td>
                            <td>調整サービスは唯一の真実の参照元の役割を担います。</td>
                            <td>自動的に最初のノードにインストールされます。新しく調整サービス アンサンブルを明示的に展開しない限り、他のインスタンスはインストールされません。詳細は、<a href="https://help.tableau.com/current/server/ja-jp/distrib_ha_zk.htm" class="xref">調整サービス アンサンブルの展開</a>を参照してください。</td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_service-manager.htm">サービス マネージャー</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>サービス マネージャー</td>
                            <td>自動的にすべてのノードにインストールされます。<p>サービス マネージャーは手動で構成できません。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td>ライセンス マネージャー</td>
                            <td>手動で構成することはできません。</td>
                            <td>ライセンス マネージャーはライセンシングを取り扱います。</td>
                            <td>最初のノードに TSM をインストールすると、自動的にインストールされます。<p>このインスタンスは、<span class="mc-variable Variables.ProductName variable">Tableau Server</span> に 1 つだけインストールされます。ライセンス マネージャー プロセスは、最初のノードに障害が発生したときのみ手動で構成されるべきです。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/distrib_ha_init_node_fail.htm" class="xref">初期ノードの障害からの回復</a>を参照してください。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td colspan="5"><strong>Tableau Server メンテナンス プロセス </strong> これらのプロセスは、ジョブを完了するためにアクティブに実行されている場合を除き、ステータスが <code>stopped </code>になっています。</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-maintenance.htm">データベース メンテナンス</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>データベース メンテナンス サービスは Tableau Server リポジトリの保守操作を実行します。</td>
                            <td>Tableau Server をインストールした各ノードに自動的にインストールされています。<p>データベース メンテナンスを積極的に実行中でない限り、<code>stopped </code> 状態で <code>tsm status -v</code> 出力にリストされます。メンテナンスにはリポジトリへのリモート アクセスを可能にするための更新およびリポジトリにアクセスするために使用されるパスワードの変更が含まれます。</p><p>データベース メンテナンス サービスは手動で構成できません。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-maintenance.htm">バックアップ/復元</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>バックアップと復元サービスは Tableau Server リポジトリおよびファイル ストアに保管されているデータのバックアップおよび復元操作を実行します。</td>
                            <td>Tableau Server をインストールした各ノードに自動的にインストールされています。<p>バックアップまたは復元操作を実行中でない限り、<code>stopped </code>状態で <code>tsm status -v</code> の出力にリストされます。</p><p>バックアップと復元サービスは手動で構成できません。</p></td>
                            <td>いいえ</td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/server/ja-jp/server_process_tsm-maintenance.htm">サイトのインポート/エクスポート</a>
                            </td>
                            <td>手動で構成することはできません。</td>
                            <td>サイトのインポートとエクスポート サービスはサーバー クラスタ間で Tableau Server を移行します。</td>
                            <td>Tableau Server をインストールした各ノードに自動的にインストールされています。<p>インポートまたはエクスポートを実行中でない限り、<code>stopped </code>状態で <code>tsm status -v</code> の出力にリストされます。</p><p>サイトのインポートとエクスポート サービスは手動で構成できません。</p></td>
                            <td>いいえ</td>
                        </tr>
                    </tbody>
                </table>

## プロセス ワークフロー

Tableau Server プロセスとその連携方法は、どのようなアクションやアクティビティが行われているかによって異なります。たとえば、使用されているプロセスや、それらのプロセスの連携方法は、ワークブックをパブリッシュする場合と SAML を使用してサインインする場合とで異なります。プロセス ワークフローの一部のインタラクティブ ビューについては、以下のワークブックを参照してください。特定のワークフローを選択し、初めから終わりまで順を追って従うことができます。

**免責条項**: このワークブックは Tableau Public でパブリッシュされており、Tableau ドキュメントにより保持されていません。最新バージョンの Tableau Server に対応する最新版であることは保証いたしかねます。

## このセクションの他の記事