---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65128cfc6ac82fa729ca1e32ac3bb0ab50232131a5d1e2210580195e2dd78416
title: Tableau Server リソース制限マネージャー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59c655c6d4cc8c7556ffe51b3d9f6d77b3efa3e5845262886bf78875fb935f9e
description: Understand the Tableau Server Resource Limits Manager process.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server リソース制限マネージャー

このプロセスは、Tableau Server 2022.1 で導入されました。

Tableau Server リソース制限マネージャーは、設定されたリソース制限に対するバックグラウンダー リソースの使用状況を追跡し、リソース制限が正しく適用されていることを確認します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Resource Limits Manager
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Resource Limits Manager のステータスは、TSM CLI にのみ表示されます。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>
                                     Resource Limits Manager  が生成したログは、<code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code> にあります。</p>
                                <ul>
                                    <li>構成ログは、バックグラウンダー ログに含まれています。</li>
                                    <li>リソース消費ログは vizportal ログに含まれています。</li>
                                </ul>
                                <p>詳細については、「<a href="https://help.tableau.com/current/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

リソース制限マネージャーは、既定で Tableau Server の初期ノードに自動的にインストールされます。Tableau Server の追加ノードで、プロセスを追加したり、これを構成したりすることはお勧めしません。

最大メモリ使用量は、512 MB に設定されています。

**リソース制限マネージャーに障害が発生するとどうなりますか?**

リソース制限は適用されなくなりますが、ジョブは利用可能なバックグラウンダー リソースを使用して引き続き実行されます。この動作は、リソース制限が設定されていないシナリオに似ています。

ステータスは、tsmコマンド --tsmstatus-v を使用してを確認できます