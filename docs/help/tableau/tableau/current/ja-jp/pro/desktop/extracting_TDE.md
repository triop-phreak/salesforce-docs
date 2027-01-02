---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3028a3f3f5f7ae4be476e308aecd476c56aa418c41b1b1b016cbb18a26aab87
title: Tableau データ抽出コマンド ライン ユーティリティ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/extracting_TDE.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/extracting_TDE.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3deea59029429018aa1c7770410d03fbbd308b859ec9803a1cd93b37a32872dc
description: Automate extract refresh tasks using the Tableau Data Extract Command-Line Utility.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ抽出コマンド ライン ユーティリティ

Tableau データ抽出コマンド ライン ユーティリティを使用すると、抽出更新タスクを自動化できます。これは Tableau Desktop に付属のコマンド ライン ユーティリティです。これを使用することで、パブリッシュされた抽出データ ソースを更新したり、データをファイルからデータ ソースに追加したりできます。

Tableau データ抽出コマンドライン ユーティリティの使用要件には、次のような条件が含まれています。

- Windows 上の Tableau Desktop で使用でき、Windows システムでのみ実行可能です。
- Tableau Desktop のトライアル版では使用できません。
- OAuth を使用しない抽出データ ソースに使用できます。
- 単一接続データ ソースの更新にのみ使用できます。マルチ接続データ ソースには使用できません。

