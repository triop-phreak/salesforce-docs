---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb8732105814ccef8c00fb9fc7e95ebafeca5095f0ceb041a269e74934ced3b8
title: Tableau Server TSM メンテナンス サービス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e27045261ae92f59f4aaa45fd637db050b612de5282cc91cbc86e46d2bf6f7a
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
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">TSM メンテナンス サービスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/v0.0/server/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">これらのプロセスによって生成されるログは、<code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code> の <code>databasemaintenance</code>、<code>backuprestore</code>、<code>siteimportexport </code>ディレクトリにあります。詳細については、<a href="https://help.tableau.com/v0.0/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

これらのサービスは、それらを必要とする特定のメンテナンス タスクが管理者によって開始されない限り停止したままとなります。これらのサービスでは、高可用性を持たせるための他の構成は必要ありません。これらのサービスは、バックアップや復元などのメンテナンス タスクにのみ使用されるため、エンド ユーザーでの Tableau Server の機能には影響ありません。