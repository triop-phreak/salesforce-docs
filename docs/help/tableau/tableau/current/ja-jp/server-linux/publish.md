---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 058b6157e9807ea3846da4669b774827441ce00c583707661130779495d52e57
title: 抽出更新スケジュール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7442bb96b38cde01f7be7510c5f3bfe9e5108cf7809292ec9cf86bdeacef92ce
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 抽出更新スケジュール

Tableau Desktop の作成者およびデータ管理者は、_抽出_を作成およびパブリッシュできます。抽出は、元のデータのコピーまたはサブセットです。抽出はデータ エンジンにインポートされるため、抽出に接続するワークブックは一般的に、ライブ データへ接続するワークブックより早く実行できます。また、抽出によって機能性も向上します。

## 抽出を更新する前に

抽出の更新が Tableau 10.4 以前で作成された抽出 (つまり、.tde 抽出) で実行されると、抽出は自動的に .hyper 抽出にアップグレードされます。.hyper 抽出に更新する利点は多数ありますが、Tableau Desktop の以前のバージョンでは抽出を開けなくなります。Tableau 2024.2 は、.tde ベースのコンテンツを開くことができる最後のバージョンです。詳細については、[.hyper 形式への抽出のアップグレード](https://help.tableau.com/current/server-linux/ja-jp/extracting_upgrade.htm)を参照してください。

## 更新スケジュールの設定

サーバー管理者は、抽出の更新タスクのスケジュールを有効化でき、その後、スケジュールの作成、変更、再割り当てができます。管理者がサーバー上で変更する一般的なスケジュールのオプションは、Tableau Desktop ユーザーが抽出をパブリッシュするときのパブリッシュ プロセスの一部として利用できます。

作成されたスケジュールには次のオプションがあります。

優先度

優先度は、更新タスクが実行される順序を決定します。0 が最高優先度、100 が最低優先度を指します。優先度はデフォルトで 50 にセットされています。

実行モード

実行モードは、Tableau Server バックグラウンダー プロセスに対し、更新を並列または連続で行うかどうかを示します。並列で実行するスケジュールでは使用可能なすべてのバックグラウンダー プロセスを使用し、シリアル スケジュールは 1 つのバックグラウンダー プロセスでのみ実行されます。ただし、スケジュールには 1 つ以上の更新タスクを含めることができ、各タスクでは並列モードかシリアル モードかにかかわらず、1 つのバックグラウンダー プロセスのみを使用します。つまり、並列実行モードのスケジュールでは、**使用可能な**すべてのバックグラウンダー プロセスを使用してその下にあるタスクを並列で実行しますが、各タスクでは 1 つのバックグラウンダー プロセスのみを使用します。シリアル スケジュールでは、1 つのバックグラウンダー プロセスのみを使用して一度に 1 タスクのみを実行します。

既定では、更新タスクをできるだけ速く終わらせるために、実行モードは "パラレル" にセットされています。大規模なスケジュールにより他のスケジュールの実行できない場合、実行モードを「連続」(および低い優先度) に設定することがあります。

頻度

頻度を毎時、毎日、毎週、または毎月にセットできます。

[スケジュールの作成または変更](https://help.tableau.com/current/server-linux/ja-jp/schedule_manage_create.htm)を参照してください。

## 手動での抽出の更新

Tableau Server の Web 環境では、サーバーとサイトの両方の管理者は、\[スケジュール\] ページで、抽出の更新をオンデマンドで次のように実行できます。

- スケジュールを選択し、\[アクション\]、\[今すぐ実行\] の順にクリックします。

また、tabcmd `refreshextracts` コマンドで、コマンド ラインから抽出の更新を行うことができます。詳細については、[tabcmd コマンド](https://help.tableau.com/current/server-linux/ja-jp/tabcmd_cmd.htm)を参照してください。

## Tableau Desktop から抽出を更新する

Tableau Desktop ユーザーはパブリッシュおよび所有する抽出を更新できます。これは、次の方法で実行できます。

- パブリッシュ時:作成者は抽出を使用するワークブックまたはデータ ソースをパブリッシュするとき、サーバー更新スケジュールを追加することができます。更新には、完全更新と増分更新があります。
    
    増分更新は、日付、日付/時刻、またはタイムスタンプなど整数のデータ型がある抽出の列を参照します。Tableau はこの列を使用して、抽出に追加する必要がある新しい行を識別します。詳細については、Tableau ヘルプの[「抽出の更新」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#extracting_refresh.htm)および[「ワークブックをパブリッシュしながら抽出の更新をスケジュールする」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#publish_workbooks_schedules.htm)を参照してください。
- **ユーザー インターフェイス:** Tableau Desktop の \[ソースから更新\]、\[ファイルからデータを追加\]、および \[データ ソースからデータを追加\] コマンドを使用すると、Tableau Server への追加をアップロードしたり、抽出を更新したりできます。Tableau Server に参照元データへのアクセスに必要な十分な認証資格情報がない場合、ユーザーがこれを行うことができます。詳細については、Tableau ヘルプの[「Tableau Server での抽出の更新」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#extracting_push.htm)を参照してください。
- **データ抽出コマンド ライン ユーティリティ:**データ抽出コマンド ライン ユーティリティは、Tableau Desktop と共にインストールします。パブリッシュする抽出の追加や更新にこれを使用できます。詳細については、Tableau ヘルプの[「Tableau Data Extract コマンド ライン ユーティリティ」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#extracting_TDE.htm)を参照してください。

## このセクションの他の記事