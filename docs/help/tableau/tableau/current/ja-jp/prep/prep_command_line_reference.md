---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78c55da728e9760550a42a324a41e4cc2ab4b5fbfc16e2e62662615e186a77c3
title: Tableau Prep コマンド ライン リファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_command_line_reference.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_command_line_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc12ebabfe6a3c93ff7bff5610ae60ab92af063b26c51ed04c6d8147edb6c32e
description: Reference for interacting with Tableau Prep through the command line.
---
[メイン コンテンツに進む](#main-content)

# Tableau Prep コマンド ライン リファレンス

Tableau Prep の操作は、メイン アプリケーション (Tableau Prep.exe) またはコマンド ライン インターフェイス (tableau-prep-cli.bat ) でコマンド ラインを実行して行うことができます。

- Tableau Prep.exe: アプリケーションの初期化方法を構成するために使用します。たとえば、インストール、有効化、ライセンス発行、ユーザー データ ディレクトリの設定、または Electron シェルのトラブルシューティングなどです。
- Tableau-prep-cli.bat: フローの実行に使用します。たとえば、認証資格情報やパラメーターを渡したり、ビジュアル インターフェイスを開かずにデータ出力を更新したりします。

このドキュメントでは、Tableau Prep でサポートされ、ユーザーが使用できるすべてのコマンド ライン構文オプションについて、使用可能なユーティリティごとに分けて説明します。

Tableau の開発者およびサポート担当者が使用する、サポート対象のその他のコマンド ライン構文は、このドキュメントには含まれていません。

## Tableau Prep のアプリ

以下のアクションは、Tableau Prep.exe アプリケーションのコマンド ラインから実行できます。

### インストール

管理者は、コンピューターのコマンド ラインからインストーラーの .exe ファイルを実行して、Tableau Prep をインストールします。詳細については、「[コマンド ラインからのインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm)」を参照してください。

**注:** このオプションは、Windows でのみ使用できます。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col style="width: 875px;">
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>tableau_&lt;product_installer_name&gt;.exe /option1 /option2 PROPERTY1 PROPERTY2</code>
                            </td>
                            <td>
                                <p>管理者は、.exe ファイルが格納されているディレクトリからコマンドを実行するか、コンピューターの .exe ファイルへの完全パスを指定する必要があります。共有ディレクトリからは実行しないでください。サポートされているインストーラーのオプションの一覧については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_cli_ref.htm#installer-options" target="_blank">インストーラーのオプション</a>」を参照してください。サポートされているインストーラーのプロパティの一覧については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_cli_ref.htm#installer-properties" target="_blank">インストーラーのプロパティ</a>」を参照してください。</p>
                                <ul>
                                    <li>
                                        <p><code>tableau_&lt;product_installer_name&gt;.exe</code> は、インストールしようとしている製品およびバージョンに対応する Tableau インストーラーです。</p>
                                    </li>
                                    <li>
                                        <p><code>option1, option2</code> などは、インストール プロセスをどのように実行するかを指定するものです。</p>
                                    </li>
                                    <li>
                                        <p><code>PROPERTY1, PROPERTY2</code> などは、インストール プロセス中にインストーラーが行う構成設定を指定します。</p>
                                    </li>
                                </ul>
                                <p>例:</p>
                                <p><code>tableauPrepBuilder-64bit-2026-2-0.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"</code>
                                </p>
                                <p>このコマンドは、Tableau バージョン 2026.2 を静音モードでインストールします (プロンプト、UI、またはライセンス ダイアログは表示されません)。再起動せずにインストールを完了し、エンドユーザー ライセンス契約 (EULA) に同意し、エラー報告と利用状況レポートをオフに設定します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 有効化、ライセンス、登録

これらのコマンドを使用してライセンスを確認し、インストール中またはインストール後に製品を有効化し、製品を登録します。詳細については、「[Tableau Desktop および Tableau Prep Builder を有効化する](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#activate-tableau-desktop-and-tableau-prep-builder)」を参照してください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>--activate &lt;key&gt;</code>
                            </td>
                            <td>
                                <p>提供されたプロダクト キーを使用して製品を有効化します。成功するとコード 0 で終了します。成功しなかった場合は、エラー・コードで終了します。シングル ダッシュ (-activate) も使用できます。</p>
                                <p>インストール時にこの製品を有効化するには、インストーラー オプション ACTIVATE_KEY "&lt;key&gt;" を含む単一のコマンド ラインを追加して、プロダクト キーを引用符で囲んで入力します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--register </code>
                            </td>
                            <td>
                                <p>製品を登録します。シングル ダッシュ (-register) も使用できます。コマンド ラインから Tableau を登録するには、 および Tableau Prep Builder を実行する各コンピューターでレジストリ (Windows) またはプロパティ リスト (Mac) の値を事前に入力しておく必要があります。</p>
                                <p>Windows の場合、インストーラー オプション REGISTER="1" を含む単一のコマンド ラインを追加することで、インストール時に製品を登録できます。</p>
                                <p>詳細については、「<a href="https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#register-tableau-desktop-and-tableau-prep-builder" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> および Tableau Prep Builder の登録</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--check-license </code>
                            </td>
                            <td>ライセンスがない場合は、有効化 UI を表示します。</td>
                        </tr>
                        <tr>
                            <td><code>--refresh</code>
                            </td>
                            <td>
                                <p>現在のメンテナンス期間の有効期限日にライセンスを更新し、有効期限に関するメッセージを停止します。成功するとコード 0 で終了します。シングル ダッシュ (-refresh) も使用できます。</p>
                                <p><b>Windows</b>: <code>--refresh</code> オプションとプロダクト キーを使用して、tableau.exe を実行します。</p>
                                <p><b>MacOS</b>: /Applications パスの Tableau オブジェクトで、<code>-refresh</code> オプションを実行します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--return &lt;key&gt;</code>
                            </td>
                            <td>
                                <p>付属のプロダクト キーを無効化し、再利用できるようにしておきます。シングル ダッシュ (-return) も使用できます。</p>
                                <p><b>Windows</b>: <code>-return</code> オプションとプロダクト キーを使用して、tableau.exe を実行します。</p>
                                <p><b>MacOS</b>: /Applications パスの Tableau オブジェクトで、<code>-return</code> オプションを実行します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 構成とストレージ

これらのコマンドを使用して、ファイル設定とリポジトリの場所を構成します。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>--settings-file &lt;file location&gt;</code>
                            </td>
                            <td>
                                <p>指定されたファイルからアプリケーションの構成設定を読み込みます。すべてのユーザーが使用するグローバル プロキシ サーバー構成や、フローに使用する特定のデータベース構成がある場合など、階層化された構成に対応できるように複数回指定できます。</p>
                                <p>.json ファイルの例:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"prod-db-server.company.com",
	"username":"service_account_admin",
	"password":"secure_password_123"
	}
 ]
}</pre>
                                <p>コマンドの入力例:</p>
                                <p><b>Windows</b>: <code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --settings-file "C:\ProgramData\Tableau\global-proxy-config.json" --settings-file  "C:\Users\jsmith\AppData\Roaming\Tableau\db-config.json"</code></p>
                                <p><b>MacOS</b><code>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --settings-file "/Library/Tableau/global-proxy-config.json" --settings-file "/Users/jsmith/Library/Application Support/Tableau/db-config.json"</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--repository-location &lt;file path&gt; </code>
                            </td>
                            <td>
                                <p>リポジトリ ディレクトリを設定します。既定では、Tableau Prep はインストールの際に、ドキュメント フォルダー内にマイ Tableau Prep リポジトリというフォルダーを作成します。このフォルダーには、フロー、データ ソース、接続、ログ ファイル、一時キャッシュのフォルダーが含まれています。サーバー環境または自動化環境では、このコマンドを使用して代替リポジトリの場所を指定し、そこにフロー実行を指し示すことができます。</p>
                                <p>例:</p>
                                <p><b>Windows</b>: "<code>C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --repository-location "D:\Tableau_Data\My_Prep_Repo"</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --repository-location "/Users/jsmith/Documents/My Tableau Prep Repository"</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--user-data-directory &lt;location&gt;</code>
                            </td>
                            <td>
                                <p>Electron アプリケーションデータの保存に使用されるディレクトリ。</p>
                                <p><code>--repository-location</code> はビジネス アセット (ログとデータ) を管理し、<code>--user-data-directory</code> はアプリケーションの内部エンジンを管理します。</p>
                                <p>管理者は、複数のプロセスでアプリケーションの状態を分離する必要がある同時実行性の高い環境で Tableau Prep Builder を実行している場合、またはヘッドレス サーバーで永続的なセッション ロック エラーのトラブルシューティングを行う場合に、このフラグを使用します。</p>
                                <p class="note"><b>注</b>: このコマンドを実行すると、 <code>--user-data-directory</code>で指定したフォルダーが自動的に作成されます。ただし、スクリプトを実行するユーザー アカウントには、その親ディレクトリに対する「書き込み」パーミッションが必要です。</p>
                                <p>例:</p>
                                <p><b>Windows</b>: <code> "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --user-data-directory "D:\Tableau_Data\Prep_AppData"</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --user-data-directory "/Users/jsmith/Library/Application Support/Tableau Prep"</code></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ファイルを開く

