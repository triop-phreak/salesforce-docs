---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 638d204efa686d24b9f2c59f11056d9846454c7a7840039f30476eb02d1bf0ef
title: デプロイされたアプリケーションの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/managing-deployed-applications.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 23f95c8d23a7acaa8f94499faeed7d962d816e59b8f96b8fc269a00ac28fef7f
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# デプロイされたアプリケーションの管理

アプリケーションをデプロイした後は、Runtime Manager コンソールを使用して実行中のアプリケーションを監視および管理できます。使用できる管理機能は、使用している​[デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)​によって異なります。

Runtime Manager コンソールの基本管理ツールにより、以下の作業を行うことができます。

- [アプリケーションの起動、停止、削除](#start_stop_delete_app)
- [アプリケーションの状況の状態の表示](#status_states)
- [アプリケーションの更新](#update_application)
- [アプリケーションの監視とトラブルシューティング](https://docs.mulesoft.com/jp/runtime-manager/monitoring)

[独自のサーバー](https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers)​にデプロイされたアプリケーションでは、次も可能です。

- [サーバーの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)
- [クラスターとサーバーグループの作成](https://docs.mulesoft.com/jp/runtime-manager/server-group-create)
- [Runtime Manager から外部の分析ソフトウェアへのデータの送信](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
- [個々のフローの管理](https://docs.mulesoft.com/jp/runtime-manager/flow-management)

[CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-manage-apps)​ にデプロイされたアプリケーションでは、次も可能です。

- [アプリケーションアラートの設定](https://docs.mulesoft.com/cloudhub-2/ch2-config-app-alerts)
- [アプリケーションスケジュールの管理](https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules)
- [アプリケーションプロパティの追加](https://docs.mulesoft.com/cloudhub-2/ch2-manage-props)
- [デプロイ済みアプリケーションのログデータの表示](https://docs.mulesoft.com/cloudhub-2/ch2-view-logs)
- [デプロイ済みアプリケーションの診断データの表示](https://docs.mulesoft.com/cloudhub-2/ch2-view-diag)
- [Object Store v2 の使用](https://docs.mulesoft.com/cloudhub-2/ch2-clustering#cloudhub-2-0-clustering-and-object-store-v2)

[CloudHub](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub)​ にデプロイされたアプリケーションでは、次も可能です。

- [通知の管理](https://docs.mulesoft.com/cloudhub/notifications-on-runtime-manager)
- [インサイトを使用した Mule アプリケーションでのビジネストランザクションとイベントのトラブルシューティング](https://docs.mulesoft.com/jp/runtime-manager/insight)
- [キューの管理](https://docs.mulesoft.com/cloudhub/managing-queues)
- [スケジュールの管理](https://docs.mulesoft.com/cloudhub/managing-schedules)
- [アプリケーションプロパティを安全に隠す](https://docs.mulesoft.com/cloudhub/secure-application-properties)
- [アプリケーションログデータの表示](https://docs.mulesoft.com/cloudhub/viewing-log-data)
- [CloudHub ワーカーの監視](https://docs.mulesoft.com/cloudhub/worker-monitoring)
- [オブジェクトストアを使用したアプリケーションデータの管理](https://docs.mulesoft.com/cloudhub/managing-application-data-with-object-stores)

[Anypoint Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/)​ にデプロイされたアプリケーションでは、次も可能です。

- [アプリケーションスケジュールの管理](https://docs.mulesoft.com/runtime-fabric/latest/manage-schedules)
- [アプリケーションプロパティ値の保護](https://docs.mulesoft.com/runtime-fabric/latest/protect-app-properties)
- [アプリケーションのバージョン管理の確認](https://docs.mulesoft.com/runtime-fabric/latest/app-versioning)

## [](#applications-アプリケーション-タブ)\[Applications (アプリケーション)\] タブ

Runtime Manager では、「アプリケーション」とは Mule Runtime Engine (Mule) または API ゲートウェイランタイムインスタンスで実行中の Mule アプリケーションを指します。インスタンスは CloudHub、組織のオンプレミスサーバー、サーバーのグループ、またはサーバークラスターで実行されている場合があります。

**\[Applications (アプリケーション)\]**​ メニューでは、アカウントにある現在デプロイ済みで実行中のアプリケーションをすばやく参照できます。エントリをクリックして追加情報を表示するか (下記参照)、​**\[Manage Application (アプリケーションを管理)\]**​ をクリックしてアプリケーションの​[ダッシュボード](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards)​および設定ページを参照します。

![AMC\_ManageApplication](/mulesoft/current/ja-jp/runtime-manager/_images/amc-manageapplication.png)

アプリケーションを少なくとも 1 つ作成した後、ここにアプリケーションがリストされます。

サーバーグループにデプロイされたアプリケーションはグループ内のすべてのサーバーで実行されます。

## [](#servers-サーバー-タブ)\[Servers (サーバー)\] タブ

このタブは、オンプレミスサーバーにアプリケーションをデプロイする場合にのみ使用します。CloudHub ワーカーはここに表示されません。

Runtime Manager では、サーバーとは CloudHub (オンプレミスまたは別のクラウドサーバー) 以外の場所にある Mule または API ゲートウェイインスタンスを指し、最初に Runtime Manager コンソールで登録する必要があります。サーバーを登録して設定したら、​**\[Applications (アプリケーション)\]**​ タブでアプリケーションをサーバーにデプロイできます。

![AMC\_Servers](/mulesoft/current/ja-jp/runtime-manager/_images/amc-servers2.png)

**\[Servers (サーバー)\]**​ タブから、次のオプションのいずれかを選択し、これらのタスクを実行します。

- Add a Server (サーバーを追加) (Runtime Manager コンソールでサーバーを登録する)
- Start Mule or API gateway (Mule または API ゲートウェイを開始)
- Create a server group (サーバーグループを作成)
- Create a cluster (クラスターを作成)
- Add and remove servers from a server group (サーバーをサーバーグループに追加および削除)
- Add and remove servers from a cluster (サーバーをクラスターに追加および削除)
- Stop an application on a server (サーバー上のアプリケーションを停止)
- Delete a server, server group or cluster (サーバー、サーバーグループ、またはクラスターを削除)

このタブのオプションについての詳細は、​[「サーバー、サーバーグループ、クラスター」](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)​を参照してください。

## [](#環境の切り替え)環境の切り替え

組織に複数の環境がある場合、環境を切り替えることができます。

1. Runtime Manager の任意の画面で、画面の左上隅に表示される現在の環境をクリックします。
2. 切り替え先の環境を選択します。
3. **\[Switch (切り替え)\]**​ をクリックします。

![managing deployed applications 0e10f](/mulesoft/current/ja-jp/runtime-manager/_images/managing-deployed-applications-0e10f.png)

## [](#start_stop_delete_app)アプリケーションの開始、再起動、停止、削除

1. **\[Applications (アプリケーション)\]**​ で、アプリケーション名をクリックして画面右側の管理パネルで開きます。
2. \[status (状況)\] の隣にある下矢印をクリックします (メニューはアプリケーションの現在の状態によって異なります)。
    
    ![AMC\_StopStartDeleteApp](/mulesoft/current/ja-jp/runtime-manager/_images/amc-restartapp.png)
3. 実行するアクションをクリックします。  
    
    - **Start (開始)**
        
        停止中のアプリケーションを開始します。
    - **Restart (再起動)**
        
        すでに開始されているアプリケーションをリセットします。アプリケーションがデプロイされていない場合は、アプリケーションの ZIP ファイルがサーバーに送られて、サーバー上でアプリケーションが開始されます。
    - **Stop (停止)**
        
        実行中のアプリケーションを停止します。
    - **Delete (削除)**
        
        アプリケーションを削除します。

アプリケーションをオンプレミスのクラスターにデプロイすると、Runtime Manager は各サーバーでアプリケーションを同時に開始/終了/削除します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">CloudHub では、アプリケーションを削除すると、コンソールからログデータにアクセスできなくなります。CloudHub では、古いログデータはパージされる前に一定期間アーカイブされます。そのため、必要に応じてデータを復元できます。詳細は、 <a href="https://help.mulesoft.com">MuleSoft ヘルプセンター</a>​でサポートケースを開いてください。</td></tr></tbody></table>

## [](#status_states)状況の状態

**\[Status (状況)\]**​ 列の情報は、コンテキストによって異なります。

- [アプリケーションの状況の状態](#application_status_states)
- [アプリケーションのデプロイメントの状態](#application_deploy_states)
- [レプリカの状況の状態](#replica_status_states)
- [サーバーの状況の状態](#server_status_states)
- [サーバーグループの状況の状態](#server_groups_status_states)
- [クラスターの状況の状態](#cluster_status_states)

### [](#application_status_states)アプリケーションの状況の状態

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 10%;">
<col style="width: 30%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アイコン</th>
<th class="tableblock halign-left valign-top">State (状態)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-a665b.png" alt="managing deployed applications a665b">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Stopped (停止)</strong>​</p>
</li>
<li>
<p><strong>Not Running (非実行中)</strong>​</p>
</li>
<li>
<p><strong>Undeployed (アンデプロイ済み)</strong>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションは実行されていません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-515a4.png" alt="managing deployed applications 515a4">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Starting (開始中)</strong>​</p>
</li>
<li>
<p><strong>Stopping (停止中)</strong>​</p>
</li>
<li>
<p><strong>Undeploying (アンデプロイ中)</strong></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションは他の状態へ移行中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/console-overview-green-circle.png" alt="console_overview_green_circle"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Started (開始済み)</strong>​</p>
</li>
<li>
<p><strong>Running (実行中)</strong>​</p>
</li>
<li>
<p><strong>Updated (更新済み)</strong></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションは正常に動作しているか、または更新されました。</p>
</div>
<div class="paragraph">
<p>アプリケーションは少なくとも 1 つのクラスターノードで実行されている場合に [Started (開始済み)] と表示します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/console-overview-red-circle.png" alt="console_overview_red_circle"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>Deployment Failed (デプロイ失敗)</strong>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのデプロイメントが失敗しました。</p>
</div>
<div class="paragraph">
<p>障害の原因がコンソールに表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-ab70d.png" alt="managing deployed applications ab70d">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの更新が失敗しました。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#application_deploy_states)アプリケーションのデプロイメントの状態

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 10%;">
<col style="width: 30%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アイコン</th>
<th class="tableblock halign-left valign-top">State (状態)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-a665b.png" alt="managing deployed applications a665b">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Deleted (削除済み)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションが削除されています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-515a4.png" alt="managing deployed applications 515a4">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Applying (適用中)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションは他の状態へ移行中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/console-overview-green-circle.png" alt="console_overview_green_circle"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Applied (適用済み)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションは正常に動作しているか、または更新されました。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/console-overview-red-circle.png" alt="console_overview_red_circle"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Failed (失敗)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのデプロイメントが失敗しました。</p>
</div>
<div class="paragraph">
<p>障害の原因がコンソールに表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-de1b7.png" alt="managing deployed applications de1b7">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Unknown (不明)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーがプラットフォームに応答しないので、アプリケーションの状況は不明です (オンプレミスデプロイメントの場合のみ)。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#replica_status_states)レプリカの状況の状態

\[Replica (レプリカ)\] の状況は、Runtime Fabric にデプロイされたアプリケーションにのみ適用されます。これらの状況は、新規設定または変更した設定をデプロイ済みのアプリケーションに適用する場合に表示されます。​[「アプリケーションデプロイメントのバージョン設定」](https://docs.mulesoft.com/runtime-fabric/latest/app-versioning)​を参照してください。

\[Replica (レプリカ)\] の状況は次のとおりです。

- **Started (開始済み)**​ (緑)
    
    レプリカはトラフィックを受信しています。
- **Pending (保留中)**
    
    レプリカは開始を待機中です。
- **Starting (開始中)**
    
    レプリカでプロセスを開始中です。
- **Deleting (削除中)**
    
    レプリカの削除が進行中です。
- **Deleted (削除済み)**
    
    レプリカが削除されました。
- **Stopping (停止中)**
    
    レプリカが停止中です。
- **Stopped (停止)**
    
    レプリカは停止しています (トラフィックを受信していません)。
- **Failed (失敗)**​ (赤)
    
    設定のデプロイに失敗しました。
- **Recovering (回復中)**​ (赤)
    
    レプリカは終了後に再起動しようとしています。

### [](#server_status_states)サーバーの状況の状態

- **Connected (接続済み)**
    
    サーバーを使用できます。
- **Created (作成済み)**
    
    サーバーは最近システムに登録され、一度も接続されていません。
- **Running (実行中)**
    
    サーバーは稼働中で、要求を受け入れています。
- **Disconnected (切断済み)**
    
    サーバーは現在使用できませんが、登録済みで接続可能です。

### [](#server_groups_status_states)サーバーグループの状況の状態

- **Connected (接続済み)**
    
    サーバーグループ内のすべてのサーバーが接続済みです。
- **Created (作成済み)**
    
    サーバーグループが作成されました。
    
    この状態は、グループを作成してから \[Empty (空)\] 状態になるまで一時的に発生します。
- **Disconnected (切断済み)**
    
    サーバーグループ内のすべてのサーバーが使用不可です。この状態は、ネットワークがダウンするか、グループ内の 1 つ以上のサーバーに障害がある場合に発生します。
- **Empty (空)**
    
    現在このグループに割り当てらているサーバーはありません。
- **Partial (一部)**
    
    グループ内の 1 つ以上のサーバーの状態が異なります。
- **Running (実行中)**
    
    サーバーグループ内のすべてのサーバーが実行中です。

### [](#cluster_status_states)クラスターの状況の状態

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 10%;">
<col style="width: 30%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アイコン</th>
<th class="tableblock halign-left valign-top">State (状態)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/status-green.png" alt="緑"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのノードが実行中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/status-yellow.png" alt="黄色"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>少なくとも 1 つのクラスターノードが実行中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/status-yellow.png" alt="黄色"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>通信に関する問題ありで実行中</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのノードが実行中ですが、ノード間に通信の問題があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/runtime-manager/_images/managing-deployed-applications-a665b.png" alt="managing deployed applications a665b">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Disconnected (切断済み)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのノードが切断済みです。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/runtime-manager/_images/status-black.png" alt="黒"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成済み</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバー/ノードはプラットフォームに登録されていますが、開始されていません。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#アプリケーション管理パネル)アプリケーション管理パネル

**\[Applications (アプリケーション)\]**​ タブで任意のアプリケーションを選択すると、右側にパネルが開きます。ここにアプリケーションに関する追加情報が表示され、アプリケーションの設定にアクセスできます。

![ダッシュボード](/mulesoft/current/ja-jp/runtime-manager/_images/dashboard-ch.png)

管理パネルに表示される内容は、アプリケーションが ​[CloudHub](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub)​ と​[自分のサーバー](https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers)​のどちらにデプロイされているかによって異なります。

- CloudHub にあるアプリケーションには、アプリケーションが実行されている CloudHub ワーカーに関する情報が表示されます。
- クラスターおよびサーバーグループにデプロイされているアプリケーションには、サーバーのリストとそれぞれの状況が表示されます。

状況、最終変更日時、デプロイされたアプリケーション ZIP ファイルが常に表示されます。​**\[Choose File (ファイルを選択)\]**​ ボタンを使用すると、アプリケーション ZIP ファイルを変更できます。

**\[Manage Application (アプリケーションを管理)\]**​ ボタンを使用すると、さらに詳細なアプリケーション設定を表示して管理できます。

![managing deployed applications 38b94](/mulesoft/current/ja-jp/runtime-manager/_images/managing-deployed-applications-38b94.png)

アプリケーションの設定ページでは、​**\[Dashboard (ダッシュボード)\]**​ ボタンを使用して、アプリケーションの完全な詳細ダッシュボードを表示できます。​[「ダッシュボードの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards)​を参照してください。

![managing deployed applications 107ad](/mulesoft/current/ja-jp/runtime-manager/_images/managing-deployed-applications-107ad.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>[Dashboard (ダッシュボード)]</strong>​ オプションは Titanium サブスクリプションでのみ利用できます。</td></tr></tbody></table>

**\[Insight (インサイト)\]**​ ボタンを使用すると、トランザクションレベルのデータが表示できます。​[「インサイト」](https://docs.mulesoft.com/jp/runtime-manager/insight)​を参照してください。

![managing deployed applications 76124](/mulesoft/current/ja-jp/runtime-manager/_images/managing-deployed-applications-76124.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ダッシュボードとインサイトは、Anypoint Platform Private Cloud Edition では現在使用できない機能です。​<a href="https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies" class="xref page">「デプロイメントオプション」</a>​を参照してください。</td></tr></tbody></table>

## [](#アプリケーションの監視)アプリケーションの監視

アプリケーションのイベントやサーバーまたは仮想サーバーのパフォーマンスを監視するためのツールは、​[デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)​によって異なります。​[「アプリケーションの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​を参照してください。

## [](#update_application)アプリケーションの更新

アプリケーションに変更を加えた場合、新しいバージョンをデプロイする手順は、次のとおりです。

1. \[Deployment (デプロイメント)\] 画面で ​**\[Choose file (ファイルを選択)\]**​ をクリックします。
2. **\[Import file from Exchange (Exchange からファイルをインポート)\]**​ または ​**\[Upload file (ファイルをアップロード)\]**​ を選択します。
3. **\[Apply changes (変更を適用)\]**​ をクリックします。  
    数秒以内にアプリケーションが再デプロイされます。再デプロイ中はアプリケーションの状況インジケーターが青に変わり、デプロイメントが完了すると緑に変わります。
4. CloudHub にデプロイされたアプリケーションの場合は、​**\[Logs (ログ)\]**​ をクリックするとアプリケーションの再デプロイメントをライブで確認できます。

アプリケーションをオンプレミスのクラスターにデプロイすると、Runtime Manager は各サーバーに新しいアプリケーションバージョンを同時にインストールします。

Runtime Fabric にデプロイされたアプリケーションを更新する場合は、​[「Runtime Fabric でのアプリケーションのバージョン管理」](https://docs.mulesoft.com/runtime-fabric/latest/app-versioning)​を参照してください。

### [](#猶予期間)猶予期間

アプリケーションを停止、再起動、更新、再デプロイ、終了すると、CloudHub はアプリケーションを Mule から削除しようとしますが、処理中のメッセージが配信されるの待つためのタイムアウト期間が 2 分間あります。その期間の後、CloudHub はインスタンス全体をシャットダウンします。

## [](#アラート)アラート

デプロイメントの失敗やアプリケーションの削除など、アプリケーションに特定のイベントが発生した場合に送信されるメールアラートをセットアップできます。これらのアラートは、特定のアプリケーションまたはすべてのアプリケーションにリンクすることができます。詳細については​[「アラート」](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)​を参照してください。

アラートを作成する権限がない場合でも、メールアラートを受信するかどうかを指定できます。

このビューからアラートをオフに切り替えると、現在 (サインイン済み) のユーザーに対してのみオフに切り替わります。他のユーザーのアラートはアクティブのままです。

## [](#関連情報)関連情報

- [CloudHub でのアプリケーションの管理](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub)
- [サーバー、サーバーグループ、クラスター](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)
- [Runtime Manager から外部の分析ソフトウェアへのデータの送信](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [アプリケーションとサーバーの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [クラスタリング](https://docs.mulesoft.com/cloudhub/cloudhub-fabric)
- [キューの管理](https://docs.mulesoft.com/cloudhub/managing-queues)
- [スケジュールの管理](https://docs.mulesoft.com/cloudhub/managing-schedules)
- [オブジェクトストアを使用したアプリケーションデータストレージの管理](https://docs.mulesoft.com/cloudhub/managing-application-data-with-object-stores)
- [アプリケーションプロパティを安全に隠す](https://docs.mulesoft.com/cloudhub/secure-application-properties)
- [Virtual Private Cloud](https://docs.mulesoft.com/cloudhub/virtual-private-cloud)
- [侵入テストポリシー](https://docs.mulesoft.com/cloudhub/penetration-testing-policies)
- [Runtime Fabric でのアプリケーションのバージョン管理](https://docs.mulesoft.com/runtime-fabric/latest/app-versioning)