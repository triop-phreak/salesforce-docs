---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51767429613f1d89ba7310fe3042222cb3d24f0771e85b92e9d59da2e557a98d
title: Tableau Server のアプリケーション サーバー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e3ddaf2b3cb051924a43cf2c5fb71f77d8cb192bd16a441ada063640c3c6d2a
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のアプリケーション サーバー

アプリケーション サーバー (VizPortal) は、Web アプリケーションと REST API 呼び出しを処理します。アプリケーション サーバーは参照と検索もサポートしています。アプリケーション サーバーの高可用性を確保するため、Tableau Server クラスタ内の各ノードでインスタンスを構成します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Application Server
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Application Server のステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Application Server プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

アプリケーション サーバーのプロセスが失敗するとどうなりますか? そのインスタンスによって処理される要求は失敗しますが、それ以降の要求は、他の実行中のアプリケーション サーバー プロセスにルーティングされます。失敗したアプリケーション サーバーを含むノードがまだ実行中の場合、失敗したプロセスは数秒以内に自動的に再起動します。

## アプリケーション サーバーの問題のトラブルシューティング

バージョン 2024.2.0 以降、管理者はアクティビティとリソースのトレース (ART) データを有効にして、アプリケーション サーバーの問題を解決できます。キャプチャされた ART データは、メモリと CPU の使用状況に関する詳細な情報を提供します。これは、アプリケーション サーバー (VizPortal) のネイティブ メモリの飽和により、サーバーで [サーバー リソース マネージャー (SRM)](https://help.tableau.com/current/server-linux/ja-jp/perf_guidelines.htm#SRM) の再起動が発生している場合に役立ちます。

**重要:** ART を有効にすると、vizportal java および cpp ログに追加のエントリが書き込まれます。調査が終了したら、ART を有効のままにしないでください。余分なディスク領域の使用を避けるため、必ず ART を無効にしてください。

### Tableau Server で ART データを有効にする

ART データを有効にするには、以下を実施します。

1. 初期ノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次の tsm コマンドを実行します。
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

アプリケーション サーバー ログは、既定では次の場所にあります。

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### ART を無効にする

調査が完了したら、ART データを無効にします。ART を無効にするには、コマンド プロンプトで次のコマンドを実行します。

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart