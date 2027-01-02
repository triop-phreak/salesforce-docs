---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 349f7d3d81a85d87612b8f2ec203ddc42eebb2f226fdcba580a96f5bbe0f9172
title: コマンド ラインを使用して RMT サーバーをインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acca7925f9f7d246f4c2ba855b3b2918c16f5f36c765033b0621b1f06aaae8ff
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# コマンド ラインを使用して RMT サーバーをインストール

Resource Monitoring Tool Server (RMT サーバー) は、ユーザーが操作する Web アプリケーションをホストします。また、エージェントからのデータを照合したり監視したりするバックグラウンド処理の多くを実行します。RMT サーバーは専用のハードウェアにインストールする必要があります。

このトピックでは、コマンド ラインを使用して RMT サーバーをインストールする手順について説明します。コマンド ライン インストールは、Windows オペレーティング システムと Linux オペレーティング システムの両方でサポートされています。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

**RMT サーバーをインストールするには、次の手順を実行します。**

1. **RMT サーバーのインストール:**
    
    1. rpm または .deb RMT サーバー インストーラーをダウンロードし、RMT サーバーのインストール先のマシンからアクセスできる場所に保存します。
    2. sudo アクセス権を持つユーザーとして RMT サーバーのインストール先のマシンにログインします。
    3. 次のコマンドを実行して、RMT サーバーをインストールします。そこでは、<version> が major-minor-maintenance として書式設定されます。
        
        CentOS を含む RHEL ライクなディストリビューションの場合:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Ubuntu ディストリビューションの場合:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    これにより、パッケージと、RabbitMQ、Erlang、PostgreSQL データベースを含む前提条件がインストールされます。PostgreSQL データベースは、Tableau Server から収集した利用状況データを保存するために使用されます。その後、RMT サーバーのインストールに進みます。
