---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2eee0d21f974c633a508631e9d3ac7edab3e87d6a62c1d375513ef8222478b8
title: Tableau Prep Builder のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 266be44fb6b903eeca3f91ee5c5a24d3655ef414d7c8264edcdaa03480affec3
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep Builder のトラブルシューティング

この記事では、Tableau Prep Builder を使用しているときに発生する可能性がある問題と、その解決方法の提案を説明しています。

フローの問題をトラブルシューティングする場合、自分でデバッグする場合でも、サポートへ問い合わせる場合でも、通常、分析のためにログ ファイルとクラッシュ ダンプ ファイルを収集するとともに、エラーを再現するための手順を文書化しておく必要があります。エラーが発生する前に実行した正確な手順やフロー ファイルを提供することは、開発者やサポート チームが問題を診断するうえで最も効果的な方法です。

## ログ ファイルとクラッシュ ダンプ ファイルの収集

Tableau Prep のログ ファイルは、My Tableau Prep Repository フォルダーに保存されます。デフォルトでは、場所は次のとおりです。

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

問題を正しく診断するには、すべてのログ ファイルを収集する必要があります。Tableau Prep Builder を実行している場合は、\`My Tableau Prep Repository/Logs\` フォルダー内にあるすべてのものが対象となります。Tableau Prep をコマンド ラインから実行している場合は、「My Tableau Prep Repository/Command Line Repository/Logs」にあるログ ファイルも含めてください。

この表では、生成されるさまざまなログ ファイルについて説明します。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>ログ ファイル名</th>
                            <th>ログ ファイルを生成するプロセス</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td>app.log</td>
                            <td>Tableau Prep.exe</td>
                            <td>ユーザーインターフェイス ログ ファイル。これは、Electron プロセスで実行されている JavaScript コードによって生成されます。</td>
                        </tr>
                        <tr>
                            <td>backendProcessManager.log</td>
                            <td>Tableau Prep.exe</td>
                            <td>これは、Java プロセスを起動して監視する JavaScript コードによって生成されるものです。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>preprestapi.log</p>
                            </td>
                            <td>
                                <p>Java.exe</p>
                            </td>
                            <td>
                                <p>これは Java コードによって生成されたログ ファイルです。rest api の使用、コンパイル、キャッシュ管理、および tabminerva (旧 prepservice) プロセスの起動とシャットダウンに関するログ エントリは、こちらにあります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>log.txt</td>
                            <td>
                                <p>prepservice.exe</p>
                                <p>tabminerva.exe</p>
                            </td>
                            <td>
                                <p>このログは C++ コードで生成されます。</p>
                                <p>このログには、データベースへの接続、クエリ、実行、外部キャッシュ、クエリ パイプライン、プロトコルなど、Tableau の共有テクノロジー スタックとのすべてのやり取りが含まれます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>tdeserver.txt</td>
                            <td>tdeserver64.exe</td>
                            <td>
                                <p>これは、古い Tableau データ エンジンによって作成されたログファイルです。Tableau Prep では引き続き Tableau データエンジンを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>tabprotosrv.txt</td>
                            <td>tabprotosrv.exe</td>
                            <td>
                                <p>プロトコル サーバーのログ。ホスティングされているデータベース ドライバーを使用すると、このファイルにログ行が生成されます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>hyperd.log</td>
                            <td>hyperd.exe</td>
                            <td>
                                <p>ハイパーログ。クエリおよびクエリに関連するエラーは、ここにあります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### クエリ ログを有効にする

Tableau Prep Builder バージョン 2026.2 以降では、アプリケーションを再起動することなく、\[ヘルプ\] > \[設定とパフォーマンス\] メニューで \[クエリ ログを有効にする\] 設定をオンにできます。この設定をオンにすると、Tableau Prep Builder が実行するクエリごとに XML クエリ ファイルが生成されます。フローの問題を診断する際に役立ちます。ログは生成され、\`Query\` フォルダーに格納されます。

![Tableau Prep のヘルプ メニューに表示される \[設定\] および \[パフォーマンス\] のメニュー オプション。](Img/prep_enable_query_logging.png)

これらのクエリ ログは、次のディレクトリにあります。

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### LogShark の実行

LogShark はオープン ソースの無料コマンド ライン ユーティリティであり、Prep ログ ファイルから情報を抽出してトラブルシューティングを行ったり、エラーや使用状況に関するインサイトを獲得したりするために使用できます。LogShark `Prep.twbx` プラグインを使用すると、エラーとフローのダッシュボードを含むワークブックを生成して、Prep の問題を分析したり、視覚化したりできます。

LogShark のインストールと実行の詳細については、「[Get your Computer Set Up for LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc)」を参照してください。

### クラッシュ ダンプ ファイルの作成

ログ ファイルに加えて、クラッシュ ダンプ ファイルも収集する必要があります。ログ ファイルに記載されていない内容は、こちらに詳述されている場合があります。アプリケーションの起動、例外、または .hyper のクエリ時に発生した問題のトラブルシューティングを行う際に役立ちます。

クラッシュ ダンプ ファイルを作成する際は、次のプロセス用に作成すると便利です。

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>プロセス</th><th>説明</th></tr><tr><td>tabminerva.exe (旧 prepservice.exe)</td><td>これは、Tableau Prep ビジネス ロジックの残りの部分をホスティングするネイティブ プロセスです。また、データベース コネクタを含む共有の Tableau ネイティブ テクノロジーが含まれているプロセスでもあります。</td></tr><tr><td>hyperd.exe</td><td>これが Hyper データベース プロセスです。クエリが失敗すると常に実行されます。Hyper のクラッシュ ダンプは、Tableau Prep が実行する処理の多くに Hyper へのクエリが含まれているため、障害発生時に役立つ場合があります。</td></tr></tbody></table>

クラッシュ ダンプ ファイルを作成するには、お使いのオペレーティング システムに応じて、次の手順を実行します。

#### Windows

1. タスク マネージャーを開きます。
2. 列ヘッダーを右クリックし、\[プロセス名\] と \[コマンド ライン\] を選択します。これにより、さまざまなプロセスが表示され、クラッシュ ダンプ ファイルの作成に使用するプロセスを選択できるようになります。
3. tabminerva.exe プロセス (旧 prepservice.exe) を右クリックします。
4. \[ダンプ ファイルの作成\] を選択します。
    
    ダイアログが開き、システム上のクラッシュダンプ ファイルの場所が表示されます。

#### MacOS

MacOS では、Tableau Prep のトラブルシューティングに役立つ 2 種類の診断ファイルがあります。

- クラッシュ レポート — スタック トレースと同様に、クラッシュ時のコール スタックを記録します。
- コアファイル — 終了時にプロセスのメモリを完全にスナップショットしたものです。

いずれの場合も、Tableau Prep プロセスを終了する必要があります。これらのファイルを収集した後、Tableau Prep を再起動する必要があります。

**前提条件**: コア ファイルの収集には管理者アクセスが必要です。

**ステップ 1**: クラッシュ レポートの作成

1. ターミナルを開きます。
2. `pgrep tabminerva | xargs kill -SEGV` コマンドを実行します。
    
    これにより、tabminerva.exe プロセスにセグメンテーション違反シグナルが送信され、プロセスが終了します。その結果、MacOS がクラッシュ レポートを自動的に生成します。
3. 保存済みのクラッシュ レポートは、 `~/Library/Logs/DiagnosticReports/` にあります。
    
    ファイル名は、「tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.crash」、または「tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.ips」の形式です。

このファイルを Tableau サポートまたは開発チームに送信する場合は、レポートを生成するためにセグメンテーション フォールト信号を意図的に送信したことを必ず伝えてください。これにより、本物のクラッシュと区別されます。

**ステップ 2**: コア ファイルの作成

コアファイルを作成するには、以下のいずれかの方法を実行します。

**コア ファイルを作成して、Tableau Prep セッションを終了します**

1. ターミナルを開きます。
2. コマンド `sudo chmod 1777 /cores` を実行して、コア ファイル ディレクトリへの書き込みアクセス権を付与します。
3. コマンド `ulimit -c unlimited` を実行して、現在のターミナル セッションのコア ファイル サイズの制限を解除します。
4. コマンド `pgrep tabminerva | xargs kill -SEGV` を実行してプロセスを終了させ、コア ファイルを生成します。
5. `/cores/` にある `core.<process_id>` という名前のコア ファイルを見つけます。

**コア ファイルを作成し、Tableau Prep を実行したままにする**

このオプションでは gcore ユーティリティを使用して、実行中のプロセスを終了せずにコア ダンプをキャプチャします。このプロセスでは、Xcode コマンド ライン ツールがインストールされている必要があります。このオプションがインストールされているかどうかを確認するには、ターミナルを開いて `Bash xcode-select --install` を実行します。

1. ターミナルを開きます。
2. `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)` コマンドを実行します。
    
    これにより、コア ファイルが `/tmp/tabminerva.core` に保存されます。Tableau Prep は正常に実行され続けます。

## コマンド ラインを使用してフローを実行する際の一般的なエラー

Tableau Prep Builder を開いて各フローを手動で実行する代わりに、コマンド ラインからフローを実行して出力ファイルを更新することができます。このプロセスはフロー プロセスの効率化に役立ちますが、構文が正しくなかったり、接続や出力場所で使用する認証資格情報が欠落していたりすると、プロセスの実行時にエラーが返されます。

Tableau Prep でサポートされているすべてのコマンド ライン オプションのリストについては、[「Tableau Prep Command Line Reference」](https://help.tableau.com/current/prep/en-us/prep_command_line_reference.htm)を参照してください。

次の表では、一般的なエラーとその解決方法について説明しています。コマンド ラインからフローを実行する方法については、[コマンド ラインからフロー出力ファイルを更新](https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm)を参照してください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>エラー</th>
                            <th>原因</th>
                            <th>修正方法</th>
                        </tr>
                        <tr>
                            <td>"Missing arguments (引数が欠落しています)"</td>
                            <td>必要なコマンド ライン引数のいずれかが欠落しています。</td>
                            <td>コマンド ライン引数のリストを確認するには、「tableau-prep-cli -help」を使用します。</td>
                        </tr>
                        <tr>
                            <td>"Unable to read the connections file. (接続ファイルを読み取ることができません。)"</td>
                            <td>入力接続用の credentials.json ファイルの構文や書式にエラーがあります。</td>
                            <td>この .json ファイルで入力接続用の構文を確認してください。詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" target="_blank" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>"There are errors in the flow.Unable to run the flow.</p>
                                <p>Check that the credentials .json file includes all required credentials.Open the flow in Tableau Prep to view error details. (フローにエラーがあります。フローを実行できません。credentials.json ファイルに必要な認証資格情報がすべて含まれていることを確認してください。エラーの詳細を表示するには、Tableau Prep Builder でフローを開きます。)"</p>
                            </td>
                            <td>
                                <p>入力接続用の credentials.json ファイルに欠落している認証資格情報があるか、フローにエラーがあります。</p>
                            </td>
                            <td>
                                <p>この .json ファイルにすべての接続用の認証資格情報があることを確認し、フロー ファイルを Tableau Prep Builder で開いてフローにエラーがあるかどうかを確認してください。</p>
                                <p>フローにエラーがある場合は、エラーを修正してフローを Tableau Server に再パブリッシュした後でプロセスを再び実行してみます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Could not find match for &lt;hostname of inputConnections &gt; (&lt;入力接続のホスト名&gt; と一致するものが見つかりませんでした)"</td>
                            <td>credentials.json ファイルでホスト名 (サーバー名) に関するエントリが欠落しています。</td>
                            <td>
                                <p>credentials.json ファイルにホスト名 (サーバー名) に関する正しい認証資格情報が含まれていることを確認してください。</p>
                                <p>詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" target="_blank" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"We don't have credentials of all connections in tfl/tflx file.The following connection(s) were not found: &lt;hostname of inputConnections&gt; (tfl/tflx ファイルにすべての接続の認証資格情報がありません。次の接続が見つかりませんでした: &lt;入力接続のホスト名&gt;)"</td>
                            <td>認証資格情報.json ファイルで、エラー メッセージで示されたホスト名 (サーバー名) の認証資格情報が欠落しているか、正しくありません。</td>
                            <td>
                                <p>credentials.json ファイルに、エラー メッセージで示されたホスト名 (サーバー名) に関する正しい認証資格情報が含まれていることを確認してください。</p>
                                <p>詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Error signing in server &lt;serverUrl&gt; as a user &lt;userName&gt;.Please check the credentials. (サーバー &lt;サーバー URL&gt; にユーザー &lt;ユーザー名&gt; としてサインインする際のエラー。認証資格情報を確認してください。)"</td>
                            <td>credentials.json ファイル内にある Tableau Server 用の認証資格情報が正しくありません。</td>
                            <td>
                                <p>credentials.json ファイルに出力接続用の正しい認証資格情報と要素がすべて含まれていることを確認してください。</p>
                                <p>詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Could not sign in successfully as &lt;userName&gt; to server &lt;serverUrl&gt;(&lt;contentUrl&gt;) (&lt;ユーザー名&gt; としてサーバー &lt;サーバー URL&gt;(&lt;コンテンツ URL&gt;) に正しくサインインできませんでした)"</td>
                            <td>credentials.json ファイル内にある Tableau Server 用の認証資格情報が正しくありません。</td>
                            <td>
                                <p>credentials.json ファイルに出力接続用の正しい認証資格情報と要素がすべて含まれていることを確認してください。</p>
                                <p>詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"We don't have credentials for Tableau Server to publish extract for one or more output nodes in tfl/tflx file. (Tableau Server が 1 つ以上の出力ノード用に抽出をパブリッシュするための認証資格情報が tfl/tflx ファイルにありません。)"</td>
                            <td>credentials.json ファイルがコマンド ライン引数として渡されなかったか、このファイルで出力接続用の認証資格情報が欠落しています。</td>
                            <td>
                                <p>credentials.json ファイルへのパスがコマンド ラインに含まれていることと、credentials.json ファイルに出力接続用の正しい認証資格情報と要素がすべて含まれていることを確認してください。</p>
                                <p>詳細と例については、<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm" class="xref">コマンド ラインからフロー出力ファイルを更新</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Loom rest api server not started (Loom REST API サーバーが起動していません)"</td>
                            <td>インストールまたは環境のセットアップが正しくありません。</td>
                            <td>
                                <p>Tableau Prep Builder が正しくインストールされていることと、コマンドを管理者として実行していることを確認してください。</p>
                                <p>Tableau Prep Builder のインストール方法についての詳細は、<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm" target="_blank">「ユーザー インターフェースから Tableau Desktop または Tableau Prep Builder をインストールします」</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>"Error.Flow file does not exist. (エラー。フロー ファイルが存在しません。)"</td>
                            <td>フロー ファイルへのパスが正しくありません。</td>
                            <td>フロー ファイルへの正しいパスがコマンド ラインに含まれていることを確認してください。</td>
                        </tr>
                        <tr>
                            <td>"Error.Connections file does not exist. (エラー。接続ファイルが存在しません。)"</td>
                            <td>credentials.json ファイルへのパスが正しくありません。</td>
                            <td>credentials.json ファイルへの正しいパスがコマンド ラインに含まれていることを確認してください。</td>
                        </tr>
                        <tr>
                            <td>"Could not find match for &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt; (&lt;mapr01:5181&gt;、&lt;mapr02:5181&gt;、&lt;mapr03:5181&gt; と一致するものが見つかりませんでした。)"</td>
                            <td>ZooKeeper を使用して Apache Drill に接続している場合は、特定のポート ID を指定する必要があります。</td>
                            <td>入力の認証資格情報として "port: 31010" を指定した credentials.json ファイルをコマンド ラインに含めてください。</td>
                        </tr>
                    </tbody>
                </table>

## Tableau Prep の一般的なエラー

次の表に、Tableau Prep の使用時に発生する可能性のある一般的なエラーと、その解決策を示します。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>エラー</th>
                            <th>原因</th>
                            <th>修正方法</th>
                            <th>ナレッジ アーティクル</th>
                        </tr>
                        <tr>
                            <td>Tableau Server に接続できません。サーバーが実行中であることと、URL が正しいことを確認してください。<code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td>
                            <td>プロキシまたはファイアウォールが原因で、Tableau Prep Builder の埋め込みブラウザーが Tableau Cloud ログイン ハンドシェイクを完了できません。</td>
                            <td>
                                <p>IT 部門と協力して、プロキシ経由で Tableau Cloud の URL を許可リストに登録します。</p>
                                <p>Tableau Prep Builder 内でサインアウトしてから、再度サインインします。</p>
                                <p>自動プロキシ構成スクリプトが導入されている場合は、認証資格情報を要求せずに認証が処理されることを確認します。</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment??lang=ja-jp" target="_blank">認証が必要なプロキシ環境で、Tableau Prep Builder から Tableau Online にサインインできない</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>必要な SSL 証明書がないか、[serverhostname] の Tableau Server 証明書と一致しない可能性があります。</p>
                                <p>サーバーでフローを実行すると、「Unable to find requested certificate path for flow ID」と表示されることもあります。</p>
                            </td>
                            <td>Tableau Server に SSL 証明書チェーン ファイルがないか、Tableau Prep Builder を実行しているマシンにチェーン ファイルがインストールされていません。場合によっては、互換性のない TLS ポリシーを使用している AWS ロード バランサーが原因で問題が発生します。</td>
                            <td>
                                <p>SSL 証明書のチェーン ファイルが Tableau Server にアップロードされていることを確認してください。</p>
                                <p>Prep Builder を実行しているマシンに証明書をインストールします (ダブルクリックして [証明書のインストール] を選択したときに "The file is invalid for use as the following: Security Certificate" というエラーが返された場合は、証明書ファイル自体の形式が正しくない可能性があります)。IT 部門と連携し、有効なチェーン ファイルをエクスポートします。</p>
                                <p>AWS ロードバランサーの背後にある場合は、ポリシーを「ELBSecurityPolicy-TLS-1-2-2017-01」にダウングレードします。</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=ja-jp" target="_blank">エラー - 必要な SSL 証明書が見つからないか、Tableau Server 証明書と一致しない可能性があります - Tableau Prep からサインインしています</a>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Tableau Prep Builder は、基盤となるプロセスが予期せず停止したため、実行を停止しました。問題が解決しない場合は、製品を再インストールしてください。</p>
                            </td>
                            <td>
                                <p>これは、VPN/ネットワーク設定 (Cato Network VPN が localhost 通信をブロックしている状態で確認済み)、ウイルス対策の干渉、または特定の.tfl ファイルを開いたときのポート ファイルの破損など、複数の要因によって引き起こされる可能性があります。</p>
                                <p><b>注</b>: Tableau Prep Builder は、Tableau Server ノードにインストールしないでください。これはこのエラーの既知の原因です。</p>
                            </td>
                            <td>
                                <p>再インストールし、AV 除外を確認し、localhost IPv4/IPv6 通信を検証します。</p>
                                <p>VPN 固有の問題である場合は、別の VPN でテストして問題を切り分けます。ネットワーク チームに連絡して localhost のブロックを確認してください。</p>
                                <p>特定の .tfl ファイルに関連付けられている場合は、Prep のログと IPS ダンプを収集して、tabminerva プロセスのクラッシュを調査します</p>
                                <p>Tableau Prep Builder が Tableau Server のどのノードにもインストールされていないことを確認します。</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=ja-jp" target="_blank">エラー: Tableau Prep の起動時に基盤となるプロセスが予期せず停止したため、Tableau Prep の実行が停止されました</a>
                            </td>
                        </tr>
                        <tr>
                            <td>AqlProcessor evaluation failed: Canceled" — ピボット ステップの後にフローが失敗する</td>
                            <td>ピボット ステップの後にピボットした列の値を変更する場合の既知の問題。</td>
                            <td>
                                <p>注: この修正は 2022.2 以降のバージョンに適用されます。</p>
                                <p>修正プログラムが適用されるバージョンにアップグレードしてください。</p>
                                <p>古いバージョンでの回避策として、ピボットのダウンストリームのステップでは、ピボット処理された列の値を変更しないようにします。</p>
                            </td>
                            <td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=ja-jp" target="_blank">Error: System error - An error occurred while communicating with data source (LoomDataSource) は、ピボット ステップの後にピボットされた列の値を変更すると発生します</a>
                            </td>
                        </tr>
                        <tr>
                            <td>このフローを実行するには、現在割り当てられているメモリよりも多くのメモリが必要です。データをフィルターするか、フローを小さく分割することを検討してください。</td>
                            <td>フローのサイズまたは複雑さが原因で、Tableau Cloud でフロー ジョブを完了するために利用できるメモリよりも多くのメモリが必要になります。</td>
                            <td>
                                <p>フローを簡略化します。未使用のフィールドを削除する、フィルターを適用する、結合の前にフィルターや集計を移動するなどして、テーブルを縮小してみてください。</p>
                                <p>フローをより小さいフローに分割し、フローの出力を最終フローの入力として使用してみてください。</p>
                                <p>その他のアイデアについては、<a href="https://www.tableau.com/blog/best-practices-authoring-data-preparation-flow" target="_blank">「データ準備フローのパフォーマンスを向上させるためのベスト プラクティス」</a>を参照してください。</p>
                            </td>
                            <td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">フローの実行時にエラー「Cannot allocate ###### bytes of memory: The 'global memory limit' limit of ###### bytes was exceeded」が表示される</a>
                            </td>
                        </tr>
                        <tr>
                            <td>「データ ソースをパブリッシュできません」 — フローは、ローカルで実行する場合や .hyper ファイルに出力する場合は正常に実行されますが、Tableau Cloud にパブリッシュする際には失敗します。</td>
                            <td>一時ファイルのサイズが Tableau Cloud の制限を超えているため、フローが失敗します。また、メモリ関連の SQL エラー (大規模な JOIN 操作など) でフローが失敗し、そのエラーがローカルでは発生せず Tableau Cloud でのみ発生する場合にも見られます。</td>
                            <td>
                                <p>出力をローカルの .hyper ファイルに切り替えて、問題がクラウド固有のものであることを確認してください。</p>
                                <p>フローの複雑さを軽減するか、フローを小さなフローに分割するか、未使用の列を削除するか、ライブ接続を使用します。</p>
                            </td>
                            <td>N/A</td>
                        </tr>
                        <tr>
                            <td>Windows で Prep Builder が開かず、デバッグ ログに相対一時フォルダー パスに関連するエラーが表示されます。</td>
                            <td>
                                <p>Windows TEMP 環境変数が相対パス (例: <code>%USERPROFILE%\AppData\Local\Temp</code>) に設定されているか、重複するパス エントリが含まれています。</p>
                                <p>Tableau Prep Builder には絶対パスが必要です。</p>
                            </td>
                            <td>
                                <p>Windows TEMP 環境変数が絶対パス (例: <code>C:\Users[username]\AppData\Local\Temp</code>) に設定されていることを確認します。</p>
                                <p>TEMP 変数から重複エントリを削除します。</p>
                            </td>
                            <td>N/A</td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事