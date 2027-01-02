---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82a0200c3fe5d7bad5d8e4eaa673b3545b3f5f4e589e2e311a8e61e93a5f3163
title: Bridge Linux クライアントのシャットダウン前のドレイン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa3180993c442d973cdbf99d6e355d8f4f648d0377565661716c0a83d3ca5fe6
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge Linux クライアントのシャットダウン前のドレイン

Linux 上の Tableau Bridge をコンテナまたはクラスターで実行するときは、クライアントを停止する前にドレイン機能を使用してアクティブな抽出更新を完了させます。

ドレインの実施は任意です。Bridge クライアントの設定でドレインをオンにします。ドレインが有効になっている場合、コンテナを正常に停止すると、設定した制限時間まで現在のパブリッシュされたデータ ソースの抽出作業を終えてからシャットダウンするようクライアントに通知されます。強制停止 (`docker kill` や `SIGKILL` など) では、ドレイン処理は行われません。プロセスが直ちに停止します。

ドレインが有効な状態で正常停止コマンドを実行すると、クライアントはドレイン状態になり、新しい抽出更新タスクの受け入れ、キューへの追加、スケジュール設定を直ちに停止します。クライアントは、現在進行中またはすでにキューに入っている、パブリッシュされたデータ ソースのすべての抽出更新を引き続き処理します。実行中の更新とキューに入れられた更新がすべてタイムアウト前に完了すると、Bridge プロセスをすぐに終了します。先にタイムアウトに達した場合、Bridge は待機するのをやめて終了します。その時点でまだ実行中だった更新は完了しておらず、もう一度実行できるように Tableau Cloud では失敗として表示されます。シャットダウン時に更新が不完全になるのを防ぐには、タイムアウトを通常最も時間のかかる更新よりも長く設定します。

Bridge クライアントとプールの管理に関する一般的な情報については、[「プールの管理」](https://help.tableau.com/current/online/ja-jp/to_bridge_manage.htm)を参照してください。クライアントの問題については、[「Tableau Bridge クライアントの問題のトラブルシューティング」](https://help.tableau.com/current/online/ja-jp/to_bridge_troubleshoot.htm)を参照してください。

## 前提条件

Bridge Linux クライアントのドレイン処理には、次が必要です。

- マシンまたはコンテナ イメージで Bridge Linux クライアントを実行していること。
- クライアント設定 JSON ファイル (クライアントの設定フォルダーにある `TabBridgeClientConfiguration.txt`) への書き込みアクセス権があること。
- コンテナ実行環境またはオーケストレーターを介してコンテナまたはポッドを停止していること ( `docker stop`、`podman stop`、Kubernetes のポッドの削除またはスケールダウンなど)。
- ドレイン処理のタイムアウト設定値より長いタイムアウト (猶予期間) をコンテナの停止に設定していること。更新の中断を防ぐため、ドレイン処理のタイムアウトより数分長くすることをお勧めします。猶予期間が `drainingTimeOutInSeconds` より短い場合、ドレイン処理が完了する前にコンテナが強制停止され、実行中の更新はすべてキャンセルされます。

## クライアントのドレイン

### ステップ 1: ドレイン処理の有効化とタイムアウトの設定

1. 導入環境の Bridge Linux クライアント設定ファイル (`TabBridgeClientConfiguration.txt`) を開きます。
2. `drainingSettings` オブジェクトを追加または編集します。
    
    - `enableDraining` を `true` に設定します。
    - `drainingTimeOutInSeconds` を、クライアントが終了する前にドレイン処理に費やすことができる最大時間 (秒単位) に設定します。設定できる値は 60 ～ 14400 (1 分～ 4 時間) です。60 秒未満の値は、60 秒に自動的に調整されます。14400 秒 (4 時間) を超える値は、14400 秒に自動的に調整されます。この調整が行われると、警告がログに記録されます。
3. ファイルを保存します。
4. Bridge クライアントを再起動または再デプロイします。

例

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

機能が設定されていない場合の既定値:

<table class="table--plain"><colgroup><col style="width: 391px;"> <col></colgroup><tbody><tr><th style="font-weight: bold;">設定</th><th style="font-weight: bold;">既定</th></tr><tr><td><code>enableDraining</code></td><td>false (ドレイン処理なし)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1,800 (30 分)</td></tr></tbody></table>

### ステップ 2: クライアントの停止とドレイン処理の開始

Bridge プロセスが `SIGTERM` または `SIGINT` のシグナルを受け取ると、ドレイン処理が開始されます。`docker stop`、`podman stop`、Kubernetes ポッドの削除などのコマンドにより、 `SIGTERM` が送信されます。Bridge をコンテナ内ではなくホスト上で直接実行する場合は、Bridge プロセスに `SIGTERM` を直接送信してドレインをトリガーします。

**注:** 強制終了 (`docker kill`、`kill -9`、または猶予期間を `0` に設定するなど) では、`SIGKILL` シグナルが送信されます。`SIGKILL` は、ドレイン処理をバイパスして実行中の抽出更新を直ちにキャンセルするものであり、アプリケーションでは扱えません。

既定のオーケストレーターの猶予期間は短いため、`drainingTimeOutInSeconds` を超えるように明示的に増やす必要があります。最後のジョブが完了した後に正常に終了できるように、数分増やすことをお勧めします。

- **Docker** または **Podman**: `--time <seconds>` フラグを渡します (既定は 10 秒)。
- **Kubernetes**: ポッドの仕様で `terminationGracePeriodSeconds` を設定します (既定は 30 秒)。

### ステップ 3: ドレイン実行の確認

ドレイン処理が成功したことを確認するには、次のいずれかの方法を使用します。

- **クライアント ログ**: `TabBridgeClientConfiguration.txt` のログ出力で次のエントリを確認します。
    
    - `enableDraining=true; beginning graceful drain`: ドレインが開始されたことがわかります。代わりに `enableDraining=false` が表示されている場合、設定は適用されず、Bridge はドレイン処理を行わずにすぐに停止しました。
    - `BridgeDrainMetrics: outcome=natural`: すべてのジョブがタイムアウト前に完了し、プロセスが正常に終了したことを示しています。
    - `BridgeDrainMetrics: outcome=wait_elapsed`: すべてのジョブが終了する前にタイムアウトに達したことを示しています。その時点でまだ実行中だった更新は完了しませんでした。
    
    また、`drainingTimeOutInSeconds` の設定値が許容範囲外であった場合は、自動タイムアウト調整に関する警告がログに記録されるので、警告がないか確認してください。
- **Bridge のステータス**: クライアントがシャットダウンする前に実行中のジョブが完了したことを確認するには、\[ジョブ\] ページまたは Tableau Cloud の \[Bridge 抽出\] を確認します。終了前に完了しなかったジョブは失敗として表示され、手動で再実行できます。

ドレイン処理のトラブルシューティングについては、[「ドレインの問題のトラブルシューティング」](https://help.tableau.com/current/online/ja-jp/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)を参照してください。