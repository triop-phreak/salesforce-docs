---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 477aebb4a135c18d71f4acd0d42f076506b6f907f55ef003a94c458a0f16d9b2
title: コマンド ラインを使用してエージェントをインストールする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2fd2a9f1bd06eb8c8e26b378d5e6d54e6953c4a29a61ac2c0993b412aa2b350
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# コマンド ラインを使用してエージェントをインストールする

エージェントは、最小のサーバー リソースを消費して Resource Monitoring Tool サーバー (RMT サーバー) にデータを送信する軽量なプロセスです。Tableau Server の各ノードに Resource Monitoring Tool エージェントをインストールします。エージェントをインストールして登録するには、エージェントの bootstrap 構成ファイルをダウンロードして、Resource Monitoring Tool エージェント ノードがアクセスできる場所に保存します。

このトピックでは、コマンド ラインを使用して Resource Monitoring Tool エージェントをインストールする手順について説明します。コマンド ライン インストールは、Windows オペレーティング システムと Linux オペレーティング システムの両方でサポートされています。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

## インストールの前に

- bootstrap ファイルをダウンロードし、RMT エージェントをインストールするノードがアクセスできる場所に保存します。**bootstrap ファイルは、ダウンロードしてから 24 時間のみ有効です。bootstrap ファイルを 24 時間を超えて使用している場合は、bootstrap ファイルを再生成する必要があります。**
- エージェント登録を完了するには、https エンドポイントと RabbitMQ の両方を介して通信する必要があります。これらの通信のために、ポート 443 とポート 5672 の両方が開いていることを確認してください。

**エージェントのインストールと構成**

1. bootstrap ファイルをダウンロードし、Tableau Server ノードからアクセスできる場所に保存します。
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. エージェントのセットアップ プログラムを実行する
    1. エージェント インストーラーをダウンロードし、Tableau Server マシンからアクセスできる場所に保存します。
    2. 管理者としてコマンド プロンプトを開きます。
    3. エージェントインストーラーの場所に移動し、次のコマンドを使用して **exe** ファイルを実行します。
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        2021.4 以降では、エージェントの実行ユーザー アカウントを指定する必要があります。このアカウントは、Tableau Server にアクセスして、監視情報を収集するために使用されます。
        
        実行ユーザー アカウントには、現在 Tableau Server ユーザー アカウントに使用しているものと同じアカウントを指定します。指定したアカウント情報が Tableau Server のアカウント情報と異なる場合、エージェントはそのノードの監視データを収集できません。
        
        - Tableau Server がネットワーク サービス アカウントを実行ユーザーとして使用するように構成されている場合は、RUN\_AS\_NETWORK\_SERVICE=1 を使用します。
        - Tableau Server がカスタム ユーザーを使用するように構成されている場合は、RUN\_AS\_USER\_CUSTOM=1 を使用します。Tableau Server で指定されているものと同じアカウント認証資格情報を使用します。
        
        デフォルトのインストール フォルダーは、通常、_:C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_ です。別のインストール場所を指定するには、次のコマンドを実行します。
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **注:** /silent または /quiet スイッチを使用して、UI やプロンプトを表示せずに無人でセットアップを実行します。
3. エージェントを登録する
    1. 次のコマンドを実行してエージェントを登録します。
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        次の表に、エージェントの登録に使用する構成オプションを示します。
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>オプション</th><th>必須か?</th><th><p>既定</p></th><th>説明</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>はい</td><td>&lt;なし&gt;</td><td>bootstrap ファイルの場所</td></tr><tr><td>--username</td><td>はい</td><td>&lt;なし&gt;</td><td>通常、RMT サーバーのインストール中に作成した管理者ユーザーです。</td></tr><tr><td>--password</td><td>はい</td><td>&lt;なし&gt;</td><td>ユーザー アカウントのパスワードです。</td></tr><tr><td>--password-file</td><td><p>いいえ</p><p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p></td><td>&lt;なし&gt;</td><td>パスワードが保存されているファイル名を含むパス。</td></tr><tr><td>--server-name</td><td>いいえ</td><td>マシンのホスト名</td><td>エージェントをインストールしているコンピュータの名前。オプションを指定しない場合、このフィールドはデフォルトでマシンのホスト名になります。</td></tr><tr><td>--server-description</td><td>いいえ</td><td>&lt;なし&gt;</td><td>エージェントをインストールしているコンピュータの説明。オプションを指定しない場合、このフィールドは空白のままになります。</td></tr></tbody></table>
        
        ### Windows インストールのプロパティとスイッチ
        
        **スイッチ:**
        
        | スイッチ | 説明 | コメント |
        | --- | --- | --- |
        | `/passive` | 最小限の UI を使用してセットアップを実行します。プロンプトは表示されません。 |   |
        | `/quiet | /silent` | 無人の完全なサイレント モードでセットアップを実行します。Web インターフェイスもプロンプトも表示されません。 | /quiet と /silent のどちらかを使用します。 |
        
        プロパティ:
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>プロパティ</th><th>説明</th><th>コメント</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>指定した既定以外のインストール場所にインストールします。</td><td><p>RMT をインストールする場所を指定します。指定しない場合、RMTは <i>installedC:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i> にインストールされます。</p><p>例: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>エンド ユーザー ライセンス契約 (EULA) に同意します。最初のノードと追加ノードのどちらにおいても、静的インストール、サイレント インストール、パッシブ インストールに必要です。1 = true、EULA を受け入れる、0 = false、EULA を受け入れない。</td><td>/passive、/silent、/quiet の使用時に含まれていない場合、セットアップはエラーなどが発生することなく失敗します。含まれているが 0 に設定されている場合、セットアップは失敗します。</td></tr></tbody></table>

