---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e5a4e571abd98400fd606100f822d0e302c18872feafa40b8cb7b4e8fda5890
title: Service Check
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-network-service-check.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-network-service-check
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3edee950f9b6c2d8c2e536b7608ec362be45c6bf69f4ee5a90dc14fca97b98a6
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Service Check

_Service Check_​ プラグインを使用すると、Ping、FTP、HTTP などのさまざまなプロトコルとサービスを使用して確認を実行し、特定のサーバーでサービスが実行されて使用可能であるかどうかを確認できます。これにより、RPA Builder に付属する従来のエンドツーエンドの監視ツールがいくつかの要素監視チェックで強化されます。

_Service Check_​ プラグインは、​_Service Check_​ と呼ばれる 1 つの新しいアクションステップで構成されます。このアクションステップには、他のアクションステップ要素と同じ場所でアクセスできます。

## [](#プロパティ)プロパティ

**Backup Target Host (バックアップ対象ホスト)**​ プロトコルプレフィックスなしでホスト名を入力します。​_\[Target Host (対象ホスト)\]_​ に到達できない場合、代わりに ​_\[Backup Host (バックアップホスト)\]_​ が確認されます。不要な場合は空白のままにします。

**Enable Error Trace (エラートレースを有効化)**​ 確認に失敗し、このプロパティが有効になっている場合に実行される一連の​_エラートレース_​を定義できます。

**\[Iteration Count/Iteration must succeed (反復数/必要な反復成功数)\]**​ 確認を繰り返す必要がある回数と、確認に成功する必要がある回数を定義します。

**Iteration delay (反復遅延)**​ 複数の反復を定義した場合、これにより各反復間の一時停止 (ミリ秒) を指定します。

**Packet Size (kb) (パケットサイズ (kb))**​ 送信されたパッケージのペイロードが表示されます。これは、TCP Ping にのみ関連します。

**Protocol (プロトコル)**​ この確認で使用するプロトコル。使用可能な値: _\[Ping\]、\[TCP Echo\]、\[FTP\]、\[HTTP\]、\[HTTPS\]、\[SMTP\]、\[POP3\]、\[IMAP\]_​、および ​_\[TCP Portcheck\]_​。

**Target Host (対象ホスト)**​ 確認するホストの DNS 名または IP アドレスをプロトコルプレフィックスなしで入力します。

**Target Port (対象ポート)**​ 確認するポート。ウィザード内でプロトコルが選択されると、デフォルトのプロトコルが入力されます。

**Timer Mode (タイマーモード)**​ \[Record Timer (レコードタイマー)\] が有効になっていて、​_Ping_​ がループで使用されている場合、タイマー値を計算するための次のモードがあります。

- **Last (最後)**​ 測定された最後の時間が保存されます。
- **Average (平均)**​ ワークフローでは、測定されたすべての時間の平均が計算されて保存されます。
- **Min (最小)**​ 測定された最短の時間が保存されます。
- **Max (最大)**​ 測定された最長の時間が保存されます。

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Target Host (対象ホスト)**​ 確認するホストの DNS 名または IP アドレスをプロトコルプレフィックスなしで入力します。

**Backup Target Host (バックアップ対象ホスト)**​ プロトコルプレフィックスなしでホスト名を入力します。​_\[Target Host (対象ホスト)\]_​ に到達できない場合、代わりに ​_\[Backup Host (バックアップホスト)\]_​ が確認されます。不要な場合は空白のままにします。

**Target Port (対象ポート)**​ 確認するポート。ウィザード内でプロトコルが選択されると、デフォルトのプロトコルが入力されます。

**Packet Size (パケットサイズ)**​ 送信されたパッケージのペイロードが表示されます。これは、TCP Ping にのみ関連します。

_Service Check_​ が​_制御ブロック_​の ​_\[File Controlled Loop\]_​ 内にある場合、​**サフィックス**​を使用できます。これで、各ループ中にサフィックスが ​_Service Check_​ の名前に追加されます。各サフィックスは、​_File Controlled Loop_​ でインポートされたファイルの列エントリです。

## [](#アウトバウンド変数)アウトバウンド変数

**\[Time (時間)\]**​ では、測定時間が提供されます。

## [](#ウィザード)ウィザード

_Service Check_​ では、指定した ​_\[Port (ポート)\]_​ で指定した ​_\[Target Host (対象ホスト)\]_​ に接続され、選択したプロトコルのデフォルトのハンドシェイクが実行されます。​_\[Iteration Count (反復数)\]_​ で定義された回数だけ試行されます。​_\[Record Timer (レコードタイマー)\]_​ をアクティブ化している場合、確認の応答時間がタイマーとして記録され、サーバーに送信されます。レポートに表示される名前は、アクションステップの名前に対応します。

定義された試行回数を超えても確認が成功しない場合、確認は失敗し、​_\[Backup Host (バックアップホスト)\]_​ で再度試行されます。​_\[Backup Host (バックアップホスト)\]_​ も失敗した (または項目が空になっている) 場合、​_エラートレース_​が作成されて記録されます。​_エラートレース_​は、適切なボタンをクリックして定義できます。

_\[Define Error Traces (エラートレースを定義)\]_​ を使用して、​_エラートレース_​を定義できます。これは、失敗時に実行される一連の確認です。この各確認は ​_Service Check_​ に似ていますが、そのプロパティは ​_\[Protocol (プロパティ)\]_​、​_\[Target Host (対象ホスト)\]_​、​_\[Port (ポート)\]_​、​_\[Timeout (タイムアウト)\]_​ のみです。 _エラートレース_​ではプロトコルとして ​_Traceroute_​ も使用でき、これにより、標準のトレースルートコマンドが実行されて結果が記録されます。

新しい​_エラートレース_​を作成するには、単に空の行をクリックします。次に、​_\[Protocol (プロトコル)\]_​ を選択し (​_エラートレース_​の場合は ​_Traceroute_​ を使用可能)、​_\[Target Host (対象ホスト)\]_​ と ​_\[Port (ポート)\]_​ を指定して、必要に応じて ​_\[Timeout (タイムアウト)\]_​ を変更できます。終了したら、​**_Enter_**​ キーを押すか、​_\[OK\]_​ をクリックします。これを必要な回数繰り返して、必要に応じて​_エラートレース_​をいくつでも作成できます。