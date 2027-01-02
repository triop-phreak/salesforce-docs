---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c168aa8a1ae9dd9822b30711185bbf074f9c9764544960e285707408b2ea26ec
title: Tableau 統計サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7467eece0cb3a88e1d4ee6697e7f44f8433f208873843674e8892889919f6195
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[メイン コンテンツに進む](#main-content)

# Tableau 統計サービス

Tableau 統計サービスは、Tableau Server 上の「データの説明を見る」と予測モデリング関数の背後にある統計エンジンを管理します。このサービスは、Tableau Server 2022.1 から 2023.1.x で使用できます。

**注:** 統計サービスはバージョン 2023.3.0 で廃止され、\[ステータス\] ページや tsm status コマンドの出力には表示されなくなりました。

## サーバー構成

Tableau 統計サービスは、VizQL がインストールされているすべてのノードに自動的にインストールされます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Tableau Statistical Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Tableau Statistical Service プロセスのステータスは、[ステータス] ページに表示されます。TSM CLI を実行すると表示できます。詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Tableau Statistical Service プロセスが生成したログは <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>statsservice</code> にあります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## Tableau 統計サービスに障害が発生した場合の影響

Tableau 統計サービスが機能しなくなると、「データの説明を見る」は使用できなくなり、予測関数 MODEL\_PERCENTILE および MODEL\_QUANTILE を使用した計算を含むビューはレンダリングされません。

## パフォーマンス

Tableau Server で「データの説明を見る」または予測モデリング関数の使用が増える場合は、VizQL を実行しているノードに Tableau 統計サービスの追加のインスタンスをインストールすることで、利点が得られる場合があります。Tableau Server ノードのトポロジの構成の詳細については、「[ノードの構成](https://help.tableau.com/current/server/ja-jp/config_nodes.htm)」を参照してください。

## ログ ファイル

統計サービスにより以下の 2 つのセットのログ ファイルが作成されます。

- `control_statsservice*.log`: これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `stdout_statsservice_*.log`：これらのログには、ステータスとエラーに関する情報が含まれます。

詳細については、「[Tableau Server ログとログ ファイルの場所](https://help.tableau.com/current/server/ja-jp/logs_loc.htm)」を参照してください。