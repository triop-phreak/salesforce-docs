---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 254edb045ee32bf2d21d2cd47022933a71965dcff03a65d2509c86f47b43f3db
title: Tableau Server の検索 & 参照
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_search-n-browse.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_search-n-browse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76194212f54cb4f2a990de08ca34f71d8ec1d6c3405ef70c97169f073d3a5fc5
description: Understand the retired Tableau Server Search and Browse process.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の検索 & 参照

**注:** バージョン 2023.3 以降、検索と参照は廃止されました (インストールされなくなりました)。検索と参照は、[インデックス作成/検索サーバー](https://help.tableau.com/current/server-linux/ja-jp/server_process_index-and-search.htm)に置き換わりました。  
  
バージョン 2022.3 以降、検索と参照は非推奨になりました (インストールされますが、Tableau Server では使用できません)。Tableau Server バージョン 2022.3 または 2023.1 を実行している場合は、どのインストールで も_検索と参照の複数のインスタンスを構成しないでください_。インスタンスを複数構成すると、まれに安定性の問題が発生することがあります。

Apache SOLR ベース (Tableau Server バージョン 2020.4 以前) の検索および参照プロセスは検索サーバーとも呼ばれ、Tableau Server サイト上のコンテンツ メタデータの高速検索、フィルター、取得、および表示を処理します。検索 & 参照のプロセスで高可用性を構成するには、複数のノードでプロセスを構成します。Tableau Server バージョン 2021.1 以降、検索および参照プロセスの機能は、コンテンツ探索サービスによって強化されました。詳細については、[Tableau Server コンテンツ探索サービス](https://help.tableau.com/current/server-linux/ja-jp/server_process_content-exploration.htm)を参照してください。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Search &amp; Browse
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Search &amp; Browse のステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Search &amp; Browse プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>searchserver</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

検索 & 参照のプロセスが失敗するとどうなりますか? ユーザーは Tableau Server には引き続きサインインできますが、ワークブックのコンテンツは表示されなくなります。コンテンツは実際に存在しないわけではありません。そうではなく、コンテンツは検索結果に返されないため、検索 & 参照のプロセスが再起動した後に再度表示されるようになります。

検索 & 参照のプロセスが 2 つ以上構成されており、エラーが発生したときに複数のノードで実行中の場合、エラーが発生した検索 & 参照プロセスに対して行われた要求も失敗しますが、その後の要求は機能している検索 & 参照プロセスにルーティングされます。それぞれの検索 & 参照プロセスはクラスタ内のすべてのノードでインデックスを作成するため、すべての検索 & 参照プロセスのうち 1 つでもエラーが発生していないものがあれば、すべてのノードで引き続き結果が返されます。

## 検索と参照のプロセスのチューニング

Tableau Server での検索と参照のプロセスの動作を変更する方法はいくつかあります。ほとんどの場合、何も変更する必要はありませんが、以下のいくつかの構成変更を行うことができます。

### 最大ヒープメモリの検索と参照

`searchserver.javamemopts` コンフィギュレーションキーを使用して、検索と参照のオプションを 構成できます。構成できる最も重要な設定は、最大ヒープ メモリの大きさを制御する設定であり、 `-Xmx` オプションで指定します。既定では、これは、検索と参照サービスを実行しているサーバーノードで使用可能な物理メモリに基づいて、Tableau によって設定されます。使用可能な物理メモリとメモリ使用量に基づいて、できるだけ高い値を設定する必要がありますが、24 GB 以下に設定する必要があります。

最大ヒープ メモリの量を変更する場合は、システム上の他のサービスを考慮する必要があります。Tableau Server を実行しているコンピューターのメモリが不足している場合は、メモリを追加するか、コンピューター上のトポロジをスケールダウンすることを検討してください。他のプロセスが少ないノードや、大量の物理メモリを持つノードで検索と参照を実行している場合は、Search サービスで使用される量を増やすことを検討してください。既定のプロセス数を超えるノードで検索と参照を実行している場合は、サービスが使用可能なメモリを超えるメモリを使用しないように、ヒープ メモリの最大割り当てを減らすことを検討する必要があります。

#### 既定の最大ヒープメモリ割り当て

次の表は、使用可能なメモリに基づいて、サーバー ノードの検索と参照に Tableau が割り当てるヒープ メモリの_既定_の量を示しています。

 
| システムメモリ | SOLR ヒープ メモリ |
| --- | --- |
| <= 16 GB | 1 GB |
| <= 32 GB | 2 GB |
| <= 64 GB | 4 GB |
| <= 128 GB | 8 GB |
| \> 128 GB | 16 GB |

最大ヒープメモリの値を変更するには、`tsm configuration set` コマンドを使用して `searchserver.javamemopts` の `-Xmx` 値を設定します。

まず、現在の値を取得します。

**C:\\WINDOWS\\system32>**tsm configuration get -k searchserver.javamemopts
-Xmx512m -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData

次に、`-Xmx` オプションの値を変更します。次のオプションを含めますが、その他のオプションは変更しないでください。

tsm configuration set -k searchserver.javamemopts -v "**\-Xmx8g** -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData"

`searchserver.javamemopts` コンフィギュレーション キーの詳細については、 [searchserver.javamemopts](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#searchserver_javamemopts)を参照してください。

### クライアントセッションのタイムアウト

検索およびブラウズクライアントが検索と参照サーバーと調整サービス (Zookeeper) への接続を確立するまでの待機時間を設定できます。両方のタイムアウト値は比較的高い値に設定されていますが、サーバーコンテンツの参照に問題が発生し、vizportalとバックグラウンドログにSOLRに接続するタイムアウトが表示される場合は、これらの設定を増やしてみてください。この問題が発生しても影響がない場合は、Tableau Server コンピューター上で制限されたリソースを使用している可能性があります。

searchserver.connection\_timeout\_milliseconds

searchserver.zookeeper\_session\_timeout\_milliseconds

値を変更するには、`tsm configuration set` コマンドを使用します。

tsm configuration set -k searchserver.connection\_timeout\_milliseconds -v 

`searchserver.connection_timeout_milliseconds` 構成キーの詳細については、 [searchserver.connection\_timeout\_milliseconds](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#searchserver_cx_timeout_ms)を参照してください。

### 起動時の ZooKeeper 接続のヘルスチェックのタイムアウト

Tableau Server の起動時には、特に CPU 使用率に関連するリソースの使用率が高くなります。検索と参照がコーディネーション サービス (zookeeper) に接続しない場合、起動に失敗します。これを考慮して、Tableau Server は、検索と参照を開始する前に調整サービスのヘルス チェックを実行します。

Tableau Server コンピューターが特にビジー状態の場合、または検索と参照が開始できない場合は、このタイムアウト値を増やします。

この正常性チェックが失敗すると、control-searchserver.log ファイルにエラーが書き込まれます。 `Failed zookeeper health check. Refusing to start SOLR.`

Tableau Server がヘルスチェックが成功するまで待機する時間を増やすには、`tsm configuration set` コマンドを使用して `searchserver.startup.zookeeper_healthcheck_timeout_ms` の値を設定します。

tsm configuration set -k searchserver.startup.zookeeper\_healthcheck\_timeout\_ms -v <nnnnnn>

`searchserver.startup.zookeeper_healthcheck_timeout_ms` コンフィギュレーション キーの詳細については 、 [searchserver.startup.zookeeper\_healthcheck\_timeout\_ms](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#searchserver_zk_healthchk)を参照してください。