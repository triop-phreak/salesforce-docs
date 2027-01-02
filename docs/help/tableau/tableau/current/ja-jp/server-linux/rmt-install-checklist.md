---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d0f0bf78138443eb17aaa48821402cc85d3a5bd13f33b9abaa5bc4244420a50
title: インストール前チェックリスト
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-install-checklist.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-install-checklist.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 938104adb5081f741fba9c7d584cb36290b3e1d50e2a58e46112a5afbd75c421
description: Preinstallation checklist of requirements for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# インストール前チェックリスト - Tableau Resource Monitoring Tool

次のトピックでは、Tableau Resource Monitoring Tool のインストールの前提条件について説明します。また、使用されるサービス アカウントに必要なオペレーティング システムの権限についても説明します。

## マシン、ネットワーク、アカウントの要件

**注:** Resource Monitoring Tool (RMT) のサーバーとエージェントは連邦情報処理標準 (FIPS) 140-2 に準拠していないため、FIPS モードが有効になっているオペレーティング システムでは正しく機能しません。  

Tableau Resource Monitoring Tool をインストールする前に、次の前提条件を完了しておきます。

1. Resource Monitoring Tool を実行するすべてのコンピューターにおいて、管理者権限があることを確認します。これには、RMT サーバーを実行するコンピューターと、Resource Monitoring Tool を使用して監視を行うインストール内のすべての Tableau Server ノードが含まれます。
2. RMT サーバーを実行しているコンピューターでポート 5672 をインバウンド TCP トラフィックに開きます。
    
    Resource Monitoring Tool エージェント アプリケーションがポート 5672 経由で収集したデータを送信するため、RMT サーバーがインストールされているマシンでは、そのポートでインバウンド TCP トラフィックを許可する必要があります。
