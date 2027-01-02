---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3a51f6d72e7ab47a40490ab23d49bf1230f5e3fc90a04f4686114d706e50120
title: Data Connect の実装計画
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/ja-jp/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7903d96cbfc7b0a6068db7f97a1a88c0e0f128d47503b5cf63ddad2b925d6bb
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Data Connect の実装計画

2025 年 9 月の時点で、新しい展開で Tableau Data Connect を利用することができなくなりました。既存のお客様は、Data Connect 展開を [プライベート接続](https://help.tableau.com/current/online/ja-jp/private_connect_migrate_from_bridge.htm)または [Tableau Bridge](https://help.tableau.com/current/online/ja-jp/data_fresh_sync_section.htm)に移行することをお勧めします。Data Connect は今後廃止される予定です。

Data Connect は、Tableau Cloud Enterprise および Tableau+ のお客様が利用できる有料のサブスクリプション サービスです。Data Connect を購入すると、サイト管理者は Tableau Cloud の設定ページでサービスを設定できるようになります。

### インフラストラクチャ仕様

- **コンピューティング**: Data Connect をホストする場所。これはベアメタルまたは VM であり、プライベート ネットワークまたはクラウドに配置できます。
- **オペレーティング システム (OS)**: サポートされている Linux ディストリビューションの最新のパッチ適用済みインストール。
- **ストレージ**: OS、Data Connect、および更新の実行時に作成される抽出をホストするために割り当てられたストレージ領域。
- **ネットワーク**: コンピューティングは、データ ソースとパブリック インターネット上の 2 つの場所に接続できる必要があります。

### ノード仕様

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 460px;">
                    </colgroup><tbody>
                        <tr>
                            <td>ノード数</td>
                            <td>
                                <p>本番環境の最小ワークロード: ネットワークあたり 3 つのノード。</p>
                                <p>開発環境/テスト環境の最小ワークロード: ネットワークあたり 1 つのノード。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>vCPU</td>
                            <td>最小: 8 vCPU<br>推奨: 16 vCPU 以上</td>
                        </tr>
                        <tr>
                            <td>メモリ</td>
                            <td>最小: 16 GB<br>推奨: 64 GB以上</td>
                        </tr>
                        <tr>
                            <td>ルート容量</td>
                            <td>
                                <p>最小: 100 GB</p>
                                <p>推奨: 200 GB</p>
                            </td>
                        </tr>
                        <tr>
                            <td>可変容量</td>
                            <td>
                                <p>最小: 100 GB</p>
                                <p>推奨: 200 GB</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ストレージ (2 ディスク)</p>
                                <p><b>重要</b>: セカンダリ ディスクは未フォーマットである必要があります。</p>
                            </td>
                            <td>
                                <p>ルート ディスク <br>最小: 200 GB のディスク領域 <br>推奨: 300 GB 以上</p>
                                <p>セカンダリ ディスク<br>最小: 200 GB<br>推奨: 500 GB 以上</p>
                            </td>
                        </tr>
                        <tr>
                            <td>パーミッション</td>
                            <td>ホストへのルート アクセス</td>
                        </tr>
                    </tbody>
                </table>

### Linux オペレーティング システム

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"> <col style="width: 50%;"></colgroup><tbody><tr><td>サポートされているディストリビューション</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### ネットワーク仕様

Data Connect コンポーネントの関係については、[アーキテクチャ](https://help.tableau.com/current/online/ja-jp/data_connect_about_overview.htm#Architec)を参照してください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>プロキシ フィルタリング</td>
                            <td>「<a href="https://help.tableau.com/current/online/ja-jp/to_bridge_security.htm">オプションのフォワード プロキシ フィルタリング</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>ポート 443 での Tableau Cloud との双方向通信 (アプリケーション層)</td>
                            <td rowspan="2">IP アドレスの範囲は Tableau Cloud ポッドごとに固有です。IP アドレスの範囲を確認するには、「<a href="https://help.tableau.com/current/pro/desktop/ja-jp/publish_tableau_online_ip_authorization.htm" target="_blank">Tableau Cloud にパブリッシュされたクラウド データへのアクセスの承認</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>ポート 80 での証明書検証のアウトバウンド要求 (アプリケーション層)</td>
                        </tr>
                        <tr>
                            <td>相互 TLS 認証を使用したポート 443 での送信 TLS クライアント認証 <br>(オーケストレーション層)</td>
                            <td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td>
                        </tr>
                        <tr>
                            <td>完全修飾ドメイン名 (FQDN) の送信リスト<br>(オーケストレーション層)</td>
                            <td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td>
                        </tr>
                        <tr>
                            <td>
                                <p>内部ネットワーク</p>
                            </td>
                            <td>
                                <p>クラスター ノードには、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> に必要なものと同じデータ ソースへのネットワーク アクセスが必要です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>インバウンド ネットワーク ルール</p>
                                <p>環境内のノード間の通信を有効にするには、これらのポートのノードでネットワーク ルールを構成します。<br></p>
                            </td>
                            <td>
                                <p>ポート範囲:</p>
                                <ul>
                                    <li>53、TCP</li>
                                    <li>6443、TCP</li>
                                    <li>2379-2380、TCP</li>
                                    <li>10250、10255、TCP</li>
                                    <li>10259、10251、TCP</li>
                                    <li>10257、10252、TCP</li>
                                    <li>30000-32767、TCP</li>
                                    <li>8285、8472、UDP</li>
                                    <li>8500、TCP</li>
                                    <li>8600、UDP</li>
                                    <li>8301、TCP/UDP</li>
                                    <li>9099、TCP</li>
                                    <li>5656、TCP</li>
                                    <li>4789、UDP</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Tableau Cloud パーミッション</td>
                            <td>サイト管理者のロールと、データ ソースにアクセスするための認証資格情報。</td>
                        </tr>
                        <tr>
                            <td>データ ソース</td>
                            <td>Data Connect で現在サポートされており、クラスターからネットワーク経由でアクセスできるデータ ソースの認証方法。</td>
                        </tr>
                    </tbody>
                </table>

### データベース アクセス

Data Connect は Tableau コネクタを使用し、様々なデータベースに接続してデータの鮮度を維持します。これらのコネクタの一部では、データベースと通信するためのドライバーが必要です。Data Connect がサポートするコネクタのドライバーを入手するには、Tableau の[「ドライバーのダウンロード」](http://www.tableau.com/ja-jp/support/drivers)にアクセスし、Linux でフィルタリングしてください。Data Connect は Linux のドライバーのみをサポートします。各データベース向けに記載されている手順を必ず使用してください。

### データベース認証

データ ソース、Prep Conductor フロー、または仮想接続が参照元データへ接続するには、多くの場合、認証が必要です。認証が必要な場合、パブリッシャーまたは所有者はデータベースの認証資格情報を取得する方法を設定できます。

#### データ ソース

データ ソースに対して設定できる認証の選択肢は、_プロンプト ユーザー_または_埋め込みパスワード_ です。

- データ ソースがユーザーに対してプロンプトを表示するように設定すると、データベースの認証資格情報は接続の際に保存されません。データ ソース (またはデータ ソースを使用するワークブック) を開くユーザーは、データにアクセスするために自分自身のデータベースの認証資格情報を入力する必要があります。
- データ ソースに埋め込みパスワードを設定すると、データベースの認証資格情報は接続の際に保存され、誰でもデータ ソースにアクセス (またはデータ ソースを更新) できます。

詳細については、「[パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm)」を参照してください。

#### Tableau Prep Conductor と仮想接続

データベースの認証資格情報は、Prep フローまたは仮想接続に保存されます。Prep フローの場合、認証資格情報は Prep Conductor フローの実行時に使用されます。仮想接続の場合、これらの認証資格情報は仮想接続にアクセスするすべてのユーザーが使用します。

データソースの認証資格情報を管理する詳細については、[Data Connect のセキュリティ](https://help.tableau.com/current/online/ja-jp/data_connect_security.htm)を参照してください。

## キャパシティ プランニング

管理者が Data Connect 上のワークロードの容量を管理するために利用できるツールがいくつかあります。

![Data Connect サービスのコンポーネントには、プライベート ネットワーク、プール、クラスター、ノードが含まれます。](/tableau/current/ja-jp/online/ja-jp/Img/data_connect_object_relationship.png)

### クラスター管理

Data Connect クラスターは、指定されたプライベート ネットワーク内のデータにアクセスするノードのクラスターです。これらのノードは、アクセス権が設定されているネットワーク内の任意のデータベースにアクセスできます。そのクラスターのすべてのノード上のすべての Bridge クライアントは、クラスターにアクセスできる任意のサイトのワークロードを処理できます。クラスターの容量を増やすには、クラスターにノードを追加してスループットを向上させるか、コンピューターのサイズ (CPU、メモリなど) を増やします。

### 負荷分散とプール

各クラスターはプールを使用して、クラスター内のすべての Bridge クライアント間でトラフィックの負荷を分散します。各クラスター内に複数のノードを配置すると、プールに関連付けられたトラフィックを処理するために複数の Bridge クライアントが利用できるようになります。プールに追加されたドメインごとに、そのドメインへのすべてのトラフィックがクラスター全体で負荷分散されます。ドメインはサイト上の複数のプールに追加できません。この設計により、トラフィックが適切にルーティングされます。

### サイトの制限

Tableau Cloud のすべての顧客に優れたエクスペリエンスを提供するために、Data Connect によって配信されるジョブにはサイトの制限が適用されます。Data Connect はデータベース クエリを処理するためにユーザーに代わって Tableau Bridge を展開するため、適用される制限は Tableau Bridge に適用される制限と同じです。これらの制限の詳細については、[Bridge サイト容量](https://help.tableau.com/current/online/ja-jp/to_bridge_site_capacity.htm)を参照してください。

キャパシティ プランニングの詳細については、ホワイトペーパー[「Tableau Cloud でプライベート ネットワーク データにアクセスする」](https://www.tableau.com/ja-jp/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide)をダウンロードしてください。