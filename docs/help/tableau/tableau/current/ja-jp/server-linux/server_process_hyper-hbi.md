---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae7338e94abceaf856c81568dcbad6d609a2ee33cd63d51ec0aba739ba26883e
title: Hyper HBI サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1040db658af966dbb67140bd1333958f53ac1695dc807dc5cea8ab02a05f57a
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[メイン コンテンツに進む](#main-content)

# Hyper HBI サービス

Hyper HBI サービスは、WAII 自然言語クエリをサポートします。Waii サービスで生成された AI 生成 SQL を実行し、Arrow Flight UDF を通じて HBI (VizQL データ サービス) を呼び出す専用の Hyper プロセスを実行します。これは、抽出クエリを処理する標準の Hyper プロセスとは別のものです。

Hyper HBI サービスは、Server+ ライセンスがあり、WAII 機能が有効になっている場合に使用できます。Waii サービスは FIPS と互換性がないため、FIPS モードが有効になっている場合は使用できません。

**重要:** このサービスには PostgreSQL (リポジトリ) の特定の構成が必要であり、この構成がない場合はインストールまたは有効化できません。詳細については、「[Tableau Server と PostgreSQL の pgvector 拡張機能について](https://help.tableau.com/current/server-linux/ja-jp/server_repository_pgvector.htm)」を参照してください。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     HyperHBI Service (<code>hyperhbi</code>)
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Hyper HBI Service プロセスのステータスは、[ステータス] ページ上で確認できるほか、<code>tsm status -v</code> コマンドを使用して TSM コマンド ラインから表示できます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Tableau Statistical Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code> にあります。ログ ファイルの先頭にはプレフィックス hyperhbi_0 が付けられます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## Hyper HBI サービスに障害が発生した場合の影響

Hyper HBI サービスに障害が発生した場合、TSM サービス マネージャーが 300 秒後にサービスを自動的に再起動します。Hyper HBI がダウンしている間は、WAII クエリを実行できません。標準の Hyper クエリと抽出クエリは別のプロセスを使用するため、影響を受けません。

## トポロジと構成

- 既定では、Hyper HBI は初期ノードにインストールされます。
- Tableau Server インストールでは、Hyper HBI は単一のインスタンスに制限されており、現時点では高可用性にすることができません。
- 既定のシングル ノード トポロジに合わせて、Hyper HBI と同じノードで WAII サービスと VizQL データ サービスを実行することをお勧めします。
- サービスが Hyper HBI とノードを共有することを妨げるトポロジ制約はありません。
- Hyper HBI は WAII サービスと一対一でペアになっており、TSM では最大 1 つのインスタンスが許可されます。WAII 機能が有効になっており (既定)、サーバーに Server+ ライセンスがある場合、TSM には 1 つのインスタンスが必要です。このインスタンスは、ライセンスによってトポロジに自動的に追加されます。Hyper HBI のインスタンスが追加された場合は、構成の変更を適用する必要があります。これにより、サーバーが再起動し、Hyper HBI サービスが開始されます。ライセンスが付与されている場合、Hyper HBI を別のノードに移動できますが、サーバー インストールから完全に削除することはできません。

## 高可用性

既定の Hyper HBI は、初期ノードで実行される単一のインスタンスです。Hyper HBI は単一のインスタンスに制限されているため、現時点では高可用性にすることができません。

マルチノード クラスターでは、Hyper HBI、WAII サービス、HBI を初期ノードから専用ノードに移動して、AI の負荷を分離することをお勧めします。

Hyper HBI プロセスは 1 つしか実行されないため、そのプロセスでエラーが発生すると、再起動されるまで WAII クエリの実行が停止します。リクエストは別のインスタンスに再ルーティングされません。その他の Server 機能は影響を受けません。

## パフォーマンスと規模に関する推奨事項

Hyper HBI は CPU と RAM を大量に消費する可能性があります。Tableau Server をモニタリングして、Hyper HBI を別個のノードに分離するか、サーバー リソースを追加することで、必要に応じて展開を調整することをお勧めします。

Hyper HBI は単一のインスタンスに制限されているため、インスタンスを追加して、複数のノードにまたがって拡張することはできません。