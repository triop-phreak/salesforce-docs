---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48a1719b98850e76dbb6e4bb34da12c76e4eb961983405d1f8b7a71d2d0ef879
title: インデックス作成/検索サーバー
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9229e10392ffef268ac06a5a272c2c2760ff50547f3b4eac212efb7b04467f10
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[メイン コンテンツに進む](#main-content)

# インデックス作成/検索サーバー

OpenSearch に基づいた Tableau Server インデックス作成/検索サーバー プロセスは、Tableau Server サイト上のコンテンツ メタデータの高速検索、フィルター、取得、および表示を処理します。Tableau Server バージョン 2023.3 以降より、Index and Search Server は、検索および参照プロセスを完全に置き換えます。

## サーバー構成

インデックス作成/検索サーバーは最初のノードに自動的にインストールされます。

### マルチノード構成

高可用性のためにインデックス作成/検索サーバーを構成するには、複数のノードでプロセスを構成します。奇数のインデックス作成/検索サーバー インスタンスを構成することをお勧めします。3 つ以上のノードを持つ Tableau Server クラスターでは、少なくとも 3 つの異なるノードでインデックス作成/検索サーバーを構成する必要があります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Index and Search Server
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                  Index and Search Serverのステータスはステータ スページに表示されますが、TSM CLI を使用してアクセスすることもできます。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Index and Search Server が生成したログは、<code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code> にあります。詳細については、「<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

**インデックス作成/検索サーバーに障害が発生するとどうなりますか?**

インデックス作成/検索サーバーに障害が発生してもユーザーは Tableau Server にサインできますが、異なるタイプのコンテンツ (ワークブック、プロジェクト、データ ソース、ビューなど) は、ホームページ、検索バー、探索ページに表示されなくなります。既存のワークブックとビューは、ブックマークされた URL からであればアクセスでき、完全に機能するでしょう。コンテンツは実際に存在しないわけではなく、検索結果に返されないため、インデックス作成/検索サーバーが再起動した後にもう一度表示されるようになります。障害が発生したインデックス作成/検索サーバーは、コンピューター自体が正常に稼働している限り、自動的に再起動されます。

インデックス作成/検索サーバーが 2 つ以上構成されており、障害が発生したときに複数のノードで実行中の場合、障害が発生したインデックス作成/検索サーバーに対して行われた要求も失敗しますが、その後の要求は機能しているインデックス作成/検索サーバーにルーティングされます。各インデックス作成/検索サーバー インスタンスは、クラスター内のすべてのノードにわたってインデックスを作成するため、1 つのインデックス作成/検索サーバー インスタンスが実行されている限り、すべてのノードにわたって結果が返されます。

## パフォーマンスの調整

Index and Search Server のヒープ サイズは、 `indexandsearchserver.vmopts` オプションを指定した `tsm set configuration` コマンドを使用して構成できます。詳細については、[indexandsearchserver.vmopts](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_configuration-set_tsm.htm#indexandsearchserver)を参照してください

## インデックスの再作成

復元プロセスでは、Tableau Server が管理するコンテンツと外部アセットを完全に再インデックスする処理が開始されます。このインデックスの再作成プロセスは CPU リソースを消費するため、バックアップや復元中にその消費が顕著になる可能性があります。