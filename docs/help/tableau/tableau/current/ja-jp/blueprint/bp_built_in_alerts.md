---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9658bc653a5a401a6481c4fd6641a087b885291323802f135c979dc80f044f14
title: 組み込まれているアラート機能
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a926b83a09a6445ad7c91d70b255929825bc01dbcfbd6c7db979fc1c0ee58e
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[メイン コンテンツに進む](#main-content)

# 組み込まれているアラート機能

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

## Tableau Server

Tableau Server のプロセスがダウンした場合、ダウンしたプロセスによっては Tableau Server が縮退状態になり、障害が発生することもあります。Tableau Server ではインストールと構成 ([Windows](https://help.tableau.com/current/server/ja-jp/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)) の時点で、指定されたメール配信リストに[システムのアラートや障害](https://help.tableau.com/current/server/ja-jp/email.htm)に関して通知できるように、[SMTP メールサーバーの構成](https://help.tableau.com/current/server/ja-jp/config_smtp.htm)が行われます。システムのアラートを有効にすると、プロセスの開始、ダウン、フェールオーバーのイベントや、ドライブ空き容量の制限についてメールで通知されます。推奨設定は以下をご覧ください。

![サーバー イベントのメール通知を設定するためのダイアログ。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_built_in_alerts.png)

ベストプラクティスによる推奨事項

Tableau サービスマネージャーでシステム健全性の監視を有効にして、プロセスの開始、ダウン、フェールオーバーのイベントや、ライセンスの使用状況、ディスク空き容量に関する通知を受けるようにします。通知先には個人のメールアドレスではなく、管理者のメール配信グループを使用しましょう。[Resource Monitoring Tool](https://help.tableau.com/current/server/ja-jp/rmt-intro.htm) を使用している場合は、しきい値を常に同期しておいてください。

## Tableau Cloud

Tableau Cloud サイト管理者は、Tableau がインシデントを作成、更新、解決したときにメールまたは SMS で通知を受け取れるようにするには、[Salesforce Trust](https://status.salesforce.com/products/tableau) の更新をサブスクライブする必要があります。[Salesforce Trust](https://status.salesforce.com/products/tableau) ページにアクセスすると、いつでもシステムのステータスを確認できます。

Tableau Cloud サイト管理者は抽出更新の失敗に備えて、スケジュールされていた抽出更新が正常に完了しなかった場合に、Tableau Cloud がデータソースの所有者にメールを送信するよう設定しておいてください。その後、データ ソース所有者は、アカウント設定で個別にオプト アウトできます。詳しくは、「[抽出の更新に失敗した場合に所有者に通知する](https://help.tableau.com/current/online/ja-jp/to_refresh_enable_emails.htm)」をご覧ください。Tableau Bridge を通して更新されるデータ ソースの場合、複数の通知方法があります。詳細については、「[Bridge の電子メール アラートの管理](https://help.tableau.com/current/online/ja-jp/to_bridge_alerts.htm)」を参照してください。