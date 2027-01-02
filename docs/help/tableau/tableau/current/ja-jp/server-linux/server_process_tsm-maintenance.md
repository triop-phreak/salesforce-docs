---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62180b783cbe9751dd7c5f838bae7ade22f5aa890926989a6b1021cf15515df0
title: Tableau Server TSM メンテナンス サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5da441f2b6c18a73b567e6987280c2ec5603f6d35b41fcd5f110ea5fb6e68b52
description: Understand the Tableau Server TSM Maintenance Services.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server TSM メンテナンス サービス

クラスタのすべてのノードにインストールされている、3 つの TSM メンテナンス サービスがあります。データベースのメンテナンス、バックアップ/復元、およびサイトのインポート/エクスポートです。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Database Maintenance、Backup/Restore、およびSite Import/Export。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">TSM メンテナンス サービスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Service Manager プロセスが生成したログは <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code> の <code>databasemaintenance</code>、<code>backuprestore</code>、<code>siteimportexport </code>ディレクトリにあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

これらのサービスは、それらを必要とする特定のメンテナンス タスクが管理者によって開始されない限り停止したままとなります。これらのサービスでは、高可用性を持たせるための他の構成は必要ありません。これらのサービスは、バックアップや復元などのメンテナンス タスクにのみ使用されるため、エンド ユーザーでの Tableau Server の機能には影響ありません。