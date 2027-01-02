---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bc1c9b29a1e3a2629dfa337601465c92468312240ff1ac23472123fb8bb673d
title: Tableau Server サービス マネージャー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30e94ff46f3848aef47cffe6e985fce7e9c9682a1a3ce4826888129390031612
description: Understand the Tableau Server Service Manager process.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server サービス マネージャー

サービス マネージャーは、以下の Tableau Server ビジネス プロセスのライフサイクルを管理します。

- ゲートウェイ
- リポジトリおよびクラスタ コントローラー
- ファイル ストア
- アプリケーション サービス
- SAML サービス
- バックグラウンダー
- データ サーバー
- VizQL Server
- データ エンジン
- キャッシュ サーバー
- 検索と参照

このプロセスは、インストール時にクラスタの各ノードで自動的に構成されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Service Manager
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Service Manager プロセスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Service Manager プロセスが生成したログは <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> にあります。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

サービス マネージャーのプロセスが失敗するとどうなりますか? そのノードにあるすべてのビジネス サービスも同様に失敗します。ノードで実行中のサービスによっては、Tableau Server は機能が低下した状態で実行する場合があります。

マシン自体が正常な場合、サービス マネージャーは自動的に再起動します。サービス マネージャーがノードで起動しない場合は、次のコマンドを実行してサービスを手動で開始してみてください。

`sc start tabsvc_0`