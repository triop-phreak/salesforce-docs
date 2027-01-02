---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0533d3c5c4b0de839bde0737aded93d794b9c31a80d45383bdb6b67b68e58672
title: 分散環境の要件
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/distrib_requ.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77a4da58f948d2d858d1e339d21f81bacaec54823129c6728053bca3cebfac0f
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[メイン コンテンツに進む](#main-content)

# 分散環境の要件

Tableau Server クラスタの構成を開始する前に、次の要件を満たしていることを確認してください。

## ハードウェア

クラスタで使用するコンピューターが [インストールの前に...](https://help.tableau.com/current/server-linux/ja-jp/requ.htm) で説明されている要件を満たしている必要はありますが、全く同じである必要はありません。

## 高可用性を得るためのハードウェアのガイドライン

これらは、[フェールオーバーと高可用性](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm) を得るために使用するシステムのいくつかのガイドラインです。

- **フェールオーバー — 3 台のコンピューター**: ファイル ストア プロセスとリポジトリ プロセスにフェールオーバー サポートを提供するクラスタを構成するには、最低 3 台のコンピューターまたは VM が必要です。1 台は最初の Tableau Server ノード用で、もう 2 台は追加ノード用です。
- **複数のゲートウェイ — 3 台のコンピューターおよびロード バランサー**: Tableau Server のインストールに複数のゲートウェイのプロセスを追加し、ロードバランサーを使用して自動的に要求をそれらのゲートウェイに分配すると、Tableau の信頼性をさらに向上できます。フェールオーバーおよび複数ゲートウェイをサポートするクラスタを構成するには、3 ノードのクラスタの前にロードバランサーを １台追加する必要があります。
- **フェールオーバーおよび複数のゲートウェイのサポート—3 台のコンピューターおよびロード バランサー**:上記に加えて複数のゲートウェイのサポートを提供するクラスタを構成するには、最低 3 台のコンピューターまたは VM、およびクラスタの前面にロード バランサーが必要です。
- **高可用性 — 3 台のコンピューターとロード バランサー**: 高可用性が得られるよう構成するには、上記のリソースが必要です。
- **最初のコンピューター**: 高可用性を得るための構成では、最初の Tableau Server ノードで実行する Tableau Server プロセスを少なくするか、またはなしにする必要があります。このため、最初のノードとして機能するコンピューターには、追加ノードを実行するコンピューターほど多くのコアは必要ありません。ただし、バックアップおよび復元プロセスの途中に最初のコンピューターが使用されるため、バックアップのために十分なディスク領域が必要です。バックアップ ファイルに必要な領域の容量に加えて、一時ディスク領域が必要です。ディスク容量の要件の詳細については、[バックアップと復元のディスク容量使用率](https://help.tableau.com/current/server-linux/ja-jp/db.htm#backupDiskSpace) を参照してください。

## マルチノード サーバーのソフトウェア要件

- 分散インストールでは、すべてのノードが同じバージョンの Tableau Server を実行している必要があります。
- マルチノード クラスタ内のすべてのノードには、同じタイプのオペレーティング システムと、そのオペレーティング システムと同じメジャー バージョンが必要です。たとえば、すべての RHEL 9 ノードなどです。
    
    Linux ノードと Windows ノードの組み合わせて使用している場合、Tableau Server のマルチノード インスタンスをインストールすることはできません。

## インストール場所

次の要件と制限に注意が必要です。

- Tableau Server をインストールする場所とデータ ディレクトリの場所は、クラスタ内のすべてのノードで同じである必要があります。
- RHEL ライクのディストリビューションではデフォルト以外のインストール ディレクトリを指定できますが、Ubuntu では場所を変更できません。詳細については、[インストール ディレクトリ](https://help.tableau.com/current/server-linux/ja-jp/requ.htm#InstallDir)を参照してください。
- Tableau を初期化すると、データ ディレクトリにデフォルト以外の場所を指定できます。詳細については、[データ ディレクトリ](https://help.tableau.com/current/server-linux/ja-jp/requ.htm#Data)を参照してください。

## ネットワークとポート

- **ポート**:あらゆる分散システムに該当することですが、使用するコンピューターまたは VM は、相互に通信できる必要があります。Tableau サービス マネージャーによるポート マッピングの処理方法の詳細については、[Tableau サービス マネージャーのポート](https://help.tableau.com/current/server-linux/ja-jp/ports.htm)を参照してください。
- **遅延**: サーバー ノード間のネットワーク遅延は Tableau Server のパフォーマンスに影響を与える可能性があります。特にパフォーマンスの問題が発生した場合は、発生しうる遅延の問題に注意してください。ネットワーク遅延を減らすために、Tableau Server に近接するゲートウェイやデータ ソースを見つけるなどの手順を実行できます。
- **静的 IP アドレス**: 単一サーバーのインストールまたはクラスタの一部であっても、Tableau Server を実行するいずれのコンピューターも、静的 IP アドレス を保持している必要があります。
- **検出可能**: ノード内の各クラスタは、DNS またはローカル ホスト ファイルを使用して他のノード コンピューターから検出できる必要があります。
- **タイムゾーンと時刻**: クラスタ内の各ノードは同じタイムゾーンに属し、それぞれのシステム クロックが同期されている必要があります。これは自動的に行われる場合もあります。たとえば、ノードがすべて Active Directory ドメインに属する場合は、通常、ドメイン コントローラーがこれを処理します。クラスタがこの要件を満たしているかわからない場合は、内部の IT 専門家に問い合わせてください。

## ベスト プラクティス

インストールと構成を開始する前に念頭に置いておくべきことをいくつか挙げます。

- **IP アドレスまたはコンピューター名**: 前述のように、クラスタの各コンピューターは静的 IP アドレスを使用する必要があります。
- **バックアップ**:ベスト プラクティスとして、システムに大幅な変更を加える前に、バックアップを作成しておくことをお勧めします。手順については、[Tableau Server データのバックアップ](https://help.tableau.com/current/server-linux/ja-jp/db_backup.htm) を参照してください。

## SSL

複数のゲートウェイおよびロード バランサーを使用する高可用性 Tableau Server クラスタのために SSL を構成する予定であれば ([詳細情報](https://help.tableau.com/current/server-linux/ja-jp/distrib_ha.htm))、使用する SSL 証明書がロード バランサーのホスト名で発行されていることを確認してください。他の詳細については、[Tableau Server との双方向の外部 HTTP トラフィック用に SSL を構成する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm)を参照してください。