3. 次のポートを開きます。
    
    - RMT サーバーを実行しているコンピューターでポート 80 をインバウンド TCP トラフィックに開きます。
        
        これは、RMT サーバーが Web インターフェイスをホストするポートです。このポートを使用するサード パーティ製のサービスが既に存在する場合は、インストール時にポート番号を変更できます。RMT サーバー以外から Web インターフェイスにアクセスできるようにするには、このポートを開放する必要があります。
    - Resource Monitoring Tool RMT サーバーを実行しているコンピューターでポート 443 をインバウンド TCP トラフィックに開きます。
        
        このポートは、RMT サーバーへの接続をテストするときにエージェントから接続されるポートです。
    - すべてのエージェント ノードで、ポート 5672 と 5671 をアウトバウンド TCP トラフィックに開放します。
        
        エージェント アプリケーションは、このポートを経由して RMT サーバーに収集するデータを送信します。
    - すべてのエージェント PC で、アウトバウンド TCP トラフィックにポート 80 を開きます。
        
        エージェントは、RMT サーバーの Web インターフェイスへ定期的に要求を行います。
    - すべてのエージェント PC で、アウトバウンド TCP トラフィックにポート 443 を開きます。
        
        このポートは、エージェントが RMT サーバーへの接続をテストするポートです。
    
    ポートと通信の詳細については、[Tableau Resource Monitoring Tool の通信ポート](https://help.tableau.com/current/server-linux/ja-jp/rmt-ports-comms.htm)を参照してください。
4. すべてのエージェント コンピューターが RMT サーバーと通信できることを確認します。
    
    RMT サーバーがホストする Web インターフェイスは、セットアップ プロセス中に特定のホスト名または IP アドレスにバインドされます。特定のホスト名に送信される要求にのみ応答します。たとえば、RMT サーバーが http://RMTServer/ でホストされるように構成されていても、エージェントは http://myrmtserver.myserver.com/ を介してのみ RMT サーバーに接続できる場合、要求は完了しません。
5. Tableau Server 管理者アカウントの認証資格情報を収集します。
    
    Resource Monitoring Tool は、Tableau Server の Web API を使用してコンテンツに関する情報を収集します。そのため、Tableau Server の管理者であるユーザーがすべてのサイトやプロジェクトなどにアクセスできる認証資格情報が必要です。Resource Monitoring Tool 専用の認証資格情報を作成することをお勧めしますが、Tableau Server 管理者になることも可能です。
    
    **注:** RMT は SAML をサポートしていませんが、SAML SSO を使用する Server インストールと連携することができます。これを行うには、Tableau Server 用に構成されたローカル アイデンティティ ストアが必要です。また、RMT で使用される管理者アカウントのパスワードをローカルで設定する必要があります。
6. Tableau Server リポジトリ データベースへのアクセスを有効にします。**これは、バージョン 2022.3 以降必須となります。**
    
    Resource Monitoring Tool は、パフォーマンス上の理由からリポジトリ データベースに直接アクセスします。これが動作するには "読み取り専用" データベース ユーザーのパスワード セットを使用してリポジトリへのアクセスを有効にする必要があります。詳細については、[Tableau Server リポジトリへのアクセスを有効にする](https://help.tableau.com/current/server-linux/ja-jp/perf_collect_server_repo.htm#Get)を参照してください。
7. Resource Monitoring Tool と Tableau Server リポジトリ間の SSL 接続を使用する場合 は、Tableau Server が内部 Postgres 接続で SSL を使用するように構成されていることを確認します。詳細については、[内部 Postgres 通信用に SSL を設定する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config_postgres.htm)を参照してください。
    
    Resource Monitoring Tool では、SSL 接続で証明書ファイル (`server.crt`) または指紋を使用できます。Postgres データベースの証明書ファイルは次の場所にインストールされます。
    
    `/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version>/security`
    
    証明書ファイル (`server.crt`) を使用する場合は、Tableau Server で生成された内部 Postgres SSL 接続用の証明書ファイルを、RMT サーバーをインストールするマシンにコピーします。オペレーティング システムが証明書を信頼していることを確認します。
8. Tableau Server で REST API が有効になっていることを確認します (これが既定です)。有効かどうかを確認するには、`tsm configuration get -k api.server.enabled` コマンドを使用します。戻り値 `true` は、REST API が有効であることを意味します。REST API を有効にするには、`tsm configuration set` コマンドを使用します。詳細については、[api.server.enabled](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#rest_api_enabled)を参照してください。
9. Tableau Server のログのサイズを確認します。エージェント サーバーをインストールして構成すると、Resource Monitoring Tool は Tableau Server ログの関連する履歴データを処理し、データを表示します。履歴のログ データが大量にある場合は、処理に時間がかかる場合があります。これにより、サーバーでの新しいイベントの処理が遅れる可能性があります。
    
    遅延が懸念となり、履歴情報がなくても問題ない場合には、以下の手順で既存ファイルをクリーン アップできます。
    
    - [不必要なファイルの削除](https://help.tableau.com/current/server-linux/ja-jp/maintenance_cleanup.htm) を選択し、ログ ファイルを削除する前に [ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server-linux/ja-jp/logs_archive.htm) を検討します。
    
    **注:** CPU 使用率やメモリ使用量などのパフォーマンス データは履歴ログ データを使用して収集されず、エージェントのインストールと構成が完了した後に収集されるため、履歴データをクリーン アップしてもパフォーマンス データへの影響はありません。
10. (オプション) RMT サーバーがアクセスできる SMTP サーバーの接続情報を収集します。
    
    メール通知が必要な場合は、メールの送信に使用できるサーバー名、ユーザー名とパスワード (存在する場合)、SMTP サーバーのポート番号を指定した RMT サーバーと TLS バージョンを提供する必要があります。現在、TLS バージョン 1.2 が必要ですが、TLS バージョン 1.3 もサポートされています。TLS バージョン 1.3 を使用する場合は、RMT サーバーがインストールされるマシンに Open SSL 1.1.1f 以上がインストールされていることを確認してください。詳細については、[メール通知](https://help.tableau.com/current/server-linux/ja-jp/rmt-config-configGui.htm#smtp_config)を参照してください。[メール通知](https://help.tableau.com/current/server-linux/ja-jp/rmt-config-configGui.htm#smtp_config)
11. (オプション) 既定以外のアカウントに対するオペレーティング システムのサービス アカウント権限を確認します。
    
    組織に特定のセキュリティ要件があり、既に定義されているシステム アカウントまたはユーザーを使用する必要がある場合は、確認が必要です。
    
    既定の権限の詳細については、「[既定のインストール パーミッション - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/ja-jp/rmt-install-perms.htm)」を参照してください。

### 実行可能なユーザー

上記のすべてのステップを実行するには、Resource Monitoring Tool をインストールするマシンの管理者であり、かつ、Tableau Server 管理者である必要があります。