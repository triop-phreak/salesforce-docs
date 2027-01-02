---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42629aef07fdb4d83d4e4cfb8fe305712cb5673bc2e71fe158c0941492250153
title: Tableau Server コレクション サービス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cee48bcf3c6ff5fa8d381de1f623d0d6c31b091c6d04d06ac8104cce3ba777b
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server コレクション サービス

Tableau Server コレクション サービスは、Tableau Server バージョン 2021.2 で追加されました。コレクション サービスにより、コレクション機能が強化されます。コレクションに関する情報を提供し、コンテンツ探索サービスに接続して、コレクションおよびコレクション内のアイテムに関するメタデータを取得します。コレクション サービスでは、お気に入り機能もサポートされます。

## サーバー構成

コレクション サービスは、アプリケーション サーバー (vizportal) がインストールされている最初のノードに自動的にインストールされます。

### マルチノード構成

高可用性とパフォーマンスの向上のために、アプリケーション サーバー (vizportal) を実行している各ノードに、少なくとも 1 つのコンテンツ探索サービスのインスタンスをインストールすることをお勧めします。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Collections Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Collections Service のステータスは [ステータス] ページに表示されます。<code> tsm status -v</code> コマンドを使用してコマンド ラインから表示することもできます。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Collections Service プロセスが生成したログは <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code> にあります。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## コレクション サービスが正常に実行されていない場合の影響

コレクション サービスが停止しても、コンピューター自体に問題がなければ自動的に再起動します。

### コレクション サービスの 1 つのインスタンス

コレクション　サービスの単一のインスタンスが構成されていて、そのインスタンスに障害が発生した場合、コレクションとお気に入りは使用できなくなります。

### コレクション サービスの複数のインスタンス

Tableau Server をマルチノードでインストールしていて、複数のノードでコレクション サービスのインスタンスを構成している場合、1 つのインスタンスに障害が発生すると、一部のユーザーがコレクションとお気に入りを使用できなくなる場合があります。

## ログ ファイル

コレクション サービスにより以下の 2 つのセットのログ ファイルが作成されます。

- `control_collections*.log`: これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `collections_*.log`: エラーや問題は、ここに記録されます。

詳細については、[Tableau Server ログとログ ファイルの場所](https://help.tableau.com/v0.0/server-linux/ja-jp/logs_loc.htm)を参照してください。