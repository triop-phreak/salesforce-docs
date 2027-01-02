---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a6f3867bb4b7012825c7cf06c1ffa38a0b3a064430428d6e114b68e4d7a6de42
title: CloudHub でのアプリケーションの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/managing-applications-on-cloudhub.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/managing-applications-on-cloudhub
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 631ef5b3858f94ab9a4ff0c85e962553183dd0323b1250497454bede5c3ffbfe
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# CloudHub でのアプリケーションの管理

[CloudHub](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​ にアプリケーションをデプロイした後に、Runtime Manager を使用して実行時にアプリケーションを管理できます。

アプリケーションが ​[CloudHub](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​ または​[独自サーバー](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​のどちらにデプロイされているかに応じて、実行できる一連のアクションが異なります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このドキュメントは、Runtime Manager コンソールを使用して ​<a href="https://docs.mulesoft.com/jp/cloudhub/" class="xref page">CloudHub</a>​ にデプロイされたアプリケーションについてのものです。すべての種別のデプロイメントに共通する基本的な管理ツールについては、​<a href="https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications" class="xref page">「デプロイ済みアプリケーションの管理」</a>​を参照してください。プラットフォームで使用できるさまざまなデプロイメントシナリオを理解するには、​<a href="https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies" class="xref page">「デプロイメントオプション」</a>​を参照してください。</td></tr></tbody></table>

[CloudHub](https://docs.mulesoft.com/jp/cloudhub/)​ にデプロイされたアプリケーションでは、次の機能を処理できます。

- [キュー](https://docs.mulesoft.com/jp/cloudhub/managing-queues)
- [スケジュール](https://docs.mulesoft.com/jp/cloudhub/managing-schedules)
- [アプリケーションプロパティの保護](https://docs.mulesoft.com/jp/cloudhub/secure-application-properties)
- [オブジェクトストア](https://docs.mulesoft.com/jp/cloudhub/managing-application-data-with-object-stores)
- [カスタムアプリケーションアラート](https://docs.mulesoft.com/jp/cloudhub/custom-application-alerts)

## [](#アプリケーションダッシュボード)アプリケーションダッシュボード

**\[Applications (アプリケーション)\]**​ タブでいずれかのアプリケーションを選択すると、右側にパネルが開き、アプリケーションの追加情報を参照したり、設定にアクセスしたりできます。

![ダッシュボード](/mulesoft/current/ja-jp/cloudhub/_images/dashboard-ch.png)

このダッシュボードに表示される内容は、アプリケーションが ​[CloudHub](https://docs.mulesoft.com/jp/cloudhub/)​ と ​[Mule](https://docs.mulesoft.com/jp/runtime-manager/managing-applications-on-your-own-servers)​ のどちらにデプロイされているかによって異なります。

CloudHub にデプロイされているアプリケーションの場合は、状況、最終変更日時、デプロイされたアプリケーション ZIP ファイルが表示されます。ZIP ファイルは、このメニューから ​**\[Choose File (ファイルを選択)\]**​ ボタンを使用して変更できます。

また、アプリケーションが実行されている CloudHub ワーカーに関する追加情報として、Mule バージョン、ワーカーサイズ、ワーカー数、リージョンも表示されます。さらに、ログとインサイトを表示するボタンと ​**\[Manage Application (アプリケーションを管理)\]**​ メニューを開くボタンも表示されます。

## [](#アプリケーション設定にアクセスする)アプリケーション設定にアクセスする

1. [Anypoint Platform](https://anypoint.mulesoft.com)​ にサインインし、Runtime Manager の ​**\[Applications (アプリケーション)\]**​ タブを表示します。
2. CloudHub で実行されているアプリケーションのいずれかを選択して、右側のパネルを開きます。
3. 右側のパネルで、​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックして、アプリケーションの設定を開きます。

![「Manage Application (アプリケーションを管理)」](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-manage-application.png)

このメニューでは、デプロイ時に定義できる多くの設定を変更できます。CloudHub 上のアプリケーションの場合は、ログデータ、インサイト、アラート、キューにアクセスし、スケジュールとアプリケーションデータのセットアップと管理を実行できます。また、​**\[Alerts History (アラート履歴)\]**​ タブも表示できます。このタブには、このアプリケーションでトリガーされたアラートの記録が表示されます。詳細は、​[「Runtime Manager のアラート」](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アプリケーションのデプロイ後は名前を変更することはできません。名前を変更するには、削除してから新しい名前でアプリケーションを再デプロイしてください。</td></tr></tbody></table>

## [](#アプリケーションの監視)アプリケーションの監視

アプリケーションが CloudHub にデプロイされている場合は、アプリケーションで発生するイベントやアプリケーションが実行されている仮想サーバーのパフォーマンスを監視するための充実したツール群があります。詳細は、​[「アプリケーションの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​を参照してください。

## [](#異なるリージョンへの再デプロイ)異なるリージョンへの再デプロイ

アカウントでグローバルデプロイメントが有効になっている場合は、CloudHub デプロイメントに異なるリージョンを選択できます。 . 設定ページで、​**\[Runtime (ランタイム)\]**​ セクションを選択し、ドロップダウンメニューから目的のリージョンを選択します。 . リージョンを選択した後に ​**\[Apply Changes (変更を適用)\]**​ ボタンをクリックすると、新しいリージョンでアプリケーションが再起動されます。

![SetRegion](/mulesoft/current/ja-jp/cloudhub/_images/setregion.png)

システム管理者は、\[Account Settings (アカウント設定)\] の ​**\[Organization (組織)\]**​ タブで​[デフォルトのリージョンを設定](https://docs.mulesoft.com/jp/cloudhub/managing-cloudhub-specific-settings)​できますが、アプリケーションがデプロイされると、その設定を必要に応じて上書きできます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ヨーロッパにデプロイされたアプリケーションのドメインは、自動的に ​<code>http://myapplicationdomain.eu.cloudhub.io</code>​ に更新されます。</td></tr></tbody></table>

## [](#アプリケーションの拡張)アプリケーションの拡張

**\[Worker size (ワーカーサイズ)\]**​ ドロップダウンからオプションを選択し、​**\[Apply Changes (変更を適用)\]**​ ボタンをクリックすることで、アプリケーションを動的に拡張できます。アプリケーションでは、指定したワーカーサイズとワーカー数が使用されます。複数のワーカーのデプロイについての詳細は、​[「CloudHub ワーカー」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-architecture#cloudhub-workers)​を参照してください。

![WorkerSize](/mulesoft/current/ja-jp/cloudhub/_images/workersize.png)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">デフォルトでは、すべてのアプリケーションは任意のサイズの最大 4 つのワーカーに制限されています。無料アカウントと Professional アカウントでは、アプリケーションごとに 1 つのワーカーに制限されています。ワーカー数や vCore 容量を増やす必要がある場合は、サブスクリプションを変更してください。1 つのドメインに対して 5 つ以上のワーカーが必要な場合は、直接 <a href="https://help.mulesoft.com">MuleSoft ヘルプセンター</a>​までお問い合わせください。</td></tr></tbody></table>

## [](#デプロイしたアプリケーションのコピーをダウンロードする)デプロイしたアプリケーションのコピーをダウンロードする

最後にデプロイしたアプリケーションアーカイブは、常にコンソールからダウンロードできます。 アプリケーションアーカイブをダウンロードするには、アプリケーションの ​**\[Settings (設定)\]**​ ページにある ​**\[Application File (アプリケーションファイル)\]**​ 内のリンクをクリックします。

![DownloadAppFile](/mulesoft/current/ja-jp/cloudhub/_images/downloadappfile.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">アプリケーション名が表示されるが、その名前が有効なリンクでない場合、システム管理者が開発者およびサポートアカウント種別のユーザーによるアプリケーションのダウンロードを無効にしています。アプリケーションのコピーが必要な場合は、システム管理者にお問い合わせください。</td></tr></tbody></table>

## [](#アプリケーションを更新する)アプリケーションを更新する

アプリケーションに変更を加えた場合、新しいバージョンをアップロードする手順は次のとおりです。

1. そのアプリケーションの \[Deployment (デプロイメント)\] 画面で ​**\[Choose file (ファイルを選択)\]**​ をクリックします。新しいファイル名が斜体テキストで表示されます。
2. デプロイメントに新しいファイルを使用するには、​**\[Apply Changes (変更を適用)\]**​ をクリックします。
    
    数秒以内に、アプリケーションは正常に再デプロイされます。再デプロイ中はアプリケーションの状況インジケーターが青に変わり、デプロイメントが完了すると緑に変わります。
3. **\[Logs (ログ)\]**​ をクリックすると、アプリケーションの再デプロイメントをライブで確認できます。

アプリケーションの最新のバージョンを使用して新しいワーカーの開始に成功すると、以前のバージョンは上書きされ、以前のアーカイブをダウンロードしたり、アプリケーションの以前のバージョンに戻したりすることはできなくなります。

### [](#アプリケーションの-mule-バージョンの更新)アプリケーションの Mule バージョンの更新

古いバージョンの Mule でアプリケーションを実行している場合は、最新の Mule バージョンを使用するようにアプリケーションを更新できます。更新するには、​**\[Runtime version (ランタイムバージョン)\]**​ をクリックし、​**\[New (最新)\]**​ という表示ラベルの付いたバージョンを選択して、​**\[Apply Changes (変更を適用)\]**​ をクリックします。

![アプリケーションのランタイムバージョンを更新するための \[New (最新)\] の表示ラベル](_images/apps-update-runtime-version.png)

Figure 1. アプリケーションの ​**\[Settings (設定)\]**​ ページで ​**\[Runtime version (ランタイムバージョン)\]**​ の表示ラベル ​**\[New (最新)\]**​ を示す矢印。

複数のアプリケーションを同時に更新するには、 [CloudHub API Bulk Action](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/1.0.13/console/method/%231545/)​ 操作を使用してください。

### [](#cloudhub-を使用したダウンタイムなしの更新)CloudHub を使用したダウンタイムなしの更新

CloudHub では、HTTP API のユーザーにダウンタイムが発生しないアプリケーションの更新がサポートされています。アプリケーションの更新中は、実行しているアプリケーションの古いバージョンと新しいバージョンの両方が保持されます。新しいバージョンが完全に開始されるまで、ドメインはアプリケーションの古いバージョンを参照します。これにより、新しいバージョンのアプリケーションを開始している間も古いアプリケーションからの要求を引き続き処理できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アイコン</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/image2014-10-24-16-3a43-3a57.png" alt="image2014-10-24+16:43:57"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの更新をデプロイ中です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/cloudhub/_images/image2014-10-24-16-3a44-3a47.png" alt="image2014-10-24+16:44:47"></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの更新済みバージョンは、正常に開始されませんでした。新しいバージョンはシャットダウンされ、古いアプリケーションが引き続き実行されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アプリケーションで静的 IP を使用している場合、更新により、CloudHub が静的 IP アドレスをアプリケーションの以前のバージョンから新しいバージョンに再割り当てしている間に最大 1 分間のダウンタイムが発生する可能性があります。ダウンタイムを考慮するために必要な再試行メカニズムがクライアントに含まれていることを確認します。</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デプロイメントをキャンセルしたり、キャンセルが完了する前に同じアプリケーションで新しいデプロイメントを開始したりすると、1 ～ 3 分のダウンタイムが生じる可能性があります。</td></tr></tbody></table>

## [](#静的-ip)静的 IP

CloudHub では、アプリケーションの静的 IP の割り当てがサポートされるため、他のサービス用に静的 IP を許可リストに登録できます。アプリケーションの静的 IP を有効にするには、アプリケーションの設定ページで ​**\[Static IPs (静的 IP)\]**​ タブに移動し、​**\[Use Static IP (静的 IP を使用)\]**​ チェックボックスをオンにします。静的 IP がアプリケーションに割り当てられ、下のテーブルに表示されます。アプリケーションが再起動されると、この静的 IP が使用されます。アプリケーションが実行中でない場合は、アプリケーションを開始する前に静的 IP を事前に割り当てることができます。詳細は、​[「\[Static IPs (静的 IP)](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub#static-ips-tab-settings) タブの設定」\]​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アプリケーションが削除されると、静的 IP は失われるため、新しい IP を要求する必要があります。</td></tr></tbody></table>

## [](#アプリケーションの-http-サービスの作成)アプリケーションの HTTP サービスの作成

HTTP ベースのサービスをドメインで使用できるようにするには、設定内で ​`${http.port}`​ 変数を使用します。次に例を示します。

```xml
<http:listener-config name="HTTP_Listener_Configuration" host="0.0.0.0" port="${http.port}" .../>
```

このポートは CloudHub によって指定され、ドメインの負荷は指定した数のワーカーに自動的に分散されます。

## [](#関連情報)関連情報

- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [CloudHub](https://docs.mulesoft.com/jp/cloudhub/)
- [CloudHub のアプリケーションの開発](https://docs.mulesoft.com/jp/cloudhub/developing-applications-for-cloudhub)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [クラスタリング](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)
- [キューの管理](https://docs.mulesoft.com/jp/cloudhub/managing-queues)
- [スケジュールの管理](https://docs.mulesoft.com/jp/cloudhub/managing-schedules)
- [オブジェクトストアを使用したアプリケーションデータの管理](https://docs.mulesoft.com/jp/cloudhub/managing-application-data-with-object-stores)
- [Anypoint Platform CLI](https://docs.mulesoft.com/jp/anypoint-cli/latest/)
- [アプリケーションプロパティを安全に隠す](https://docs.mulesoft.com/jp/cloudhub/secure-application-properties)