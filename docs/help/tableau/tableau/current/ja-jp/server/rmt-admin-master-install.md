---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26405fefc3be2a844560f305fe9442e52763e54c1a8d9024be8e2d375894e174
title: Web インターフェイスを使用した RMT サーバーのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5af9591f798e8af23f4fbcb1148ce2ade3da02cf2b7cce87526b8609c6f81c37
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Web インターフェイスを使用した RMT サーバーのインストール

Resource Monitoring Tool サーバー (RMT サーバー) は、ユーザーが操作する Web アプリケーションをホストします。また、エージェントからのデータを照合したり監視したりするバックグラウンド処理の多くを実行します。RMT サーバーは専用のハードウェアにインストールする必要があります。

現在、Web インターフェイスを使用したインストールは、Windows インストールのみでサポートされています。Linux でインストールする場合は、[コマンド ラインを使用して RMT サーバーをインストール](https://help.tableau.com/current/server/ja-jp/rmt-admin-master-install-cli.htm)を参照してください。

**注**: バージョン 2025.3.4 以降、Windows インストーラーの更新により、インストールのワークフローが若干変更されました。

**RMT サーバーをインストールするには、次の手順を実行します。**

RMT サーバーをインストールする主な手順は 3 つあります。

- サーバー ソフトウェアのインストール
- RMT サーバーの構成
- 新しい環境の作成

詳細なプロセスを順を追って以下に説明します。

1. **サーバー ソフトウェアのインストール**
    1. RMT サーバーのセットアップ プログラムを実行します。
    2. EULA を読んだ後、\[I agree to the license terms and conditions\] を選択し、\[Install\] をクリックします。
        
        **注:** 既定以外の場所にインストールする場合は、[既定以外の場所へのインストール](#Installi) に記載されているガイドラインに従ってください。既定の場所は、**C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\** です。
    3. \[ユーザー アカウント制御\] ダイアログが開く場合は、\[Yes\] をクリックし、インストーラーによる変更を許可します。
    4. 最初のステップとして、RMT サーバー インストーラーが最初に特定の前提条件をインストールします。必須コンポーネントには、RabbitMQ、Erlang、PostgreSQL データベースが含まれます。PostgreSQL データベースは、Tableau Server から収集した利用状況データを保存するために使用されます。その後、RMT サーバーのインストールに進みます。
    5. インストールの最後に、**Server Configuration** Web ページが表示されます。
2. **RMT サーバーの構成**
    1. ページには既に値が入力されています。必要に応じて、値を更新します。
        
        **注:** **ホスト名**をメモしておきます。RMT サーバーへのアクセスに使用される Web インターフェイスでは、_https://<hostname>_ 形式が使用されます。
    2. 既定では、Resource Monitoring Tool は自己署名証明書を使用して、RMT サーバーとの HTTPS 通信を行います。独自の証明書を利用するには、証明書の指紋の値を、使用する証明書の指紋の値に置き換えます。セキュアな HTTPS 通信を義務付ける場合は、Require HTTPS オプションをオンにします。
        
        Require HTTPS オプションをオンにした場合は、証明書モードを選択し、必要に応じて追加の詳細を指定する必要があります。主に、次の 3 つのオプションから選択できます。
        
        1. **既定:** このモードでは、インストーラーによって提供される既定の自己署名証明書が使用されます。
        2. **ローカル:** このモードでは、Resource Monitoring Tool**/config** フォルダーにファイルベースの証明書を指定できます。**\[ローカル\]** モードを選択すると、**\[Certificate Name (証明書名)\]** フィールドが使用可能になります。一覧に表示されるオプションは、**/config** フォルダーにある証明書ファイル グループに対応します。
        3. **ストア:** このモードでは、Windows 証明書ストアにある証明書のサムプリントを入力することができます。
            
            **\[Password (パスワード)\]** フィールドは、選択した証明書にパスワードが必要な場合にのみ使用されます。
    3. \[**Test Server Configuration**\] をクリックして、サーバー構成をテストします。
        
        **注:** 以下のエラーが表示される場合は、[SSL 証明書エラーのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/rmt-troubleshoot-ssl-certificate.htm)のトピックに記載されている手順を使用してください。  
        _Certificate doesn't include accessible private key (証明書にアクセス可能な秘密キーが含まれていません)_
    4. **\[パスワード\]** セクションで、ユーザー アカウントならびに後で作成する管理ユーザー アカウントに適用するパスワード要件を設定できます。
    5. **\[認証\]** セクションで、セッションのタイムアウト期間を設定できます。設定したタイムアウト期間中にユーザーからセッションへのアクセスがない場合、セッションは期限切れになり、再度ログインする必要があります。デフォルトでは、240 分に設定されています。**\[スライド有効期限\]** オプションを有効にして、タイムアウト期間内にセッションにアクセスしたときにタイムアウト期間をリセットすることもできます。
    6. \[Save and Restart Server\] をクリックします。
        
        **注:** 以下のエラーが表示される場合は、[SSL 証明書エラーのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/rmt-troubleshoot-ssl-certificate.htm)のトピックに記載されている手順を使用してください。  
        _Certificate doesn't include accessible private key (証明書にアクセス可能な秘密キーが含まれていません)_
    7. サーバーが再起動すると、管理ユーザーとパスワードの作成を求めるプロンプトが表示されます。
    8. 前のステップで作成した管理者資格情報を使用してサインインすると、Resource Monitoring Tool に環境が作成されていないというメッセージが表示されます。新しい環境を設定する場合は、\[**Add an environment**\] をクリックします。
3. **新しい環境の作成**
    1. 新しい環境を作成します。識別子の名前など、環境の詳細を入力します。Tableau Server の REST API と Tableau Server リポジトリの構成は、Tableau Server との通信に使用されます。Tableau Server リポジトリの構成はオプションですが、Tableau Server にアクセスするために推奨されている方法です。
        
        RMT が Tableau Server リポジトリに接続するときにセキュリティで保護された暗号化接続を構成するオプションがあります。RMT と Tableau Server リポジトリ データベース間の SSL 接続を使用するには、SSL を使用するように Tableau Server を構成する必要があります。詳細については、[内部 Postgres 通信用に SSL を設定する](https://help.tableau.com/current/server/ja-jp/ssl_config_postgres.htm)を参照してください。
    2. Tableau リポジトリ を構成します。
        
        Tableau Repository Configuration セクション:
        
        1. SSL Mode ドロップダウン ボックスで Prefer SSL または Require SSL を選択して、Tableau リポジトリへの SSL 接続を構成します。Disable を選択すると、Tableau Server リポジトリ接続の作成で SSL が使用されることはありません。
            
            Prefer SSL モードでは、Resource Monitoring Tool が最初に SSL の使用を試みて、失敗した場合は暗号化されていない接続を試みます。
            
            Require SSL モードでは、SSL 接続が失敗した場合、Tableau Server リポジトリへの接続は完全に失敗します。この場合、Tableau Server の REST API 接続が Tableau Server との通信に使用されます。
        2. Tableau Server によって生成された指紋を指定するか、**server.crt** ファイルを Resource Monitoring Tool マスター サーバー マシンにコピーするかを選択できます。証明書ファイルをコピーする場合は、指紋を指定する必要はありません。詳細については、[クライアントからの直接接続を許可するよう Postgres SSL を構成する](https://help.tableau.com/current/server/ja-jp/ssl_config_direct_cx.htm)を参照してください。
4. \[**Save**\] をクリックします。\[**Agent Configuration**\] ページに追加された新しいセクションが表示されます。このセクションでは、エージェントのインストールと構成に必要な bootstrap ファイルをダウンロードできます。
    
    > [!IMPORTANT]
    > 
    > **注:** 環境設定を更新する場合は、bootstrap ファイルをダウンロードする前に **\[保存\]** をクリックする必要があります。
    
    ![Tableau サーバーおよびエージェントの構成設定を入力するためのフィールドがあるフォーム。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-new-envrionment-agent-bootstrap.png)

## 既定以外の場所へのインストール

### RMT サーバー

Tableau では、RMT サーバーをインストールする場所として、_\\Tableau\\Tableau Resource Monitoring Tool_ を使用することをお勧めします。既定以外の場所の例: **D:\\Tableau\\Tableau Resource Monitoring Tool**。

**バージョン 2025.3.4 以降のインストール中に既定以外の場所を選択するには、次の手順に従います。**

1. RMT サーバー インストーラーを実行します。
2. \[ようこそ\] ページで **\[オプション\]** を選択します。
3. **\[セットアップ オプション\]** の **\[インストール場所\]** フィールドに場所を入力します。
4. [Web インターフェイスを使用した RMT サーバーのインストール](#InstallMaster)の説明に従って、インストールのステップ 2 に進みます。

**2025.3.4 よりも前のバージョンのインストール中に既定以外の場所を選択するには、次の手順に従います。**

1. RMT サーバー インストーラーを実行します。
2. \[EULA\] ページで、**\[Customize (カスタマイズ)\]** を選択します。
3. \[**セットアップ オプション**\] の \[**インストール場所**\] フィールドに場所を入力します。
4. [Web インターフェイスを使用した RMT サーバーのインストール](#InstallMaster)の説明に従って、インストールのステップ 2 に進みます。

## 実行できるユーザー

Resource Monitoring Tool をインストールするには、次のものがすべて必要です。

- Resource Monitoring Tool をインストールするマシンでの管理者パーミッション。
- Tableau Server の管理者サイト ロール
- Resource Monitoring Tool 管理者アカウント。

## 次のステップ

[Web インターフェイスを使用したエージェントのインストール](https://help.tableau.com/current/server/ja-jp/rmt-admin-agent-install.htm)