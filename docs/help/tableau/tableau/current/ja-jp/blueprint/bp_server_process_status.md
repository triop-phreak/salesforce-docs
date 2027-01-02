---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 427aec589774df17fa499433e8be393080583f3faa55efe2028041ce898b42da
title: Tableau Server プロセスのステータス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ec5513cea020b4b9e896b4a8e2a5c8b97791c20d83e515b7b86b511d0122557
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server プロセスのステータス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

注: このトピックは、Tableau Server にのみ適用されます。

Tableau Server が正常に稼働しているとき、大半のサーバープロセスはアクティブ、ビジー、パッシブ (リポジトリ) のいずれかの状態になります。サーバープロセスが取り得るステータスの一覧を以下に挙げます。

- アクティブ — サーバープロセスは正常に動作しています。アクティブの場合にどのような状態があり得るかについて詳しくは、「[サーバープロセスのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/service_status_troubleshoot.htm)」の「ファイルストア」をご覧ください。

- ビジー — サーバープロセスは何かのタスクを処理しています。詳しくは、「[サーバープロセスのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/service_status_troubleshoot.htm)」の「ファイルストア」と「リポジトリ」をご覧ください。

- パッシブ — リポジトリがパッシブモードになっています。

- ライセンスなし — サーバープロセスにライセンスがありません。

- ダウン — サーバープロセスがダウンしています。この意味合いはプロセスによって異なります。

- ステータスを使用できません — Tableau Server はサーバープロセスのステータスを判別できません。

サーバープロセスのステータスを調べるには、[Tableau Server のステータスのページ](https://help.tableau.com/current/server/ja-jp/service_viewstatus.htm)か、[Tableau サービスマネージャーのステータスのページ](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)をご覧ください。これらのページには Tableau Server プロセスのほか、サーバープロセスが正常に実行されていない場合のトラブルシューティングに関するページへのリンクが記載されています。プロセスのステータス インジケーターにカーソルを合わせると、ツールヒントでプロセスが実行中のノード名とポートが表示されます。  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_server_process_status_635x369.png)

2019.3 以降、[Tableau Advanced Management](https://help.tableau.com/current/server/ja-jp/itm_intro.htm) の一部としてライセンスされる [Resource Monitoring Tool](https://help.tableau.com/current/server/ja-jp/rmt-intro.htm) を利用すると、全機能の Web ユーザーインターフェイスで、サーバープロセスのステータスも含めて Tableau Server の健全性を総合的に調べることができます。Resource Monitoring Tool は、Tableau Server の http://{TableauServerUrl}/admin/systeminfo.xml ページを、15 秒 (既定値) おきにポーリングしてステータスを確認します。3 回の連続したポーリング間隔で、ステータスがオフラインになっているか 30 秒以内に応答がなければ、重要のインシデントが生成されます。詳しくは、[環境のダウン](https://help.tableau.com/current/server/ja-jp/rmt-incidents-environment-down.htm)をご覧ください。

外部のエンタープライズ監視ツールを統合する場合は、Tableau サービスマネージャーの REST API を使って、各サーバープロセスの[ステータス](https://help.tableau.com/v0.0/api/tsm_api/ja-jp/docs/tsm-reference.htm#status)を取得してください。

ベストプラクティスによる推奨事項

エラーが発生した場合は、オンラインヘルプの「[サーバープロセスのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/service_status_troubleshoot.htm)」を確認し、さらに Tableau サポートの支援が必要であればログのスナップショットを作成してください。