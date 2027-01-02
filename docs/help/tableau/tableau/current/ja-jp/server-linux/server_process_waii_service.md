---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ae2f9dbcd55598e670c5733f74967c8b579797b864837715b79b3dff4266fb3
title: Tableau Server WAII サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89c729bd598fda06c72929213058f323421540b7b9fe57da508641b1733e5b10
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server WAII サービス

WAII サービスは Tableau Server 2026.3.0 以降でインストールされ、ビジネス ユーザー向けの会話型分析機能をサポートします。

Server+ ライセンスがあれば、WAII サービスを使用できます。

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
                                     Tableau Server WAII Service (<code>waiiservice</code>)
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Tableau Server WAII Service プロセスのステータスは、[ステータス] ページ上で確認できるほか、<code>tsm status -v</code> コマンドを使用して TSM コマンド ラインから表示できます。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Tableau Statistical Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code> にあります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## WAII サービスに障害が発生した場合の影響

WAII サービスが機能しなくなると、ダッシュボードでの Tableau Agent がエラーを表示し、使用できなくなります。

## トポロジと構成

既定では、WAII サービスは [Hyper HBI サービス](https://help.tableau.com/current/server-linux/ja-jp/server_process_hyper-hbi.htm) サービスとともに初期ノードにインストールされます。これらのサービスを別のノード (Tableau 管理サービスをホストしていないノード) に移動し、両方のサービスを同じノードに配置することをお勧めします。

WAII サービスのインスタンスは 1 つに制限されます。Tableau Server ノードのトポロジの構成の詳細については、「[ノードの構成](https://help.tableau.com/current/server-linux/ja-jp/config_nodes.htm)」を参照してください。

## パフォーマンスと規模に関する推奨事項

WAII サービスは CPU と RAM を大量に消費する可能性があります。Tableau Server をモニタリングして、WAII サービスと HyperHBI サービスを別個のノードに分離するか、サーバー リソースを追加することで、必要に応じて展開を調整することをお勧めします。大規模なクラスターには、64 GB の RAM を備えたノードが推奨されます。