これらのコマンドを使用して .tfl および .tflx Tableau Prep フロー ファイルを開きます。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>--tfl&lt;file&gt;</code>
                            </td>
                            <td>
                                <p>指定した .tfl フロー ファイルを開きます。ファイル パスにスペースが含まれる場合は、二重引用符を使用します。</p>
                                <p>例:</p>
                                <p><b>Windows</b>: "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" -tfl "C:\Users\jsmith\Documents\My Flows\Clean_Sales_Data.tfl"</p>
                                <p><b>MacOS</b>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder -tfl "/Users/jsmith/Documents/My Flows/Clean_Sales_Data.tfl"</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>--tflx&lt;file&gt; </code>
                            </td>
                            <td>
                                <p>指定された .tflx パッケージド フロー ファイルを開きます。</p>
                                <p>例:</p>
                                <p><b>Windows</b>:<code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --tflx "C:\Users\jsmith\Desktop\Quarterly_Report.tflx"</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --tflx "/Users/jsmith/Desktop/Quarterly_Report.tflx"</code></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Prep のコマンド ライン アプリケーション

次のコマンドは、Tableau Prep コマンド ライン インターフェイス (tableau-prep-cli.bat) を使用して実行できます。

### フロー出力の更新

このオプションを使用して、コマンド ラインからフローを実行し、フロー出力を更新します。この方法では、一度に 1 つのフローのみを実行できます。詳細と制限事項については、「[コマンド ラインからフロー出力ファイルを更新](https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm)」を参照してください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>-c, --connections &lt;path&gt;</code>
                            </td>
                            <td>
                                <p>データ ソースおよびサーバーの認証資格情報を含む.json ファイルへのパス。</p>
                                <p>リモート接続がある場合、Tableau Prep Builder は、フロー ファイルと認証資格情報の .json ファイルからの情報を使用してフローを実行します。詳細については、「<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">認証資格情報 .json ファイルの要件</a>」を参照してください。</p>
                                <p>Snowflake データベースに接続する場合は、ロール、ウェアハウス、場合によっては OAuth トークンや外部ブラウザー認証などの特定のパラメーターを必ず含めるようにしてください。</p>
                                <p>.Json 設定ファイルの例 - Snowflake:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"company_account.snowflakecomputing.com",
	"username":"SVC_TABLEAU_PREP",
	"password":"EncryptedPassword123",
	"attributes":{
	 "warehouse": "DATA_LOAD_WH",
	 "role": "TRANSFORM_ROLE"
	}
  }
 ]
}						</pre>
                                <p>例:</p>
                                <p><b>Windows</b>:<code> "\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"</code></p>
                                <p><b>MacOS</b>:<code> /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>- p,  - - parameters</code>
                            </td>
                            <td>
                                <p>フローの既定のパラメーター値をオーバーライドする.json ファイルへのパス。これは、credentials.json ファイルとは別のファイルであり、パラメーター名と値が含まれています。</p>
                                <p>詳細については、「<a href="https://help.tableau.com/current/prep/ja-jp/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">認証資格情報 .json ファイルの要件</a>」に記載されている「パラメーター値を含むフローの実行」を参照してください。</p>
                                <p>例:</p>
                                <p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-t,--tflFile &lt;file path&gt;</code>
                            </td>
                            <td>Tableau Prep フロー ファイルへのパス。</td>
                        </tr>
                        <tr>
                            <td><code>-inc, --incrementalRefresh </code>
                            </td>
                            <td>
                                <p>サーバーでフローの実行をスケジュールするための Tableau Prep Conductor を有効にしていない場合は、コマンド ラインから増分更新を使用してフローを実行できます。詳細については、「増分更新を有効にしてフローを実行する」を参照してください。</p>
                                <p>例:</p>
                                <p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl</code></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### その他のコマンド

