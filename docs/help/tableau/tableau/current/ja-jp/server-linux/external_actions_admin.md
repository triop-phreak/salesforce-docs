---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d87b83d561c10950d6868be40bb3308bdc7be2b06480363b6009e25bef905297
title: 外部アクション ワークフロー統合の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c21013b25bd61e8060428a6124505a8278856b87f3382717c19f2a3c89d741c
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 外部アクション ワークフロー統合の構成

**注:** Tableau の外部アクションは、Salesforce フローから提供される機能を使用しています。この機能は、選択したデータを、別個の Salesforce インフラストラクチャで実行されている Salesforce フローに送信します。Salesforce フローとその他の Salesforce 製品およびサービスの使用には、Salesforce との契約が適用されます。

外部アクションの使用方法の詳細については、「[外部アクションの統合](https://help.tableau.com/current/pro/desktop/ja-jp/external_actions.htm)」を参照してください。

## エディション、サイト ロール、パーミッションの要件

外部アクション ワークフローを構成して使用する場合、ワークフローのすべてのユーザーは、外部アクションをサポートする Salesforce および Tableau エディションのサイト ロールとパーミッションを持つ必要があります。

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>製品</th>
                            <th>エディション</th>
                            <th>サイト ロールとパーミッション</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Tableau</td>
                            <td><a href="https://www.tableau.com/ja-jp/products/cloud-bi" target="_blank">Tableau Cloud</a>、<a href="https://www.tableau.com/ja-jp/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>、または <a href="https://www.tableau.com/ja-jp/products/server" target="_blank">Tableau Server</a> バージョン 2022.3 以降</td>
                            <td>
                                <p><b>ワークフローを作成または編集する場合:</b><a href="https://help.tableau.com/current/blueprint/ja-jp/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> または <a href="https://help.tableau.com/current/blueprint/ja-jp/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (パブリッシュ可能) サイト ロールと、ワークブックを編集および保存するパーミッション (<a href="https://help.tableau.com/current/server-linux/ja-jp/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/ja-jp/web_author_who.htm" target="_blank">Windows</a>)</p>
                                <p><b>データを送信する場合</b>: 概要データをダウンロードする <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/perms_downloadsumdata_icon.png" alt=""> パーミッション機能</p>
                                <p><b>ワークフローを使用する場合:</b> すべてのサイト ロール</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Salesforce</td>
                            <td>Essentials、Professional、Enterprise、Performance、Unlimited、または Developer エディション (「<a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Salesforce エディション</a>」を参照してください)。</td>
                            <td>
                                <p><b>フローを作成または編集する場合:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">フローを管理するパーミッション</a>
                                </p>
                                <p><b>フローを使用する場合:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">フローを実行するパーミッション</a>、<a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">ユーザーの詳細ページにあるフロー ユーザー設定</a>、またはフロー ノードで<i>既定の動作を上書きし、有効化されたプロフィールやパーミッション セットへのアクセスを制限する</i>設定 (「<a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">フロー セキュリティの仕組み</a>」を参照してください)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## 外部アクションの導入要件

外部アクション ワークフロー拡張機能を使用する場合、Salesforce 管理者は、Salesforce で Tableau Server 用の[接続アプリケーションを作成](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm)する必要があります。

また、Tableau Server または Tableau Cloud サイトのドメイン (拡張機能が展開される) を [Salesforce クロス オリジン リソース共有 (CORS) の許可リスト](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm)に追加する必要があります。

## 外部アクションをオンまたはオフにする

Tableau 2022.3 より、Tableau 外部アクション機能は既定でオンになっています。この機能は、Tableau サービスマネージャー (TSM) コマンド ライン インターフェイス (CLI) を使用するか、サイトレベルの設定を構成してオフにすることができます。

### TSM CLI の使用

[TSM CLI を使用](https://help.tableau.com/current/server/ja-jp/tsm.htm)して、`vizqlserver.workflow_objects_enabled` 構成キーの値を `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false` に設定します。

構成をキーの値を変更した後、`tsm pending-changes apply` コマンドを使用して、変更を適用する必要があります。保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージを表示しないようにすることができます。ただし、このオプションにより、再起動に関する動作が変わることはありません。変更を適用する際に、サーバーの再起動が必要ない場合は、プロンプトは表示されずに変更が適用されます。詳細については、[「tsm pending-changes apply」](https://help.tableau.com/current/server/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

### サイトレベルの設定の変更

Tableau Server でサイトレベルの設定をカスタマイズする方法の詳細については、「[サイト設定リファレンス](https://help.tableau.com/current/server/ja-jp/sites_add.htm)」を参照してください。