**エージェントのインストールと構成**

1. **インストールする**
    1. .rpm または .deb のエージェント インストーラーをダウンロードし、エージェントをインストールするマシンからアクセスできる場所に保存します。
    2. 次のコマンドを実行してエージェントをインストールします。<version> は "メジャー番号 - マイナー番号 - メンテナンス番号" の形式です。
        
        CentOS を含む、RHEL のようなディストリビューションの場合:
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        Ubuntu の場合:
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **RMT エージェントの初期化**
    
    RMT エージェントを初期化するときは、エンド ユーザー ライセンス契約 (EULA) に明示的に同意する必要があります。また、既定以外の構成を指定するオプションもあります。RMT エージェントを既定の構成で初期化するには、次のコマンドを実行します。
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    EULA は `/opt/tableau/tabrmt/agent/docs` フォルダーにあります。
    
    バージョン 2023.1 より、RMT で使用するカスタム実行アカウントやその他の構成オプションを指定することができます。既定では、RMT は `rmt-agent` というアカウントを作成し、そこで実行します。RMT エージェントが使用するカスタム実行アカウントを指定するには、初期化スクリプトの実行時に `--unprivileged-user` オプションを含めます。`initialize-rmt-agent` スクリプトで使用可能なすべてのスイッチについては、「[RMT エージェントの初期化スクリプトのオプション](https://help.tableau.com/current/server/ja-jp/rmt-install-init-agent-opts.htm#RMTServerInitOpts)」を参照してください。
3. **登録する**
    1. ログオフして _tabrmt-agent_ ユーザーとしてログオンすると、_abrmt-agent_ ユーザーの権限で実行する必要がある rtmadmin コマンドを実行できます。また、再びログオンするときに、グループ メンバーシップの変更が反映された新しいセッションを作成します。
        
        `sudo su --login tabrmt-agent`
    2. 次のコマンドを実行し、bootstrap ファイルが配置されているパスを指定します。エージェントがインストールされているノードのフレンドリーな名前と説明を入力します。
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        RMT 管理ユーザーのパスワードを求めるプロンプトが表示されます。
        
        **注:** `tabrmt-agent` ユーザーは既定で基本の作業ディレクトリ `/var/opt/tableau/tabrmt/agent` からコマンドを実行するため、それに応じて完全なファイル パスを指定する必要があります。たとえば、bootstrap ファイルを `/var/opt/tableau/tabrmt/agent/bootstrap/` フォルダーに推奨どおりに配置した場合、ファイル パスは `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json` となります。
        
        次の表に、エージェントの登録に使用する構成オプションを示します。
        
        <table style="width: 100%;" class="TableStyle-Basic-Border">
                                            <colgroup><col>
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
                                                    <td>--bootstrap file</td>
                                                    <td>はい</td>
                                                    <td>&lt;なし&gt;</td>
                                                    <td>bootstrap ファイルの場所</td>
                                                </tr>
                                                <tr>
                                                    <td>--username</td>
                                                    <td>はい</td>
                                                    <td>&lt;なし&gt;</td>
                                                    <td>通常、RMT サーバーのインストール中に作成した管理者ユーザーです。</td>
                                                </tr>
                                                <tr>
                                                    <td>--password</td>
                                                    <td>はい</td>
                                                    <td>&lt;なし&gt;</td>
                                                    <td>ユーザー アカウントのパスワードです。</td>
                                                </tr>
                                                <tr>
                                                    <td>&nbsp;</td>
                                                    <td>
                                                        <p>いいえ</p>
                                                        <p>パスワードは、コマンド ラインで指定するか、使用するパスワ―ドをファイルに含めて指定できます。いずれかの方法で指定しなければ、パスワードの入力が求められます。</p>
                                                    </td>
                                                    <td>&lt;なし&gt;</td>
                                                    <td>パスワードが保存されているファイル名を含むパス。</td>
                                                </tr>
                                                <tr>
                                                    <td>--server-name</td>
                                                    <td>いいえ</td>
                                                    <td>マシンのホスト名</td>
                                                    <td>エージェントをインストールしているコンピュータの名前。オプションを指定しない場合、このフィールドはデフォルトでマシンのホスト名になります。</td>
                                                </tr>
                                                <tr>
                                                    <td>--server-description</td>
                                                    <td>いいえ</td>
                                                    <td>&lt;なし&gt;</td>
                                                    <td>エージェントをインストールしているコンピュータの説明。オプションを指定しない場合、このフィールドは空白のままになります。</td>
                                                </tr>
                                            </tbody>
                                        </table>

### マルチノード Tableau Server でのエージェントのインストール

Tableau Server の各ノードで、上記の手順を実行します。RMT サーバーの Web インターフェイスで、エージェントがインストールされているすべてのノードを表示できるはずです。

## 実行可能なユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

**Windows:**

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール

**Linux:**

- エージェントのインストールに使用するユーザー アカウントの sudo へのフル アクセス権

## 次のステップ

[Tableau Resource Monitoring Tool の構成](https://help.tableau.com/current/server/ja-jp/rmt-config-index-config.htm)