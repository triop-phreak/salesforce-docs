---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe373f9cccb20a391fd3d6b7f6cf7992122c08e7b6c1440a08133ba34dd2d5ca
title: Tableau Server SAML サービス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4edcca1e1b394c3055d2653c0b47b256f51cb9076a9399ffbea7b0096570d86
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server SAML サービス

サイト固有の SAML が有効になっている Tableau Server インストールでは、アプリケーション サーバーが構成されている各ノードで実行中の SAML サービス インスタンスもあります。このサービスは、サイト固有の SAML がサーバーで有効になっている場合に自動的に構成されます。

- バージョン 2023.1.x 以降では、サイト SAML が有効になるまで、Tableau Server の SAML サービスは表示されません。
- 2022.3.X 以降では、サイトの SAML が有効になっていない場合、Tableau Server の SAML サービスは停止と表示されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     SAML Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 SAML Service プロセスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 SAML Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code> にあります。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

このプロセスが失敗した状態になると、ユーザーの要求がこのノードでアプリケーション サーバーにルーティングされる場合、ユーザーは Tableau Server にサインインできなくなります。他のプロセスと同様、SAML サービスを含むノードでエラーが発生すると、失敗したプロセスは数秒以内に自動的に再起動します。