これらのコマンドを使用して、Tableau Prep のバージョンを出力したり、デバッグ モードをオンにしてフロー プロセスをデバッグしたり、SSL 検証を無効にしたりすることができます。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 276px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>構文</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td><code>--version</code>
                            </td>
                            <td>現在のバージョンの Tableau Prep Builder CLI を出力し、プロセスを直ちに終了します。</td>
                        </tr>
                        <tr>
                            <td><code>-d, --debug </code>
                            </td>
                            <td>
                                <p>デバッグ モードを有効にします。リポジトリ フォルダーに詳細なログを生成して、トラブルシューティングを行います。ログ ファイルは次の場所に保管されます: マイ Tableau Prep Builder リポジトリ\Command Line Repository\Logs</p>
                                <p>例:</p>
                                <p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --debug -t "[your flow file name].tfl"</code></p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --debug -t “[your flow file name]”.tfl</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-dsv, --disableSslValidation </code>
                            </td>
                            <td>
                                <p>SSL 証明書の検証を無効にします (特定の内部サーバー環境で役立ちます)。このオプションを MacOS で実行すると、キーチェーンのユーザーとパスワードの入力を求めるダイアログが表示されることがあります。</p>
                                <p>Tableau Prep Builder バージョン 2019.3.2 以降では、次のような追加パラメーターを渡してこのキーチェーン ダイアログを無効にすることができます。</p>
                                <p>例:</p>
                                <p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-h, --help</code>
                            </td>
                            <td>
                                <p>コマンドライン オプションのヘルプ メニューを表示します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>