**2022 年 10 月に非推奨:** このユーティリティは、Tableau Cloud の [多要素認証](https://help.tableau.com/current/online/ja-jp/to_security_mfa.htm)要件により、以降のリリースでは使用できません。Tableau Cloud から直接アクセスできないデータ ソースまたは仮想接続データを更新するには、代わりに Tableau Bridge を使用します。詳細については、[「Bridge 更新スケジュールの設定」](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm)を参照してください。  
  
スクリプトを使用して更新ジョブを開始するには、tabcmd [refreshextracts](https://help.tableau.com/current/server/ja-jp/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) または REST API [抽出更新タスクの実行](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task)を使用します。

## ユーティリティの実行

1. 管理者としてコマンド プロンプトを開き、Tableau Desktop の bin ディレクトリに移動します。例:
    
    `cd C:\Program Files\Tableau\Tableau 2022.4\bin`
2. 以下の表で説明するパラメーターを追加して、次のいずれかのコマンドを使用します。
    
    - `tableau refreshextract`
    - `tableau addfiletoextract`

**注:** ユーティリティを実行する場合は、コマンド ラインまたはスクリプトで、`tableau.exe`ではなく、必ず `tableau` を指定します。

**注:** トラブルシューティングを行うには、\\マイ Tableau リポジトリ\\Logs フォルダー内にある tableaucom.txt ファイルでログを確認します。

**注**: マルチサイト環境では、コマンドを適用するサイトを指定します。

## tableau refreshextract コマンドの構文およびパラメーター

Tableau Server または Tableau Cloud の抽出を更新するには、`tableau refreshextract` を使用します。抽出を更新すると、前の更新以降、データ ソースに加えられた変更によって既存の抽出が更新されます。

このコマンドのヘルプを参照するには、Windows コマンド プロンプトで次のコマンドを入力します。

`tableau help refreshextract`

### パラメーターの使用

- すべてのオプションにはダブル ハイフンを使用する完全形式があります (`--server` など)。
- また、シングル ハイフンを使用する短い形式を持つオプションもあります (`-s` など)。
- オプションの値に空白が含まれる場合は、引用符で囲みます。
- 更新されるソースは、抽出 (`.hyper`) ではなく元のデータ ソースである必要があります。

### tableau refreshextract コマンド オプション

<table>
                    <colgroup><col style="width: 25%;">
                    <col style="width: 30%;">
                    <col style="width: 45%;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>短い形式</b>
                            </td>
                            <td><b>完全形式</b>
                            </td>
                            <td><b>説明</b>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--source-username &lt;user name&gt;</code>
                            </td>
                            <td>
                                <p>データ ソース接続に対する有効なユーザー名。</p>
                                <p>このオプションは <code>--source-password</code> と共に使用するか、</p>
                                <p><code>--original-file</code> をユーザー名およびパスワード オプションの代わりに使用します。</p>
                                <p class="note"><b>注</b>: データ ソースが埋め込み認証資格情報を使用してパブリッシュされた場合あっても、パブリッシュされた抽出を更新する時にユーザー名とパスワードを提供する必要があります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--source-password "&lt;password&gt;"</code>
                            </td>
                            <td>
                                <p>データ ソース ユーザーのパスワード。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td>
                                <p><code>--original-file &lt;path and file name&gt;</code>
                                </p>
                                <p>または</p>
                                <p><code>--original-file&nbsp;&lt;path and folder name&gt;</code>
                                </p>
                            </td>
                            <td>
                                <p>サーバー上でリフレッシュされるデータ ソースのパスおよびファイル名。例: <code>--original-file c:\folder\file.csv</code></p>
                                <p>マルチファイル データ ソースを更新するには、データ ファイルを含むフォルダーへのパスを渡します。例: <code>--original-file c:\folder</code>。</p>
                                <p>ファイルがネットワーク共有上にある場合は、パスに UNC 形式を使用します。<code>\\server\path\filename.csv</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--force-full-refresh</code>
                            </td>
                            <td>
                                <p>データ ソースが増分更新されるよう設定されている場合、このオプションを使用して完全な抽出の更新を強制的に実行します。このオプションを含ませない場合は、増分更新が実行されます。増分更新をサポートしていないデータ ソースもあります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-s &lt;server http address&gt;</code>
                            </td>
                            <td><code>--server  &lt;URL&gt;</code>
                            </td>
                            <td>
                                <p>データがパブリッシュされる Tableau Server の URL。</p>
                                <p>Tableau Cloud の場合、<code>https://online.tableau.com</code> と指定します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-t &lt;site id&gt;</code>
                            </td>
                            <td><code>--site &lt;siteid&gt;</code>
                            </td>
                            <td>
                                <p>複数サイト環境では、コマンドが適用されるサイトを指定します。Tableau Cloud では、ユーザー名が複数のサイトに関係している場合にこの引数を使用します。Tableau Server では、サイトを指定しない場合、既定サイトが使用されます。</p>
                                <p>サイト ID はサイト名とは無関係であり、ブラウザーでサイトを表示する際に URL に表示されます。たとえば、Tableau Cloud にサインインした後に表示されるページの URL が次の場合、</p><pre xml:space="preserve">https://online.tableau.com/t/vernazza/views</pre>
                                <p>サイト ID は<i>vernazza</i> です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--datasource &lt;datasource&gt;</code>
                            </td>
                            <td>
                                <p>Tableau Server または Tableau Cloud にパブリッシュされているデータ ソースの名前。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--project &lt;projectname&gt;</code>
                            </td>
                            <td>
                                <p>データ ソースが属するプロジェクト。このオプションを含めない場合、既定のプロジェクトが使用されます。</p>
                                <p>指定するプロジェクトがプロジェクト階層内でネストされている子プロジェクトの場合、このパラメーターを <code>--parent-project-path</code> パラメーターとともに使用する必要があります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--parent-project-path path/to/project</code>
                            </td>
                            <td>
                                <p>データ ソースのパブリッシュ先のプロジェクトがプロジェクト階層の最上位レベルにない場合、このパラメーターを <code>--project</code> パラメーターとともに使用し、ネストされたプロジェクトのパスを指定します。</p>
                                <p>階層でプロジェクト レベルを区切るには、フォワード スラッシュ文字&nbsp;(<code>/</code>) を使用します。プロジェクト名にフォワード スラッシュ文字またはバック スラッシュ文字が入るインスタンスを避けるには、バックスラッシュ (<code>\</code>) を使用します。</p>
                                <p>たとえば、最上位レベルのマーケティングで、プロジェクト Social、プロジェクト名が Sandbox の場合は次のとおりです。</p>
                                <p><code>--project Sandbox --parent-project-path Marketing/Social</code>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-u &lt;user name&gt;</code>
                            </td>
                            <td><code>--username &lt;username&gt;</code>
                            </td>
                            <td>
                                <p>Tableau Server または Tableau Cloud の有効なユーザー。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-p "&lt;password&gt;"</code>
                            </td>
                            <td><code>--password  "&lt;password&gt;"</code>
                            </td>
                            <td>
                                <p>Tableau Server または Tableau Cloud の特定のユーザーのパスワード。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--proxy-username &lt;username&gt;</code>
                            </td>
                            <td>
                                <p>プロキシ サーバー用のユーザー名。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td><code>--proxy-password "&lt;password&gt;"</code>
                            </td>
                            <td>
                                <p>プロキシ サーバーのパスワード。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>-c "&lt;path and file name&gt;"</code>
                            </td>
                            <td><code>--config-file  "&lt;path and file name&gt;"</code>
                            </td>
                            <td>
                                <p>コマンドの構成オプションを含むファイルのパスとファイル名情報。パスは常に二重引用符で囲みます。詳細については、後述の<a href="#Using" class="xref">構成ファイルの使用</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### tableau refreshextract コマンドの例

次のコマンドは、オンプレミスの Tableau Server へパブリッシュされた CurrentYrOverYrStats という名前の抽出を更新します。このコマンドは次を指定します。

- Tableau Server の名前。
- サーバー ユーザー名およびパスワード。
- プロジェクト名。
- 更新するデータ ソースの名前およびデータ ソース ユーザー名とパスワード。

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username OurDatabaseSignIn --source-password "OurDatabasePassword"   `

次のコマンドは、Tableau Cloud へパブリッシュされた CurrentYrOverYrStats という名前の抽出を更新します。このコマンドは次を指定します。

- Tableau Cloud ユーザーおよびパスワード。
- Tableau Cloud サイトおよびプロジェクト名。
- ホストされているデータ ソースへサインインするためのデータ ソース、ユーザー名およびパスワード。この場合データ ソースは、クラウドベースのデータ ソース プロバイダー (たとえば、Salesforce.com など) によってホストされているデータ ソースです。

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username database_user@hosted_datasource_provider.com --source-password "db_password"`

ファイルベースのデータ ソースの抽出を更新するには、抽出を作成した元のファイルへのパスを提供します。ファイルがネットワーク共有上にある場合は、マッピングされたドライブの代わりに UNC 形式を使用します。

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --original-file "\\server\path\filename.csv"`

## tableau addfiletoextract の構文

Tableau Server または Tableau Cloud へパブリッシュされた抽出にファイルの内容を追加するには、`tableau addfiletoextract` を使用します。このコマンドを使用して 2 つのファイルを組み合わせます。

最後に行った変更が適用された既存の抽出の更新のみを行う場合は、代わりに `refreshextract` コマンドを使用します。既存の抽出を更新するために `addfiletoextract` を使用すると、代わりにデータが複製されます。

このコマンドのヘルプを参照するには、Windows コマンド プロンプトで次のコマンドを入力します。

`tableau help addfiletoextract`

すべてのオプションにはダブル ハイフンを使用する完全形式があります (`--server` など)。また、シングル ハイフンを使用する短い形式を持つオプションもあります (`-s` など)。オプションの値に空白が含まれる場合は、引用符で囲みます。

### tableau addfiletoextract コマンド オプション

<table>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>短い形式</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>完全形式</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>説明</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--file &lt;path and file name&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>追加するデータを含むデータ ファイルのパスとファイル名情報。このファイルは、Excel または Access 形式、Tableau データ抽出、または区切りテキスト ファイルの場合があります。ファイルをパスワードで保護することはできません。ファイルがネットワーク共有の場合は、UNC 形式を使用します。たとえば、<code>\\server\path\filename.csv</code></p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-s &lt;server http address&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--server  &lt;URL&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>データがパブリッシュされる Tableau Server の URL。</p>
                                <p>Tableau Cloud の場合、<code>https://online.tableau.com</code> と指定します。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-t &lt;site id&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--site &lt;site id&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>複数サイト環境では、コマンドが適用されるサイトを指定します。Tableau Cloud では、ユーザー名が複数のサイトに関係している場合、この引数を含める必要があります。Tableau Server では、サイトを指定しない場合、既定サイトが使用されます。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--datasource &lt;datasource&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau Server または Tableau Cloud にパブリッシュされているデータ ソースの名前。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--project &lt;projectname&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>データ ソースが属するプロジェクト。このオプションを含めない場合、既定のプロジェクトが使用されます。</p>
                                <p>指定するプロジェクトがプロジェクト階層内でネストされている子プロジェクトの場合、このパラメーターを <code>--parent-project-path</code> パラメーターとともに使用する必要があります。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--parent-project-path path/to/project</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>データ ソースのパブリッシュ先のプロジェクトがプロジェクト階層の最上位レベルにない場合、このパラメーターを <code>--project</code> パラメーターとともに使用し、ネストされたプロジェクトのパスを指定します。</p>
                                <p>階層でプロジェクト レベルを区切るには、フォワード スラッシュ文字&nbsp;(<code>/</code>) を使用します。プロジェクト名にフォワード スラッシュ文字またはバック スラッシュ文字が入るインスタンスを避けるには、バックスラッシュ (<code>\</code>) を使用します。</p>
                                <p>たとえば、最上位レベルのマーケティングで、プロジェクト Social、プロジェクト名が Sandbox の場合は次のとおりです。</p>
                                <p><code>--project Sandbox --parent-project-path Marketing/Social</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-u &lt;username&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--username &lt;username&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau Server または Tableau Cloud の有効なユーザー。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-p "&lt;password&gt;"</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--password  "&lt;password&gt;"</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau Server または Tableau Cloud の特定のユーザーのパスワード。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-username &lt;username&gt;</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>プロキシ サーバー用のユーザー名。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-password "&lt;password&gt;"</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>プロキシ サーバーのパスワード。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>-c "&lt;path and filename&gt;"</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>--config-file "&lt;path and filename&gt;"</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>コマンドの構成オプションを含むファイルのパスとファイル名情報。パスは常に二重引用符で囲みます。詳細については、後述の<a href="#Using" class="xref">構成ファイルの使用</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### tableau addfiletoextract コマンドの例

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user1\Documents\DataUploadFiles\AprMay.csv"`

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user2\Documents\DataUploadFiles\AprMay.csv"`

## 構成ファイルの使用

`tableau refreshextract` または `tableau addfiletoextract` のいずれかで使用することができる config (構成) ファイルを作成するために、ノートパッドや Text Edit などのプレーン テキスト エディターを使用することができます。構成ファイルは、同じデータ ソースを長時間定期的に更新することが予想される場合に役立ちます。コマンドを実行するたびに同じオプションを入力する代わりに、構成ファイルを指定します。構成ファイルは、コマンド ラインにユーザー名とパスワードを表示しないという利点もあります。

### 構成ファイルの作成

たとえば、config.txt という名前のファイルを作成し、Documents フォルダーに保存したとします。そして、ファイル内で次に示すようなパラメーター情報を含ませました。

Tableau Server にパブリッシュされた抽出の場合:

`server=https://our_server_name   username=OurServerSignIn   password=OurServerPwd   project=New Animations   datasource=CurrentYrOverYrStats`

ホストされているデータ ソースからの抽出で、Tableau Cloud にパブリッシュされ、**サーバー**が **https://online.tableau.com** の場合:

`server=https://online.tableau.com   site=vernazza   username=email@domain.com   password=OurPassword   project=New Animations   datasource=CurrentYrOverYrStats   source-username=database_user@hosted_datasource_provider.com   source-password=db_password`

### コマンド ラインからの構成ファイルの参照

構成ファイルを作成後、`tableau refreshextract` または `tableau addfiletoextract` コマンドを実行します。この際、コマンド ラインで使用する唯一のオプションとして構成ファイルを指定し、構成ファイルのパスを二重引用符で囲みます。構文は、次のとおりです。

`tableau refreshextract --config-file "<path>"`

たとえば、[構成ファイルの作成](#Create)セクションのサンプルで指定された抽出を更新するには、次のコマンドを実行します (Tableau Desktop の お使いのバージョンの bin ディレクトリで作業していることを確認してください)。

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --config-file "C:\Users\user1\Documents\config.txt"`

### 構成ファイルの構文の違い

構成ファイル内でオプションを指定する構文は、コマンド ラインで使用する構文とは次のような点において異なります。

- オプション名はダッシュやハイフンからは始まりません。
- オプション名とオプション値を区切るには、等号 (スペースなし) を使用します。
- スペースを含んでいる場合であっても(前に示したサンプル内の `project` オプションの場合など)、値の前後に引用符は必要ありません (または許可されていません)。

## Windows タスク スケジューラを使用した抽出更新

Windows タスク スケジューラを Tableau データ抽出コマンド ライン ユーティリティと共に使用すると、企業のファイアウォール内のTableau Desktopデータ ソースを自動で定期的に更新することができます。タスクが 1 日、1 週、または 1 月に 1 回、あるいは特定のシステム イベント後に発生するよう設定することができます。たとえば、コンピューター起動時にタスクを実行します。

詳細については、Microsoft TechNet ライブラリの[「タスク スケジューラの操作方法」](http://technet.microsoft.com/ja-jp/library/cc766428.aspx)ページを参照してください。