---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efe6c5de174ff64329d5ac9f1fc88811fd4830bc47e54e01838e1a812e8dea60
title: Tableau Service 設定の確認
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/runas_svc.md
canonical_url: https://help.tableau.com/current/server/ja-jp/runas_svc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4a8d96ae88e5b74951ead22fe97bf6c2cb3080b24ed543d223f69a4a62c7ddb
description: Verify Tableau service Log On and Startup settings for the Run As account.
---
[メイン コンテンツに進む](#main-content)

# Tableau Service 設定の確認

Tableau サービスに適切な \[ログオン\] と \[スタートアップ\] の値が割り当てられていることを確認します。Tableau Server の[分散インストール](https://help.tableau.com/current/server/ja-jp/distrib_ha.htm)を実行している場合、クラスタのすべてのノードでこれらのステップを行います。

1. Tableau Server が実行されているコンピューターに管理者としてログオンします。
2. Tableau Server コンピューターで、\[スタート\] > \[コントロール パネル\] > \[管理ツール\] > \[コンピューター管理\] > \[サービスとアプリケーション\] > \[サービス\] を選択します。
3. \[サービスとアプリケーション\] を開き、\[サービス\] をクリックします。次のサービスが適切に設定されていることを確認します。
    
    <table style="border-top-style: solid;border-top-width: thin;border-top-color: gray;border-bottom-style: solid;border-bottom-width: thin;border-bottom-color: gray;border-left-style: solid;border-left-width: thin;border-left-color: gray;border-right-style: solid;border-right-width: thin;border-right-color: gray;border-collapse: collapse;" class="simple-table">
                            <colgroup><col title="1" style="width: 25%;">
                            <col title="2" style="width: 50%;">
                            <col title="3" style="width: 25%;">
                            </colgroup><thead>
                                <tr>
                                    <th style="text-align: left; border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">サービス名</th>
                                    <th style="text-align: left; border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ログオン値</th>
                                    <th style="text-align: left; border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">スタートアップ値</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">
                                        <p>FLEXnet Licensing Service 64</p>
                                    </td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ローカル システム</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Secondary Logon</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ローカル システム</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">手動</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server 有効化サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ローカル システム</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server 管理エージェント</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ローカル システム</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server 管理コントローラー</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ネットワーク サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server クライアント ファイル サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ネットワーク サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server 調整サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ネットワーク サービス</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server License Manager<p>(最初のノードでのみ実行)</p></td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">ローカル サービス<p>ライセンス マネージャーは、ローカル サービスに適用されている既定の Windows フォルダー パーミッションに依存します。さらにセキュリティで保護された環境では、Tableau インストール ディレクトリでパーミッションを変更する必要があります。そうしないとライセンス エラーが発生する場合があります。</p><p>詳細については、<a href="https://help.tableau.com/current/server/ja-jp/runas_confirm_read_ex.htm" class="xref">フォルダー パーミッションの検証</a>を参照してください。</p></td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                                <tr>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau Server サービス マネージャー</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">&lt;domain&gt;\&lt;username&gt; これは実行サービス アカウントです。以下を参照してください。実行サービス アカウントを指定していない場合は、ネットワーク サービス システム アカウントが使用されます。</td>
                                    <td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">自動 (遅延スタート)</td>
                                </tr>
                            </tbody>
                        </table>

**注**: \[Tableau Server サービス マネージャー プロパティ\] ダイアログ ボックスの \[回復\] タブで既定の設定を変更しないでください。障害回復の設定は \[サービスの再開\] のままにします。

## ログオン値の変更

Tableau Server (tabsvc) の \[ログオン\] の値を実行サービス アカウントに変更するには、[実行サービス アカウントの変更](https://help.tableau.com/current/server/ja-jp/runas_acct.htm)を参照してください。