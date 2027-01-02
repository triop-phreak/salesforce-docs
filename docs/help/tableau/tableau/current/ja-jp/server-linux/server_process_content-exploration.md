---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 836236fa4e60e386b1e6ae7106c032df5b280d2c2fe3f163f687f5eca01ea2a0
title: Tableau Server コンテンツ探索サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21321a567a2529faa96aa2252dbad8451323610ed03ca1b8130fe45ae4635ef5
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server コンテンツ探索サービス

Tableau Server コンテンツ探索サービスは、検索および参照の処理機能を拡張したものであり、Tableau Server のすべてのコンテンツのインデックス作成を行います。このサービスは Tableau Server 2021.1 以降で利用でき、データベースやテーブルなどの外部アセットを検索して参照するために必要です。データベースとテーブルは、[Tableau Catalog](https://help.tableau.com/current/server-linux/ja-jp/dm_catalog_enable.htm) を有効にしている場合にのみ使用できます。

このコンテンツ探索サービスは、クイック サーチとフィルター検索の両方に適用できます。このサービスは SOLR に基づいていませんが、Elastic Search に依存して機能を実行します。

## サーバー構成

コンテンツ探索サービスは最初のノードに自動的にインストールされています。

### マルチノード構成

高可用性と優れたパフォーマンスを実現するには、アプリケーション サーバーを実行している各ノードに少なくとも 1 つのコンテンツ探索サービスのインスタンスをインストールすることをお勧めします

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Content Exploration Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Content Exploration Serviceのステータスはステータ スページに表示されますが、TSM CLI を使用してアクセスすることもできます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Content Exploration Service が生成したログは、<code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

**コンテンツ探索サービスが失敗するとどうなりますか?**

コンテンツ探索サービスが動作を停止すると、そのコンテンツ タイプに対する検索要求は検索結果に表示されません。サービスの複数のインスタンスがインストールされている場合、後続の要求は正常に稼働しているインスタンスにルーティングされます。

失敗したコンテンツ探索サービスは、コンピューター自体が正常に稼働している限り、自動的に再起動されます。

## パフォーマンスの調整

コンテンツ探索サービスには、ノードで使用可能なメモリに基づいて、必要に応じてスケールアップする機能があります。ただし、サービスで使用できるメモリの最大量を決定するメモリ割り当てがデフォルトで設定されています。メモリ割り当ての不足によるパフォーマンスの問題が発生する場合は、次のコマンドを実行して最大メモリ割り当ての設定を変更できます。ただし、通常、この設定を変更することはお勧めしません。

まず、次のコマンドを実行して、現在の最大メモリ割り当てを取得します。

`tsm configuration get -k contentexploration.vmopts`

次の set コマンドを実行して、-Xmx 値を更新し、保留中の変更を適用することで最大メモリ割り当てを変更します。その他のオプションは変更しないでください。

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

例:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## ログ ファイル

コンテンツ探索サービスにより以下の 2 つのセットのログ ファイルが作成されます。

- `control_contentexploration*.log`: これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `contentexploration_*.log`: エラーや問題は、ここに記録されます。

詳細については、[Tableau Server ログとログ ファイルの場所](https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm)を参照してください。

## 検索精度

コンテンツ探索サービスは、いくつかの方法で検索可能なコンテンツを最新の状態に保ちます。

- Tableau Server または Tableau Cloud が管理するコンテンツが変更されるたびに (パーミッションの変更も含む)、コンテンツ探索サービスは、関連するドキュメントのインデックスを再作成して、検索インデックスを最新の状態に保ちます。
- システムが生成した Backgrounder タスクで、すべてのコンテンツが適切に同期されていることを定期的に検証し、見つかった不一致を再インデックス化します。

## インデックスの再作成

復元プロセスでは、Tableau Server が管理するコンテンツと外部アセットを完全に再インデックスする処理が開始されます。このインデックスの再作成プロセスは CPU リソースを消費するため、バックアップや復元中にその消費が顕著になる可能性があります。