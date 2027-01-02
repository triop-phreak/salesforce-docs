---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c83af2dd29ed6234b9618588a92946c84fd792fbf25f5bf3785d6e2c93b428f0
title: サーバー クラッシュ レポーターの構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/crashdata_server_config_keys.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/crashdata_server_config_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c56d8067ff4e0f8fe8ddde3fde5b26aa4fcf74aeb5f4edafe36bfdd176d155c9
description: Enable and configure the Server Crash Reporter, including proxy settings.
---
[メイン コンテンツに進む](#main-content)

# サーバー クラッシュ レポーターの構成

サーバー クラッシュ レポートは既定で無効化されています。このトピックでは、サーバー クラッシュ レポートを有効化および構成する方法について説明します。クラッシュ レポートは、暗号化されて Tableau に送られます。詳細については、[サーバー クラッシュ レポーター](https://help.tableau.com/current/server-linux/ja-jp/crashdata_server.htm)を参照してください。

組織でプロキシ サーバーを使用してインターネットに接続する場合は、サーバー クラッシュ レポーターでプロキシを使用するように構成する必要があります。Tableau Server でプロキシを使用するように既に構成している場合でも、別途、サーバー クラッシュ レポーターも構成する必要があります。サーバー クラッシュ レポーターでプロキシを構成するには、このトピックでの説明に従って TSM CLI の手順を行ってください。

**重要:** データがプライバシー規制の対象となる場合は、クラッシュ レポートを有効化しないでください。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)」を参照してください。
2. \[メンテナンス\] タブをクリックします。
3. \[その他のメンテナンス タスク\] の \[サーバー クラッシュ レポーター\] で、\[クラッシュ レポートの有効化\] を選択します。
    
    ![クラッシュ レポートを有効にするオプションを備えたサーバー クラッシュ レポーター。](/tableau/current/ja-jp/server-linux/ja-jp/Img/tsm-ui-crash-reporter.png)
4. スケジュールされた時刻を指定して、クラッシュ レポートを Tableau にアップロードします。
5. 完了したら、\[変更を保留中\] をクリックしてから \[変更を適用して再起動\] をクリックします。

下記の構成ファイル テンプレートを使用して json ファイルを作成してください。オプションに適切な値を指定したら、次のコマンドを実行して json ファイルを渡し、設定を適用します。

既定値: `tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

構成ファイルでは configKey クラスが使用されているため、configEntities クラスを使用する場合とは異なり、渡した値が TSM によって検証されません。[tsm configuration](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration_tsm.htm) コマンドを使用することにより、個々のオプションを確認して設定することができます。

### クラッシュ レポーターの設定

次のテンプレート内のクラッシュ レポーターの設定では、Tableau Server がクラッシュ レポートを Tableau に送るように構成するためのさまざまなオプションが指定されています。

### 構成テンプレート

このテンプレートを使用してゲートウェイの設定を構成します。

構成ファイル、エンティティ、およびキーの詳細については、[構成ファイルの例](https://help.tableau.com/current/server-linux/ja-jp/config_file_example.htm)を参照してください。

 {
	"configKeys": {
	 "servercrashupload.enabled": "true",
	 "servercrashupload.scheduled\_time": "1:00:00 UTC",
	 "servercrashupload.proxy\_server\_host": " ,
	 "servercrashupload.proxy\_server\_port": " ,
	 "servercrashupload.proxy\_server\_username": " ,
	 "servercrashupload.proxy\_server\_password": " ,
	 "servercrashupload.preserve\_upload\_packages": "false",
	 "servercrashupload.delete\_completed\_dumps": "false"
	 }
 }

### 構成ファイル リファレンス

この表には、クラッシュ レポートを構成するために設定するキーが含まれています。

servercrashupload.enabled

既定: `false`

`true` に設定するとクラッシュ レポートが有効になります。

servercrashupload.scheduled\_time

既定: `1:00:00 UTC`

クラッシュ アップロードの開始をスケジュールする時刻を指定します。24 時間形式で時刻を入力します。

servercrashupload.proxy\_server\_host

組織がプロキシ サーバーを使用してインターネットと通信している場合、ホスト名を指定します。

servercrashupload.proxy\_server\_port

組織がプロキシ サーバーを使用してインターネットと通信している場合、ポート番号を指定します。

servercrashupload.proxy\_server\_username

プロキシ サーバーで認証が必要な場合、このキーでユーザー名を指定します。

servercrashupload.proxy\_server\_password

プロキシ サーバーで認証が必要な場合、このキーでパスワードを指定します。

servercrashupload.preserve\_upload\_packages

既定: `false`

クラッシュ レポート用に作成されるパッケージをすべて保存するには、このキーを `true` に設定します。

既定では、パッケージは `/var/opt/tableau/tableau_server/data/tabsvc/clustercontroller/tabcrashreporter` に保存されます。

servercrashupload.delete\_completed\_dumps

既定: `false`

すべてのダンプを送信後に削除するには、このキーを `true` に設定します。