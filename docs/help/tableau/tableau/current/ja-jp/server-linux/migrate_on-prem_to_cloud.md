---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cc651206de706c4431bc456050d2d7bbd5e3305d75bd3bd1a3b9a144a9f2dd3
title: Tableau Server のオンプレミスのコンピューターからクラウド内の VM への移行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26545338c55a6f521a16f4a41f36f2ba96d6489d74bba074914044f884585993
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のオンプレミスのコンピューターからクラウド内の VM への移行

Tableau Server をデータ センター内のコンピューターからクラウド内の仮想マシン (VM) に移行できます。この移行の一環として、Tableau Server のさまざまなデータや構成設定をオンプレミスのコンピューターから、Tableau Server がインストールされているクラウド内の VM に移動する必要があります。

**注:** この操作には、TSM コマンド ラインを使用して実行する必要のある手順が含まれています。

### 前提条件

Tableau Server をオンプレミスのコンピューターからクラウド内の VM に移行する前に、以下の前提条件を確認してください。

- アカウントがあり、クラウド プロバイダーで環境が設定されていること。詳細については、以下を参照してください。
    - [Amazon Web Services に Tableau Server をインストールする](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_welcome.htm)
    - [Google Cloud Platform 上での Tableau Server のインストール](https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_welcome.htm)
    - [Microsoft Azure に Tableau Server をインストールする](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_welcome.htm)
    - [Alibaba Cloud 上での Tableau Server のインストール](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_welcome.htm)
- 移行の準備を行うには、「[アップグレードの準備](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-prepare.htm)」および「[Tableau Server データのバックアップ](https://help.tableau.com/current/server-linux/ja-jp/db_backup.htm)」をお読みください。

### Tableau Server を Cloud 内の VM に移行するには

1. 抽出更新やワークブックのパブリッシュなど、実行中のバックグラウンド タスクがないことを確認します。Tableau Server がアイドル状態の場合、使用されているすべてのデータ ソース接続タイプに注意することで、クラウド内の VM の新しい Tableau Server に適切なドライバーをインストールできます。
2. Tableau Server を停止します。コマンド プロンプトで、次のように入力します。
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/ja-jp/cli_stop_tsm.htm)
3. Tableau Server が停止したら、「[アップグレードの準備](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-prepare.htm)」および「[Tableau Server データのバックアップ](https://help.tableau.com/current/server-linux/ja-jp/db_backup.htm)」のステップに従い、完全なバックアップを実行します。バックアップは、Tableau Server データの復元に使用します。クラウド内の VM に Tableau Server データを復元するには、このバックアップを使用します。
4. バックアップをサーバー外に移動し、安全に保管します。たとえば、Amazon S3、Google ドライブなどのクラウド ストレージにバックアップを保存できます。
5. オンプレミス サーバーで SSL を使用している場合は、SSL フォルダーのコピーを作成します。インフラストラクチャのさまざまな要素とクラウド内の VM 上にある新しい Tableau Server との間に通信の問題が発生しないように、ファイアウォール ルールやポートなどのセキュリティ ルールに注意するようにしてください。
6. オンプレミスの Tableau Server の IP アドレスを使用して DNS エントリをすべて削除し、クラウド内の VM 上にある Tableau Server に再割り当てできるようにします。
7. Tableau Server の推奨事項を満たすクラウドに VM を起動します。
8. Tableau Server をクラウド内の VM にインストールします。詳細については、以下を参照してください。
    - [Amazon Web Services に Tableau Server をインストールする](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_welcome.htm)
    - [Google Cloud Platform 上での Tableau Server のインストール](https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_welcome.htm)
    - [Microsoft Azure に Tableau Server をインストールする](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_welcome.htm)
    - [Alibaba Cloud 上での Tableau Server のインストール](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_welcome.htm)
9. インストールが完了したら、SSL ファイルをクラウド内の VM 上にある Tableau Server にコピーし、新しいサーバーでバックアップを復元します。
10. クラウド内の VM 上で Tableau Server を構成し、SSH やポートに関連するものすべてをインストールします。
    
    **注:** データベースの IP アドレス/ポートを変更する場合、接続情報をすべて更新することが必要な場合があります。
11. バックアップ ファイル _.tsbak_ を `basefilepath.backuprestore` 変数で指定したフォルダーの場所にコピーします。既定の場所は、`/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` です。
    
    **注:** バックアップ ファイルの場所は変更することができます。詳細については、[tsm ファイル パス](https://help.tableau.com/current/server-linux/ja-jp/cli_default_filepaths_tsm.htm)を参照してください。
12. 次に、Tableau Server を停止します。コマンド プロンプトで、次のように入力します。
    
    [`tsm stop`](https://help.tableau.com/current/server-linux/ja-jp/cli_stop_tsm.htm)
13. 構成情報のない稼働中のデータを、新しい Tableau Server インストールに復元します。コマンド プロンプトで、次のように入力します。
    
    `[tsm maintenance restore](https://help.tableau.com/current/server-linux/ja-jp/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    ここで、`<filename>` はステップ 11 でコピーした _.tsbak_ ファイルの名前です。
    
    Tableau Server データの復元の詳細については、[バックアップからの復元](https://help.tableau.com/current/server-linux/ja-jp/db_restore.htm)を参照してください。
14. サーバーを起動します。コマンド プロンプトで、次のように入力します。
    
    [`tsm start`](https://help.tableau.com/current/server-linux/ja-jp/cli_start_tsm.htm)
15. **分散インストールのみ**: Tableau Server は、クラウド内の新しい Tableau Server クラスタに追加する新しい VM にインストールします。詳細については、以下を参照してください。
    - [追加のノードのインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_additional_nodes.htm)
    - [Tableau Server を AWS に分散環境で自己展開](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_multiple_server.htm)
    - [Tableau Server を分散環境の Google Cloud Platform で自己展開](https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_multiple_server.htm)
    - [Tableau Server on Microsoft Azure を分散環境で自己展開](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_multiple_server.htm)
    - [Tableau Server を分散環境の Alibaba Cloud で自己展開](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_multiple_server.htm)
16. クラウド内の VM 上にある Tableau Server をテストし、期待通りに動作することを確認します。Tableau Server がクラウドで正常に動作している場合は、オンプレミスの Tableau Server のプロダクト キーを非アクティブ化し、同じプロダクト キーを使用してクラウド内の VM 上にある Tableau Server をアクティブ化できます。
    
    **注:** インターネットに接続していない場合、ライセンス認証解除プロセスを完了するために、オフラインでのライセンス認証ファイルを作成するよう求めるプロンプトが表示されます。詳細については、[オフラインでの Tableau Server のライセンス認証解除](https://help.tableau.com/current/server-linux/ja-jp/deactivate_off.htm)を参照してください。
17. 同じ Tableau Server プロダクト キーをアクティブ化できるのは 3 回までです。稼働環境、テスト環境、および QA 環境でそれぞれ 1 回ずつです。Tableau Server の新規インストールをテストし、稼働準備が整ったことを確認したら、Tableau Server の以前の稼働バージョンを非アクティブ化し、アンインストールする必要があります。以前のバージョンを非アクティブにするには、[tsm licenses deactivate](https://help.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm#TSMDeactivate)を参照してください。
    
    **注**: インターネットに接続していない場合、ライセンス認証解除プロセスを完了するために、オフラインでのライセンス認証ファイルを作成するよう求めるプロンプトが表示されます。手順については、[オフラインでの Tableau Server のライセンス認証解除](https://help.tableau.com/current/server-linux/ja-jp/deactivate_off.htm)を参照してください。