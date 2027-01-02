---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2138fbc04a29d9e7c9c206bf2c34638c370f1a84902a45c254ce859a98f2d704
title: 推奨されるベースライン構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22f840a0a222df87bab03b8f2936e2b81abfc2da6f0a1e1e4a6363a6aa790141
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[メイン コンテンツに進む](#main-content)

# 推奨されるベースライン構成

Tableau Server 展開のトポロジ (ノード数、Tableau Server プロセス数) を決定する際には、利用環境、データのソース、セルフサービス データ アクセスを提供するための管理、作業負荷、および使用率などの変数について考慮する必要があります。しかし、Tableau Server を初めて展開する場合、これらの変数について十分な情報がないことがあります。このトピックでは、Tableau Server インストールの出発点として使用できる 3 つのベースライン アーキテクチャについて説明します。

## サーバー展開計画の検証

組織に新しい Tableau Server 展開をインストールする前に、オプションを注意深く評価する必要があります。ほとんどの組織の場合、Tableau Cloud は、セルフホストしている Tableau Server よりも信頼性、パフォーマンス、コスト効率が高い分析ソリューションを提供します。組織に対する Tableau Cloud の有効性に関する詳細については、ブログ投稿「[分析を Cloud に移行する必要がありますか (英語)](https://www.tableau.com/ja-jp/blog/should-i-move-my-analytics-cloud)」を参照してください。

すでに Tableau Server を実行していて、Tableau Cloud への移行を検討している場合は、「[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)」を参照してください。

## 本番環境インストールに関するハードウェアの推奨事項

以下の本番環境の Tableau Server インストールに関するハードウェア推奨事項は、Tableau チームが Tableau Server のスケーラビリティのテストに使用するハードウェアに基づいています。これらの推奨事項を、本番環境展開の出発点として使用することをお勧めします。概念実証 (PoC) の展開では、Tableau Cloud を使用することをお勧めします。詳細については、「[インストールの最小ハードウェア要件](https://help.tableau.com/current/server-linux/ja-jp/server_hardware_min.htm#MinReq)」を参照してください。

<table class="table--plain">
                    <thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>インストールの種類</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>プロセッサー</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>CPU</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>RAM</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>空きディスク領域</i>
                                </p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">
                                <p>シングル ノード</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>64 ビット (x86_64 チップセット)</li>
                                    <li>SSE4.2 および POPCNT 命令セットをサポートする必要があります</li>
                                    <li>ARM ベースのプロセッサーはサポートされていません</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>8 コア (16vCPU)、2.0 GHz 以上</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>バージョン 2022.3 以降:</p>
                                <ul>
                                    <li>128 GB</li>
                                </ul>
                                <p>バージョン 2021.4.0 から バージョン 2022.1.x:</p>
                                <ul>
                                    <li>64 GB</li>
                                </ul>
                                <p>バージョン 2021.3.x 以前:</p>
                                <ul>
                                    <li>32 GB</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>500 GB ～ 1 TB</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Tableau Server インストールに Tableau Prep Conductor を追加する場合、2 番目のノードを追加し、これを Tableau Server Prep Conductor の実行専用にすることをお勧めします。このノードには最低 4 コア (8 vCPU)、RAM 16 GB が必要です。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">推奨されるスワップ メモリ: システム RAM の平方根または 8 GB のいずれか大きい方。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p>マルチノードおよびエンタープライズ展開</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4">
                                <p colspan="4">技術的ガイダンスについては Tableau にお問い合わせください。</p>
                                <p>ノードは最小ハードウェア推奨事項を満たしているか、それを超える必要があります。ただし、次の場合は除きます。</p>
                                <ul>
                                    <li>
                                        <p>バックグラウンダーのインスタンスを最大 2 つ実行している専用バックグラウンダー ノード: 4 コアは許容可能。</p>
                                    </li>
                                    <li>
                                        <p>Tableau Prep Conductor の専用ノード: 最低 4 コア (8 vCPU)、RAM 16 GB。</p>
                                    </li>
                                    <li>
                                        <p>独立したゲートウェイの専用ノード: 最低 2 コア (4 vCPU)、8 GB の RAM、および 100 GB の空きディスク領域。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

**注:** 仮想マシンを使用する展開の場合、専用 CPU アフィニティを適用することをお勧めします。仮想環境で Tableau Server を実行している場合は、VM ホスト上の物理 CPU コア数と関連して、vCPU 割り当てに対して VM ホストのベスト プラクティスを使用します。通常、Tableau Server の場合は 2 vCPU = 1 物理コアです。たとえば、AWS インストールでは、4 コアの最小推奨事項が 8 AWS vCPU に相当します。同様に、Tableau Server が適切な計算、メモリ、およびデータ リソースに確実にアクセスできるように、使用する仮想インフラストラクチャのプロバイダーから提供されるベスト プラクティスに従います。仮想環境またはクラウドベース展開で Tableau Server をインストールしている場合は、このトピックで後述する[仮想マシンおよびパブリック クラウド展開](#virtual_and_cloud)のセクションを参照してください。

### ディスク領域の推定

抽出をパブリッシュするかどうか、フロー、また Tableau Server にパブリッシュするワークブックの数が、ディスク領域要件に影響を及ぼす要因としてあげられます。詳細については、[ディスク容量の要件](https://help.tableau.com/current/server-linux/ja-jp/requ_diskspace.htm)を参照してください。

## ベースライン構成

- [単一サーバー インストール](#single_server)
- [2 ノード インストール - 抽出負荷の高い環境用](#two_node_extract_heavy)
- [2 ノード インストール - フロー環境用](#two-node_flow_heavy)
- [高可用性インストール (HA)](#ha)

### 単一サーバー インストール

#### 推奨事項

初めての展開では、単一のマシンを使用して Tableau Server をインストールし、基幹業務以外で限定的に使用することをお勧めします。単一サーバー インストールは、作業負荷が増大したときに、複数ノード インストールに展開することもできます。

単一サーバー インストールが適さない可能性がある例を以下に示します。

- 使用するシステムが必要不可欠なシステムであり、高い可用性が必要とされている場合。高可用性とは、システム ダウンタイムを最小限に抑えることです。それには、単一障害点をなくし、信頼性の高いフェールオーバー メカニズムを備える必要があります。Tableau Server は、冗長性の提供と単一障害点の排除のために、少なくとも 3 ノードの構成が必要です。このことが、複数ノード構成に移行する主な理由の 1 つです。
- 多数のアクティブ ユーザーがいて、多数の抽出更新が発生する場合は、マシン上の同一リソースに対してこの 2 種類の負荷が競合する可能性があります。そのようなシナリオにおいては、異なる作業負荷を分離するために追加の専用ノードが必要になることがあるため、単一サーバー構成が適切な選択肢ではない可能性があります。

**注:** アクティブ ユーザーとは、Tableau Server に対して行われるインタラクティブな同時要求のことを表します。ノート パソコンやモバイル デバイスでのダッシュボードの使用、Web 作成、パブリッシュされたデータ ソースへの接続およびクエリなどが含まれます。

#### サーバー構成

![単一ノード Tableau Server のトポロジ図](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_onenode1.png)

- すべてのプロセスが 1 台のマシン上にインストールされたスタンドアロンの単一サーバー ノード。
- 以下は、8 コア マシン用のプロセス数です。
    
    - VizQL Server: 2 インスタンスに設定します (物理コア数を 4 で割る、最大 4)。
    - バックグラウンダー、キャッシュ サーバー、およびデータ サーバー: 2 インスタンスに設定します。
    - その他のすべてのプロセスは、ハードウェアに関係なく、プロセスのインスタンスを 1 つだけインストールします。

**注:** サーバー上で Data Management プロダクト キーがアクティブ化されている場合、Tableau Prep Conductor の 1 つのインスタンスが自動的に構成されます。ただし、Tableau Prep Conductor の専用ノードを設けることをお勧めします。Tableau Server にフローを設定する予定がある場合は、2 つ以上のノードを使用し、そのノードのうち 1 つをフローのみの実行専用にすることをお勧めします。単一ノード サーバーであるため、上記の構成例には Tableau Prep Conductor は含まれていません。

## マルチノード インストール

複数のマシン上で Tableau Server を実行することを、マルチノード インストールまたはクラスターと言います。さまざまな理由でマルチノード インストールが必要になることがあります。たとえば、抽出負荷の高い環境では、一部のハードウェア リソースがバックグラウンダー プロセス専用に使用される可能性があります。高い可用性を必要とするシステムの場合、少なくとも 3 つのノードを備えたマルチノード環境を構築する必要があります。

### 2 ノード インストール - 抽出負荷の高い環境用

#### 推奨事項

以下の条件が当てはまる場合は、2 ノード構成から開始してください。

- **抽出負荷の高い環境:** データ ソースの大半を抽出が占めます。少数の極めて大きな抽出を持っているだけで、非常に多数の小さな抽出を持っているのと同じように、展開がこのカテゴリに該当する場合があります。
- **頻繁な抽出の更新:** 抽出を更新するタスクは、CPU を大量に使用するタスクです。抽出が頻繁に更新される (1 日の営業時間内に数回など) 展開は、更新タスクを処理するバックグラウンド プロセスをさらに強化することで改善されることがよくあります。

**重要:** 2 ノード構成は、高可用性のための最小要件を満たしません。可用性の高いシステムが必要な場合は、[高可用性インストール (HA)](#ha)を参照してください。

#### サーバー構成

![2 番目のノードに分離されたバックグラウンダー プロセスがある 2 ノード Tableau Server のトポロジ図](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_twonode_backgrounder_tsm1.png)

- 最初のノードで、バックグラウンダーを除くすべてのプロセスをインストールします。以下は、8 コア マシン用のプロセスのインスタンス数です。
    
    - VizQL Server: 2 インスタンスに設定します(既定の計算: 物理コア数を 4 で割る、最大 4)。
    - キャッシュ サーバーおよびデータ サーバー: 2 インスタンスに設定します。「データに聞く」 (Ask Data) の 1 つのインスタンスが、Data Server があるノードで自動的に構成されます。
    
    - Index and Search Server: `indexandsearchserver.vmopts` TSM 構成オプションを使用して、パフォーマンスが向上するように Index and Search Server のメモリを構成できます。詳細については、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。
    - その他のすべてのプロセスは、ハードウェアに関係なく、プロセスのインスタンスを 1 つだけインストールします。インタラクティブなマイクロサービス コンテナーの 1 つのインスタンスがアプリケーション サーバーが有効になっているノードにインストールされ、インタラクティブでないマイクロサービス コンテナーの 1 つのインスタンスがバックグラウンダーが有効になっているノードにインストールされます。
- 追加ノードでバックグラウンダーを隔離します。このノードで実行するバックグラウンダー プロセスの最小数を計算するには、コンピューターの物理コアの合計数を 4 で除算します。最大数を計算する場合は、コンピューターの物理コアの合計数を 2 で除算します。上記の例では、どちらのノードも 8 物理コアを備えたマシン上にあります。バックグラウンダーをインストールするとき、Tableau Server によりデータ エンジンの 1 つのインスタンスが自動的にインストールされます。

**注:** この構成では、Tableau Server で Tableau Prep Conductor が有効になっていないことを前提としています。Tableau Prep Conductor を使用してフローのスケジュールと管理を行っており、抽出負荷の高い環境の場合、または負荷の高いフローに対応する必要がある場合、最低 3 つのノードがあり、このトピックで後述する 3 ノード構成を使用することをお勧めします。

パフォーマンスと利用状況に関するデータを監視および収集しながら、これらのプロセスのインスタンス数を微調整および構成できます。たとえば、バックグラウンダーを実行する専用のノードで、最初はバックグラウンダーの数を推奨最小値 (コアの合計数を 4 で割る) に設定しておき、後で次のような状況が発生したら、バックグラウンダー プロセスの数を増やします。

- 抽出の更新の完了に時間がかかっている
- サブスクリプションおよびアラートが時間どおりに完了していない

専用のバックグラウンダー ノードまたは Tableau Prep Conductor ノードの場合、ワークロードとシステム リソースに応じて、バックグラウンダー インスタンスまたは Tableau Prep Conductor インスタンスの数を増減する必要がある場合があります。これらのインスタンスの数を調整すると、ノードのパフォーマンスに良い影響を与えたり、悪い影響を与えたりすることがあります。お客様には、RAM や CPU のリソースや Tableau Server のその他の側面を注意深く監視し、お使いの環境や負荷に最適な構成を決定する責任があります。ここで概説した推奨事項は、平均的なユースケースを処理するために設計された出発点であり、特定のニーズには適さない可能性があります。さらにサポートが必要な場合は、[Tableau プロフェッショナル サービス](https://www.tableau.com/ja-jp/resources/teams-organizations/professional-services)にお問い合わせください。

パフォーマンス調整の詳細については、[パフォーマンスの調整](https://help.tableau.com/current/server-linux/ja-jp/perf_tuning.htm)トピックを参照してください。

### 2 ノード インストール - フロー環境用

Tableau Server でフローのパブリッシュ、スケジュール、管理を計画している場合、2 ノード構成から開始します。

**重要:** 2 ノード構成は、高可用性のための最小要件を満たしません。可用性の高いシステムが必要な場合は、[高可用性インストール (HA)](#ha)を参照してください。

#### サーバー構成

![Prep Conductor の 2 番目の専用ノードを備えた Tableau Server の 2 ノード トポロジ図。 ](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_twonode_prepconductor1.png)

- 最初のノードで、すべてのプロセスをインストールします。以下は、8 コア マシン用のプロセスのインスタンス数です。
    
    - VizQL Server: 2 インスタンスに設定します(既定の計算: 物理コア数を 4 で割る、最大 4)。
    - キャッシュ サーバーおよびデータ サーバー: 2 インスタンスに設定します。「データに聞く」 (Ask Data) の 1 つのインスタンスが、Data Server があるノードで自動的に構成されます。
    - バックグラウンダー: 最小 2、最大 4。上の図は、8 コア ノード用の最大数が表示されています。Tableau Prep Conductor では、バックグラウンダーがインストールされているノードで自動的に構成されます。最初のノードで `tsm topology set-node-role` の tsm 構成を使用し、フローを含むすべてのジョブ タイプを実行するようにバックグラウンダー ノードの役割を設定します。詳細については、[tsm topology set-node-role](https://help.tableau.com/current/server-linux/ja-jp/cli_topology_tsm.htm#TSMSetNodeRole)を参照してください。
    - Index and Search Server: `indexandsearchserver.vmopts` TSM 構成オプションを使用して、パフォーマンスが向上するように Index and Search Server のメモリを構成できます。詳細については、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。
    - その他のすべてのプロセスは、ハードウェアに関係なく、プロセスのインスタンスを 1 つだけインストールします。インタラクティブなマイクロサービス コンテナーの 1 つのインスタンスがアプリケーション サーバーが有効になっているノードにインストールされ、インタラクティブでないマイクロサービス コンテナーの 1 つのインスタンスがバックグラウンダーが有効になっているノードにインストールされます。
- 2 つ目のノードで、フローをサポートするためにバックグラウンダーと Tableau Prep Conductor を設定します。
    
    - 追加のノードにバックグラウンダーを分離し、そのノードではフローのみを実行するように設定します。この設定を構成するには、`tsm topology set-node-role` の tsm コマンドを使用します。詳細については、[tsm topology set-node-role](https://help.tableau.com/current/server-linux/ja-jp/cli_topology_tsm.htm#TSMSetNodeRole)を参照してください。

**注:** 抽出負荷の高い環境でサーバー上のフローのスケジュールと管理を行う場合、または、負荷の高いワークフローに対応する必要がある場合は、以下の 3 のノード構成を使用することをお勧めします。

### 高可用性インストール (HA)

#### 推奨事項

Tableau Server の高可用性 (HA) インストールは、Tableau Server の可用性を最大化するように設計された分散インストールです。高可用性とは、システムが最小限のダウンタイムで利用できる状態にあることを意味します。リポジトリ、ファイルの冗長性、フェールオーバーなど HA に関連するアイテムの冗長性を組み込むには、**最低でも 3 つのノード**が必要です。ダウンタイムに対する許容度は各組織によってさまざまであり、組織で確立されている SLA によって異なります。

高可用性を実現するには、単一障害点をなくし、障害を検出し、信頼性の高いフェールオーバー システムを構築する必要があります。Tableau Server の HA は、主に次の要素によって実現されます。

- 複数のファイル ストア/データ エンジン インスタンスによるファイルの冗長性。
- 2 つのノードにまたがるアクティブ/パッシブ リポジトリ。
- 3 つのノードすべてにまたがる Index and Search Server
- 外部ロード バランサーの追加。それにより、インストール環境がゲートウェイ障害に対して堅牢になります。また、機能しているゲートウェイ プロセスのみに要求が送られるようになります。

#### サーバー構成

3 ノード構成:

![Tableau Server の基本的な 3 ノード高可用性トポロジ](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_ha_tsm1.png)

- 冗長性を組み込むには、リポジトリやファイル ストア/データ エンジン プロセスのホスト インスタンスに追加ノードを追加する必要があります。ノード上のプロセスの複数インスタンスを含め、その他のプロセスのインスタンスを追加することができます。
- バックグラウンド ジョブのタイプで冗長性を持たせるには、いずれかのノード (この例では最初のノード) ですべてのタイプのジョブを実行します。バックグラウンダーは既定ですべてのタイプのジョブを実行します。追加ノードのいずれかでフローのみを実行するようにバックグラウンダーを設定し、他の追加ノードではフロー以外のすべてのジョブを実行するように設定します。
- Tableau Server が正常に機能するかは、調整サービスが正常に機能しているかに依存します。3 ノード以上のサーバー インストールでは、新しい調整サービス アンサンブルを展開することによって、調整サービスの別のインスタンスを追加することをお勧めします。これにより、調整サービスのインスタンスの 1 つに問題が発生した場合に冗長性および向上された可用性が提供されます。詳細については、[調整サービス アンサンブルの展開](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha_zk.htm)を参照してください。
- Index and Search Server のメモリは、冗長性確保のために 3 つのノードすべてに追加されているため、`indexandsearchserver.vmopts` TSM 構成オプションを使用して、パフォーマンスが向上するように構成することができます。詳細については、「[indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#indexandsearchserver)」を参照してください。
- システムの脆弱性を緩和するために、複数ゲートウェイおよび一部のサーバー プロセスの追加インスタンスを実行することができます。この構成を達成するには最低 3 台のコンピューターが必要です。
- リポジトリも最初のノードから追加ノードの 1 つに移動され、2 番目のパッシブ インスタンスが他の新しいノードに追加されました。
- インタラクティブなマイクロサービス コンテナーの 1 つのインスタンスがアプリケーション サーバーが有効になっているノードにインストールされ、インタラクティブでないマイクロサービス コンテナーの 1 つのインスタンスがバックグラウンダーが有効になっているノードにインストールされます。
    
    専用のバックグラウンダー ノードまたは Tableau Prep Conductor ノードの場合、ワークロードとシステム リソースに応じて、バックグラウンダー インスタンスまたは Tableau Prep Conductor インスタンスの数を増減する必要がある場合があります。ノード上のこれらのインスタンスの数を調整すると、ノードのパフォーマンスに良い影響を与えたり、悪い影響を与えたりすることがあります。お客様には、RAM や CPU のリソースや Tableau Server のその他の側面を注意深く監視し、お使いの環境や負荷に最適な構成を決定する責任があります。ここで概説した推奨事項は、平均的なユースケースを処理するために設計された出発点であり、特定のニーズには適さない可能性があります。さらにサポートが必要な場合は、[Tableau プロフェッショナル サービス](https://www.tableau.com/ja-jp/resources/teams-organizations/professional-services)にお問い合わせください。

**注:** 特定の状況で、最初のノードで実行するプロセスを制限したい場合があるかもしれません。たとえば、ノード上でプロセスするリクエストを制限するために、実行するプロセス数をできるだけ少なくしたい場合などです。また、コアベースのライセンスがあり、最初のノードのコアでコアの使用をカウントされたくない場合、ライセンスされた Tableau Server プロセスをノードから削除することがあるかもしれません。Tableau Server ライセンス プロセスの詳細については、ノードの[Tableau Server プロセス](https://help.tableau.com/current/server-linux/ja-jp/processes.htm)を参照してください。

### 仮想マシンおよびパブリック クラウド展開

一般的に、このトピックで説明されている考慮事項と推奨事項は、仮想環境およびクラウド展開に適用されます。

仮想環境で Tableau Server を実行している場合は、VM ホスト上の物理 CPU コア数と関連して、vCPU 割り当てに対して VM ホストのベスト プラクティスを使用します。通常、Tableau Server の場合は 2 vCPU = 1 物理コアです。たとえば、AWS インストールでは、4 コアの最小推奨事項が 8 AWS vCPU に相当します。

クラウドベース展開の詳細については、以下を参照してください。

- [パブリック クラウド サービスで Tableau Server をセルフホストする](https://help.tableau.com/current/server-linux/ja-jp/ts_tableau_server_cloud_overview.htm)

## ベースライン以上の構成

ここで説明した制限を超える構成のシステムを計画している場合は、 [Tableau プロフェッショナル サービス](https://www.tableau.com/ja-jp/support/consulting) にお問い合わせください。

#### 高 VizQL のピーク使用に関する考慮事項

Tableau Server のパフォーマンスを最適化するには、展開内の専用ノードでリポジトリを分離することをお勧めします。Advanced Management ライセンスをお持ちの場合は、リポジトリを外部データベースとして実行することを検討してください。

組織のピーク負荷が 1 時間あたり 1000 VizQL セッションを超える場合は、Tableau Server on Linux を実行することもお勧めします。このシナリオでは、VizQL セッションは、Tableau Server からビジュアライゼーションを表示または生成するユーザー アクションのことを指します。

詳細については、「[Tableau Server 外部リポジトリ](https://help.tableau.com/current/server-linux/ja-jp/server_external_repo.htm)」を参照してください。

#### 災害復旧の考慮事項

可用性の高い構成によってダウンタイムは減少しますが、それでも災害が起きたりハードウェアが故障したりした場合には、障害が発生する可能性があります。上記の考慮事項に加えて、組織において災害復旧の重要性を評価し、災害復旧の目標と目的を満たすことができる展開を計画する必要があります。

Tableau 環境で災害復旧 (DR) の計画を立てる場合、考慮すべき重要な要素が 2 つあります。

- 目標復旧時間 (RTO)。業務において完全復旧までの許容できるダウンタイム時間の指標。
    
    - バックアップの代替クラスターへの復元頻度とインフラへの投資額に影響します。
- 目標復旧時点 (RPO)。業務において許容できるデータ損失量の指標。
    
    - システムのバックアップの取得頻度に影響します。
    - Tableau Server の場合、RPO は、サーバーのフル バックアップを完了するのにかかる時間よりも短くすることはできません。

以下の図は、さまざまな RTO 要件に対応するための計画の立て方を示しています。

![回復時間目標の要件を計画するためのガイダンスを示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_dr.png)

#### Tableau Server のスケーラビリティ

ニーズは変化したり増加したりするので、これらのベースライン構成では十分でない可能性があり、これらの構成以上に Tableau Server を拡張する必要が生じる場合があります。他のエンタープライズ プラットフォームと同様に、Tableau Server は、プロセッサー、メモリ、およびディスクを既存のノードに追加することでスケール アップできます。また、クラスターにノードをさらに追加することでスケール アウトすることもできます。ただし、スケーラビリティおよびパフォーマンスは、外部システムやユーザー アクティビティに大きく依存します。Tableau Server の構成は、以下のような要件や変数によって異なります。

![環境、データ、ワークロード、使用状況など、データベースのパフォーマンスに影響を与える要因を示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/baseline_config_variables.png)

Tableau Server のスケーラビリティおよびスケーラビリティに影響を及ぼす変数の詳細については、[ホワイトペーパー「Tableau Server のスケーラビリティ」(英語)](https://www.tableau.com/ja-jp/learn/whitepapers/tableau-server-scalability-10-5) を参照してください。