2. **RMT サーバーの初期化**
    
    RMT サーバーを初期化するときは、エンド ユーザー ライセンス契約 (EULA) に明示的に同意する必要があります。また、既定以外の構成を指定するオプションもあります。RMT サーバーを既定の構成で初期化するには、次のコマンドを実行します。
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    EULA は `/opt/tableau/tabrmt/master/docs` フォルダーにあります。
    
    バージョン 2023.1 より、RMT で使用するカスタム実行アカウントやその他の構成オプションを指定することができます。既定では、RMT は `rmt-master` というアカウントを作成し、そこで実行します。RMT サーバーが使用するカスタム実行アカウントを指定するには、初期化スクリプトの実行時に `--unprivileged-user` オプションを含めます。`initialize-rmt-master` スクリプトで使用可能なすべてのスイッチについては、「[RMT サーバー初期化スクリプトのオプション](https://help.tableau.com/current/server-linux/ja-jp/rmt-install-init-server-opts.htm#RMTServerInitOpts)」を参照してください。
3. **RMT サーバーの構成**
    1. 次のコマンドを `tabrmt-master` ユーザーとして実行します。
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        構成オプションは、コマンド プロンプトまたは構成ファイルから指定できます。オプションを指定しない場合、管理者パスワードを除く既定値が適用されます。管理者ユーザー名が \[admin\] に設定され、パスワードの入力を求められます。
        
        必須のパスワード パラメーターを含むコマンド例:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        次の表に、RMT サーバーの構成に使用される必須オプションと一般的に使用されるオプションを示します。構成オプションの完全なリストについては、「[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm)」を参照してください。
        
        **注:** HTTPS オプションを要求すると、RMT サーバーとユーザー間の通信を安全に行うことができます。通信に HTTPS が必要な場合は、これらの通信に使用する証明書のモードも選択する必要があります。以下の表に、さまざまなオプションを示します。これらのモードと証明書の詳細については、「[SSL 証明書のモードと要件](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-installation.htm#SSL-Linux)」を参照してください。
        
        <table class="simple-table">
                                            <colgroup><col>
                                            <col>
                                            <col>
                                            <col>
                                            </colgroup><thead>
                                                <tr>
                                                    <th>オプション</th>
                                                    <th>必須か?</th>
                                                    <th>
                                                        <p>既定</p>
                                                    </th>
                                                    <th>説明</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>admin-password</td>
                                                    <td>
                                                        <p>はい</p>
                                                        <p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>管理者ユーザーのパスワード</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-password-file</td>
                                                    <td>
                                                        <p>いいえ</p>
                                                        <p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>
                                                        <p>管理者ユーザーのパスワードが保存されているファイル</p>
                                                        <p class="note"><b>注:</b> <code>tabrmt-master</code> ユーザーはこのファイルへのアクセス権を持っている必要があります。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>admin-username</td>
                                                    <td>いいえ</td>
                                                    <td>admin</td>
                                                    <td>管理者ユーザーのユーザー名</td>
                                                </tr>
                                                <tr>
                                                    <td>http-port</td>
                                                    <td>いいえ</td>
                                                    <td>80</td>
                                                    <td>&nbsp;</td>
                                                </tr>
                                                <tr>
                                                    <td>require-https</td>
                                                    <td>いいえ</td>
                                                    <td>True</td>
                                                    <td>HTTP トラフィックを HTTPS にリダイレクトします。</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-mode</td>
                                                    <td>いいえ</td>
                                                    <td>
                                                        <p><b>"Default"</b>
                                                        </p>
                                                        <p>使用可能なオプション:</p>
                                                        <p>既定</p>
                                                        <p>ローカル</p>
                                                    </td>
                                                    <td>
                                                        <p>HTTPS 証明書に対して実行する証明書検索のタイプ</p>
                                                        <p><b>既定:</b> このモードでは、インストーラーによって提供される既定の自己署名証明書が使用されます。</p>
                                                        <p><b>Local:</b> このモードでは、<i>/var/opt/tableau/tabrmt/master/config</i> フォルダーにファイルベースの証明書を指定できます。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-name</td>
                                                    <td>
                                                        <p>いいえ</p>
                                                        <p>注: 指定しない場合、<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は自己署名証明書と共にインストールされ、HTTPS 通信にその証明書を使用します。</p>
                                                    </td>
                                                    <td>Null</td>
                                                    <td>ファイル拡張子のない HTTPS 証明書ファイルの名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password</td>
                                                    <td>いいえ</td>
                                                    <td>Null</td>
                                                    <td>HTTPS 証明書に使用するパスワード</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password-file</td>
                                                    <td>いいえ</td>
                                                    <td>Null</td>
                                                    <td>HTTPS 証明書に使用するパスワードを含むファイルへのパス</td>
                                                </tr>
                                            </tbody>
                                        </table>
4. **環境を作成する:**
    
    1. 次のコマンドを実行して、環境を作成します。
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        このコマンドで使用可能なオプションを使用して環境を構成します。考慮すべきいくつかの重要な構成オプションを次に示します。
        
        - Tableau Server の REST API と Tableau Server リポジトリの構成は、Tableau Server との通信に使用されます。Tableau Server リポジトリの構成はオプションですが、Tableau Server にアクセスするために推奨されている方法です。
        - RMT が Tableau Server リポジトリに接続するときにセキュリティで保護された暗号化接続を構成するオプションがあります。RMT と Tableau Server リポジトリ データベース間の SSL 接続を使用するには、SSL を使用するように Tableau Server を構成する必要があります。詳細については、[内部 Postgres 通信用に SSL を設定する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config_postgres.htm)を参照してください。
        
        次の表に、いくつかの一般的なオプションを示します。オプションの完全なリストについては、「[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm)」を参照してください。
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col style="width: 234px;">
                                            </colgroup><thead>
                                                <tr>
                                                    <th>オプション</th>
                                                    <th>必須か?</th>
                                                    <th>既定</th>
                                                    <th>説明</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>--name</td>
                                                    <td>あり</td>
                                                    <td>N/A</td>
                                                    <td>環境 の名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>--gateway-url</td>
                                                    <td>
                                                        <p>あり</p>
                                                        <p>&nbsp;</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>
                                                        <p>Tableau Server ゲートウェイへのアクセスに使用される URL。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--version</td>
                                                    <td>あり</td>
                                                    <td>N/A</td>
                                                    <td>この環境が監視する Tableau Server のバージョン。</td>
                                                </tr>
                                                <tr>
                                                    <td>--api-username</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server API への接続に使用されるアカウントのユーザー名。ユーザー アカウントは、すべての Tableau Server サイトにアクセスできる Tableau Server 管理者である必要があります。</td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password</td>
                                                    <td>
                                                        <p>なし</p>
                                                        <p>(Tableau API ユーザー名を指定する場合は、パスワードを指定するか、ファイル パスとパスワードを含むファイルを指定します)</p>
                                                    </td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>
                                                        <p>Tableau Server API への接続に使用される Tableau Server API ユーザー アカウントのパスワード。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password-file</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>ファイルへのパスと、Tableau Server API ユーザー アカウントのパスワードを含むファイルの名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-server</td>
                                                    <td>はい</td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>Tableau Server と共にインストールされている PostgreSQL データベースのサーバー名。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-port</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server リポジトリデータベースのポート番号。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-username</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Tableau Server リポジトリと共にインストールされている PostgreSQL データベースへの接続に使用するユーザー名。</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は、パフォーマンス上の理由から Tableau Server リポジトリ データベースに直接アクセスします。これが動作するには、<b>読み取り専用</b>データベース ユーザーのパスワード セットを使用してリポジトリへのアクセスを有効にする必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/perf_collect_server_repo.htm#Get" class="xref">Tableau Server リポジトリへのアクセスを有効にする</a>を参照してください。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Tableau Server と共にインストールされている PostgreSQL データベースへの接続に使用するユーザー アカウント のパスワード。</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は、パフォーマンス上の理由から Tableau Server リポジトリ データベースに直接アクセスします。これが動作するには、<b>読み取り専用</b>データベース ユーザーのパスワード セットを使用してリポジトリへのアクセスを有効にする必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/perf_collect_server_repo.htm#Get" class="xref">Tableau Server リポジトリへのアクセスを有効にする</a>を参照してください。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password-file</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server と共にインストールされている PostgreSQL データベースへの接続に使用するユーザー アカウントのパスワードが保存されているファイル名を含むパス。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-mode</td>
                                                    <td>
                                                        <p>なし</p>
                                                    </td>
                                                    <td>Prefer</td>
                                                    <td>
                                                        <p>Tableau Server リポジトリ SSL モード。</p>
                                                        <p><b>Prefer</b> は SSL を優先して、<b>Require</b> は SSL を必須として、Tableau リポジトリへの SSL接続を構成します。</p>
                                                        <p><b>Disable</b> は SSL を使用せずに、Tableau Server リポジトリへの接続を行います。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-thumbprint</td>
                                                    <td>
                                                        <p>なし</p>
                                                    </td>
                                                    <td>Null</td>
                                                    <td>Tableau Server によって生成された指紋を指定するか、<b>server.crt</b> ファイルを Resource Monitoring Tool のサーバー (RMT サーバー) マシンにコピーするかを選択できます。証明書ファイルをコピーする場合は、指紋を指定する必要はありません。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/ssl_config_direct_cx.htm" class="xref">クライアントからの直接接続を許可するよう Postgres SSL を構成する</a>を参照してください。</td>
                                                </tr>
                                            </tbody>
                                        </table>
    2. bootstrap ファイルをダウンロードし、Tableau Server ノードからアクセスできる場所に保存します。
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **オプションのステップ - SSD を使用しない場合のみ:** Resource Monitoring Tool は、既定で SSD 用に最適化されています。SSD ハードウェアを使用していない場合は、次のコマンドを実行します。
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**RMT サーバーをインストールするには、次の手順を実行します。**

1. **RMT サーバーのセットアップ プログラムを実行する:**
    
    1. RMT サーバーのインストーラーをダウンロードし、RMT サーバーをインストールするマシンからアクセスできる場所に保存します。
    2. 管理者としてコマンド プロンプトを開きます。
    3. RMT サーバー インストーラーを保存した場所に移動し、次のコマンドを使用して exe ファイルを実行します。
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **注:** /silent または /quiet スイッチを使用して、UI やプロンプトを表示せずに無人でセットアップを実行します。
        
        既定のインストール ディレクトリは、通常次のようになります。_C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_別のインストール場所を指定するには、次のコマンドを実行します。
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        すべてのインストール コマンドのプロパティとスイッチの完全なリストは、[以下のセクション](#Windows-install-switches)で参照できます。
    
    これにより、パッケージと、RabbitMQ、Erlang、PostgreSQL データベースを含む前提条件がインストールされます。PostgreSQL データベースは、Tableau Server から収集した利用状況データを保存するために使用されます。その後、RMT サーバーのインストールに進みます。
2. **RMT サーバーの構成**
    1. 次のコマンドを実行し、オプションを指定します。
        
        `rmtadmin master-setup [options]`
        
        構成オプションは、コマンド プロンプトまたは構成ファイルから指定できます。オプションを指定しない場合、管理者パスワードを除く既定値が適用されます。管理者ユーザー名が \[admin\] に設定され、パスワードの入力を求められます。
        
        必須のパスワード パラメーターを含むコマンド例:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        次の表に、RMT サーバーの構成に使用される必須オプションと一般的に使用されるオプションを示します。構成オプションの完全なリストについては、「[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm)」を参照してください。
        
        **注:** HTTPS オプションを要求すると、RMT サーバーとユーザー間の通信を安全に行うことができます。通信に HTTPS が必要な場合は、これらの通信に使用する証明書のモードも選択する必要があります。以下の表に、さまざまなオプションを示します。これらのモードと証明書の詳細については、「[Tableau Resource Monitoring Tool のインストール](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-installation.htm#ssl-win)」を参照してください。
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col>
                                            </colgroup><thead>
                                                <tr>
                                                    <th>オプション</th>
                                                    <th>必須か?</th>
                                                    <th>既定</th>
                                                    <th>説明</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>admin-password</td>
                                                    <td>
                                                        <p>はい</p>
                                                        <p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>管理者ユーザーのパスワード</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-password-file</td>
                                                    <td>
                                                        <p>いいえ</p>
                                                        <p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>管理者ユーザーのパスワードが保存されているファイル</td>
                                                </tr>
                                                <tr>
                                                    <td>admin-username</td>
                                                    <td>いいえ</td>
                                                    <td>admin</td>
                                                    <td>管理者ユーザーのユーザー名</td>
                                                </tr>
                                                <tr>
                                                    <td>http-port</td>
                                                    <td>いいえ</td>
                                                    <td>80</td>
                                                    <td>&nbsp;</td>
                                                </tr>
                                                <tr>
                                                    <td>require-https</td>
                                                    <td>いいえ</td>
                                                    <td>True</td>
                                                    <td>HTTP トラフィックを HTTPS にリダイレクトします。</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-mode</td>
                                                    <td>いいえ</td>
                                                    <td>
                                                        <p><b>既定 </b>
                                                        </p>
                                                        <p>使用可能なオプション:</p>
                                                        <ul>
                                                            <li>既定</li>
                                                            <li>ストア</li>
                                                            <li>ローカル</li>
                                                        </ul>
                                                    </td>
                                                    <td>
                                                        <p>HTTPS 証明書に対して実行する証明書検索のタイプ</p>
                                                        <p><b>既定:</b> このモードでは、インストーラーによって提供される既定の自己署名証明書が使用されます。</p>
                                                        <p><b>ストア:</b> このモードでは、Windows 証明書ストアに証明書の指紋を入力できます。</p>
                                                        <p><b>Local:</b> このモードでは、<i>&lt;installation directory&gt;\config</i> フォルダーでファイルベースの証明書を指定できます。既定の場所は <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i> です。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-store-thumbprint</td>
                                                    <td>いいえ</td>
                                                    <td>Null</td>
                                                    <td>HTTPS 証明書のハッシュ/指紋を使用して 'ストア' 証明書モードで検索する</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-name</td>
                                                    <td>いいえ</td>
                                                    <td>
                                                        <p>Null</p>
                                                        <p>注: 指定しない場合、<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は自己署名証明書と共にインストールされ、HTTPS 通信にその証明書を使用します。</p>
                                                    </td>
                                                    <td>ファイル拡張子のない HTTPS 証明書ファイルの名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password</td>
                                                    <td>いいえ</td>
                                                    <td>Null</td>
                                                    <td>HTTPS 証明書に使用するパスワード</td>
                                                </tr>
                                                <tr>
                                                    <td>https-certificate-local-password-file</td>
                                                    <td>いいえ</td>
                                                    <td>Null</td>
                                                    <td>HTTPS 証明書に使用するパスワードを含むファイルへのパス</td>
                                                </tr>
                                            </tbody>
                                        </table>
3. **環境を作成する:**
    
    1. 次のコマンドを実行して、環境を作成します。
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        このコマンドで使用可能なオプションを使用して環境を構成します。考慮すべきいくつかの重要な構成オプションを次に示します。
        
        - Tableau Server の REST API と Tableau Server リポジトリの構成は、Tableau Server との通信に使用されます。Tableau Server リポジトリの構成はオプションですが、Tableau Server にアクセスするために推奨されている方法です。
        - RMT が Tableau Server リポジトリに接続するときにセキュリティで保護された暗号化接続を構成するオプションがあります。RMT と Tableau Server リポジトリ データベース間の SSL 接続を使用するには、SSL を使用するように Tableau Server を構成する必要があります。詳細については、[内部 Postgres 通信用に SSL を設定する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config_postgres.htm)を参照してください。
        
        次の表に、いくつかの一般的なオプションを示します。オプションの完全なリストについては、「[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm)」を参照してください。
        
        <table style="width: 100%;" class="simple-table">
                                            <colgroup><col style="width: 115px;">
                                            <col>
                                            <col>
                                            <col style="width: 234px;">
                                            </colgroup><thead>
                                                <tr>
                                                    <th>オプション</th>
                                                    <th>必須か?</th>
                                                    <th>既定</th>
                                                    <th>説明</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>--name</td>
                                                    <td>あり</td>
                                                    <td>N/A</td>
                                                    <td>環境 の名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>--gateway-url</td>
                                                    <td>
                                                        <p>あり</p>
                                                        <p>&nbsp;</p>
                                                    </td>
                                                    <td>N/A</td>
                                                    <td>
                                                        <p>Tableau Server ゲートウェイへのアクセスに使用される URL。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--version</td>
                                                    <td>あり</td>
                                                    <td>N/A</td>
                                                    <td>この環境が監視する Tableau Server のバージョン。</td>
                                                </tr>
                                                <tr>
                                                    <td>--api-username</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server API への接続に使用されるアカウントのユーザー名。ユーザー アカウントは、すべての Tableau Server サイトにアクセスできる Tableau Server 管理者である必要があります。</td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password</td>
                                                    <td>
                                                        <p>なし</p>
                                                        <p>(Tableau API ユーザー名を指定する場合は、パスワードを指定するか、ファイル パスとパスワードを含むファイルを指定します)</p>
                                                    </td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>
                                                        <p>Tableau Server API への接続に使用される Tableau Server API ユーザー アカウントのパスワード。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--api-password-file</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>ファイルへのパスと、Tableau Server API ユーザー アカウントのパスワードを含むファイルの名前。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-server</td>
                                                    <td>はい</td>
                                                    <td>
                                                        <p>Null</p>
                                                    </td>
                                                    <td>Tableau Server と共にインストールされている PostgreSQL データベースのサーバー名。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-port</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server リポジトリデータベースのポート番号。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-username</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Tableau Server リポジトリと共にインストールされている PostgreSQL データベースへの接続に使用するユーザー名。</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は、パフォーマンス上の理由から Tableau Server リポジトリ データベースに直接アクセスします。これが動作するには、<b>読み取り専用</b>データベース ユーザーのパスワード セットを使用してリポジトリへのアクセスを有効にする必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/perf_collect_server_repo.htm#Get" class="xref">Tableau Server リポジトリへのアクセスを有効にする</a>を参照してください。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password</td>
                                                    <td>はい</td>
                                                    <td>Null</td>
                                                    <td>
                                                        <p>Tableau Server と共にインストールされている PostgreSQL データベースへの接続に使用するユーザー アカウント のパスワード。</p>
                                                        <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> は、パフォーマンス上の理由から Tableau Server リポジトリ データベースに直接アクセスします。これが動作するには、<b>読み取り専用</b>データベース ユーザーのパスワード セットを使用してリポジトリへのアクセスを有効にする必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/perf_collect_server_repo.htm#Get" class="xref">Tableau Server リポジトリへのアクセスを有効にする</a>を参照してください。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-password-file</td>
                                                    <td>なし</td>
                                                    <td>Null</td>
                                                    <td>Tableau Server と共にインストールされている PostgreSQL データベースへの接続に使用するユーザー アカウントのパスワードが保存されているファイル名を含むパス。</td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-mode</td>
                                                    <td>
                                                        <p>なし</p>
                                                    </td>
                                                    <td>Prefer</td>
                                                    <td>
                                                        <p>Tableau Server リポジトリ SSL モード。</p>
                                                        <p><b>Prefer</b> は SSL を優先して、<b>Require</b> は SSL を必須として、Tableau リポジトリへの SSL接続を構成します。</p>
                                                        <p><b>Disable</b> は SSL を使用せずに、Tableau Server リポジトリへの接続を行います。</p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>--repository-ssl-thumbprint</td>
                                                    <td>
                                                        <p>なし</p>
                                                    </td>
                                                    <td>Null</td>
                                                    <td>Tableau Server によって生成された指紋を指定するか、<b>server.crt</b> ファイルを Resource Monitoring Tool のサーバー (RMT サーバー) マシンにコピーするかを選択できます。証明書ファイルをコピーする場合は、指紋を指定する必要はありません。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/ssl_config_direct_cx.htm" class="xref">クライアントからの直接接続を許可するよう Postgres SSL を構成する</a>を参照してください。</td>
                                                </tr>
                                            </tbody>
                                        </table>
    2. bootstrap ファイルをダウンロードし、Tableau Server ノードからアクセスできる場所に保存します。
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Windows インストールのプロパティとスイッチ

スイッチ:

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>スイッチ</th>
                                    <th>説明</th>
                                    <th>コメント</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>/install | /uninstall</code>
                                    </td>
                                    <td>セットアップを実行して、<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> をインストールするかアンインストールします。</td>
                                    <td>
                                        <p>既定では、UI とすべてのプロンプトがインストールされ、表示されます。新規インストールで InstallFolder プロパティを使用してディレクトリを指定していない場合は、C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> が使用されます。<span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> が既にインストールされている場合、セットアップは現在のインストールと同じ場所を使用します。</p>
                                        <p>データ ディレクトリを含む <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> を完全に削除するには、<code>/uninstall DELTEDATADIR=1</code> を使用します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>/passive</code>
                                    </td>
                                    <td>最小限の UI を使用してセットアップを実行します。プロンプトは表示されません。</td>
                                    <td>&nbsp;</td>
                                </tr>
                                <tr>
                                    <td><code>/quiet | /silent</code>
                                    </td>
                                    <td>無人の完全なサイレント モードでセットアップを実行します。Web インターフェイスもプロンプトも表示されません。</td>
                                    <td>/quiet と /silent のどちらかを使用します。</td>
                                </tr>
                                <tr>
                                    <td><code>/norestart</code>
                                    </td>
                                    <td>再起動が必要な場合でも、Windows を再起動せずにセットアップを実行します。</td>
                                    <td>注: まれに、このオプションを使用しても再起動を抑制できない場合があります。以前にシステムの再起動をスキップしたことがあると、これが発生する可能性が高くなります。たとえば、他のソフトウェアのインストール中に再起動をスキップした場合などです。</td>
                                </tr>
                                <tr>
                                    <td><code>/log &lt;log-file&gt;</code>
                                    </td>
                                    <td>指定したファイルおよびパスに情報を記録します。既定では、ログ ファイルは %TEMP% に作成され、Tableau_Resource_Monitoring_Tool_&lt;version_code&gt; という命名規則が使用されます。</td>
                                    <td>
                                        <p>ファイルの場所を指定しない場合、ログ ファイルは TEMP フォルダー <i>C:\Users\&lt;username&gt;\AppData\Local\Temp</i> に書き込まれます。インストール後、このログ ファイルでエラーを確認します。</p>
                                        <p>例: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

プロパティ:

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>プロパティ</th>
                                    <th>説明</th>
                                    <th>コメント</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code>
                                    </td>
                                    <td>指定した既定以外のインストール場所にインストールします。</td>
                                    <td>
                                        <p>RMT をインストールする場所を指定します。指定しない場合、RMTは <i>installedC:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> にインストールされます。</p>
                                        <p>例: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>ACCEPTEULA=1|0</code>
                                    </td>
                                    <td>エンド ユーザー ライセンス契約 (EULA) に同意します。最初のノードと追加ノードのどちらにおいても、静的インストール、サイレント インストール、パッシブ インストールに必要です。1 = true、EULA を受け入れる、0 = false、EULA を受け入れない。</td>
                                    <td>/passive、/silent、/quiet の使用時に含まれていない場合、セットアップはエラーなどが発生することなく失敗します。含まれているが 0 に設定されている場合、セットアップは失敗します。</td>
                                </tr>
                            </tbody>
                        </table>

## 実行可能なユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

**Windows**

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。

Linux

- エージェントのインストールに使用するユーザー アカウントの sudo へのフル アクセス権
- Resource Monitoring Tool の管理者アカウント

## 次のステップ

[コマンド ラインを使用してエージェントをインストールする](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-agent-install-cli.htm)