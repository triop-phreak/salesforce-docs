---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d12c962abd848555cee7e84ff82080c8bb5f2ab2ba2c4337cce456473ad6ee3
title: アラート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/alerts-on-runtime-manager.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e84391bea8b675b72976d3880127f67fec13e8029293c0224a4da6451baf7ea
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# アラート

アプリケーションまたはサーバーのイベントが発生したときにメール通知を送信するアラートをセットアップできます。

Runtime Manager には、次のような一般的なイベントの通知をトリガーするいくつかの標準アラートタイプが用意されています。

- 指定した期間内に特定の数を超えるイベントがアプリケーションで処理された。
- デプロイメントが成功または失敗で完了した。
- ワーカー監視システムにより、CloudHub にアプリケーションのワーカーの問題について通知された。
- サーバーが切断または削除された。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Runtime Manager アラートでは 30 日間のアラート履歴が保持されます。</p>
</div>
<div class="paragraph">
<p>アラートは、条件が指定されたしきい値を超えるとトリガーされます。</p>
</div>
</td>
</tr>
</tbody></table>

CloudHub と CloudHub 2.0 にデプロイされているアプリケーションのカスタムアラートを作成することもできます。

CloudHub のカスタムアラートは、CloudHub 用 Anypoint Connector (CloudHub Connector) を使用してアプリケーションから Runtime Manager コンソールに通知が送信されるとトリガーされます。詳細は、​[「カスタムアプリケーションアラート」](https://docs.mulesoft.com/cloudhub/custom-application-alerts)​を参照してください。

CloudHub 2.0 にデプロイされたアプリケーションの場合、アプリケーションが正常にデプロイされたかどうか、そして想定通りに動作しているかどうかがカスタムアラートによって示されます。詳細は、[Configuring Application Alerts](https://docs.mulesoft.com/cloudhub-2/ch2-config-app-alerts)を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub 2.0 では、アラートはアプリケーションのみに適用され、サーバーには適用されません。</td></tr></tbody></table>

## [](#アラートのレート制限)アラートのレート制限

Anypoint Platform では、アラートをトリガーする頻度を決定するレート制限が適用され、過度なメール送信を回避します。 現在のところ、Runtime Manager アラートの数に対する制限は定義されていません。

## [](#アラートの作成)アラートの作成

アラートを作成する手順は、次のとおりです。

1. Runtime Manager の左側のナビゲーションペインで ​**\[Alerts (アラート)\]**​ をクリックします。
    
    - アラートがセットアップされていない場合、次のように表示されます。
        
        ![アラートがセットアップされていないアラートページ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-no-alerts.png)
        
        Figure 1. 矢印は、​**\[Create your first alert (最初のアラートの作成)\]**​ オプションを示しています。
    - アカウントにすでに関連付けられたアラートがある場合、次のように表示されます。
        
        ![青いプラス (+) アイコンがあるアラートページ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-create-additional-alert.png)
        
        Figure 2. 矢印は、​**\[Alerts (アラート)\]**​ ページの青いプラス (​**+**​) アイコンを示しています。
2. 青いプラス (​**+**​) アイコンをクリックしてアラートを作成します。
    
    ![「Create an Alert (アラートの作成)」 ページ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-create-alert.png)
3. 必須項目に入力します。
    
    - **Name (名前)**
        
        アラートの一意のわかりやすい名前。
        
        **\[Name (名前)\]**​ は 40 文字に制限されます。
    - **Severity level (重要度レベル)**
        
        アラートの重要度: **\[Critical (重大)\]**​、​**\[Warning (警告)\]**​、​**\[Info (情報)\]**​。
    - **提供元**
        
        アラートの提供元: アプリケーションまたはサーバー。
        
        この項目は Anypoint Platform アカウントでローカルサーバーがサポートされている場合のみ表示されます。
    - **Application type (アプリケーション種別)**
        
        提供元が ​**\[Applications (アプリケーション)\]**​ の場合、アプリケーションは CloudHub またはローカルサーバーにデプロイされています。Runtime Fabric アプリケーションアラートは、Anypoint Monitoring を使用した場合のみサポートされます。
        
        CloudHub にデプロイされているアプリケーションとローカルサーバーにデプロイされているアプリケーションの両方に適用されるアラートは作成できません。 各デプロイメント種別に個別のアラートを作成する必要があります。
    - **Server type (サーバー種別)**
        
        提供元が ​**\[Servers (サーバー)\]**​ の場合、サーバーの種別は 1 つのサーバー、サーバーグループ、またはクラスターです。
        
        メニューでサーバーが使用できない場合、​[「サーバー、サーバーグループ、クラスター」](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)​を参照してください。
    - **\[Applications (アプリケーション)\]**​ または ​**\[Servers (サーバー)\]**
        
        アラートを適用するアプリケーションまたはサーバー。
    - **Conditional (条件)**
        
        アラートをトリガーする条件。
        
        使用可能なオプションは、アラートのリンク先 (サーバー、CloudHub で実行されているアプリケーション、ローカルで実行されているアプリケーション) によって異なります。 一部の条件では、追加のデータが必要です。 [\[Alert Conditions\]](<#Alert Conditions>)​を参照してください。
    - **Subject (件名)**
        
        アラートがトリガーされたときのアラートメールの件名。
        
        件名には変数を含めることができます。 [\[Alert Variables\]](<#Alert Variables>)​を参照してください。
    - **メッセージ**
        
        アラートがトリガーされたときに送信されるメールの本文テキスト。 メッセージ本文には変数を含めることができます。 [\[Alert Variables\]](<#Alert Variables>)​を参照してください。
    - **Recipients (受信者)**
        
        メールの受信者。
        
        最大 20 個のプラットフォームユーザー ID を選択し、最大 20 個のメールアドレスを入力できます。
4. **\[Create Alert (アラートを作成)\]**​ をクリックします。

アラート条件を満たすイベントが発生すると、Runtime Manager によって次のようなメールが送信されます。

![Anypoint Platform アラート通知メール](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-alert-email.png)

## [](#アラート条件)アラート条件

アラートの提供元に応じて異なる条件を選択できます。 条件には、​`Deployment success`​ のような単純な成功または失敗の通知もあります。 フォームに新しい項目として表示されるパラメーターを定義する必要のあるより複雑な通知もあります。

### [](#cloudhub-にデプロイされているアプリケーションの条件)CloudHub にデプロイされているアプリケーションの条件

[![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](/runtime-manager/deployment-strategies#cloudhub-deployments)

CloudHub にデプロイされているアプリケーションの場合、次のアラート条件が適用されます。

CPU usage - Cloudhub (CPU 使用量 - Cloudhub)

アプリケーションを実行している CloudHub ワーカーの CPU 使用量が指定した期間の割合を上回ったか下回った。

![CPU usage - Cloudhub (CPU 使用量 - Cloudhub)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-apps-cpu.png)

この条件を有効にするには、アラートをトリガーする割合と期間を指定します。

Custom application alert (カスタムアプリケーションアラート)

カスタム通知に指定したテキストが含まれる。

![カスタムアプリケーションアラート](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-custom.png)

この条件を有効にするには、Mule アプリケーションで CloudHub Connector から通知テキストを指定します。 いずれかの通知のテキストが指定した文字列に一致すると、アラートが送信されます。 詳細は、​[「カスタムアプリケーションアラート」](https://docs.mulesoft.com/cloudhub/custom-application-alerts)​を参照してください。

Exceeds event traffic threshold (イベントトラフィックしきい値を超過しています)

任意の種別のイベントの件数が指定した期間のしきい値を超えた。

![Exceeds event traffic threshold (イベントトラフィックしきい値を超過しています)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-exceeds-traffic.png)

この条件を有効にするには、アラートをトリガーする容量のしきい値と期間を指定します。 このアラート条件は、アプリケーションで追跡しているイベントによって異なります。 詳細は​[「ビジネスイベント」](https://docs.mulesoft.com/mule-runtime/latest/business-events)​を参照してください。

Memory usage - Cloudhub (メモリ使用量 - Cloudhub)

メモリ使用量は「使用されている JVM ヒープ量/JVM 合計メモリ量」のパーセンテージです。指定した期間においてメモリ使用量が制限を上回るか下回ると、アラートがトリガーされます。

![Memory usage - Cloudhub (メモリ使用量 - Cloudhub)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-apps-memory.png)

この条件を有効にするには、アラートをトリガーする割合と期間を指定します。

CloudHub にデプロイされているアプリケーションの次のアラートには追加のパラメーターが必要ありません。

- Deployment failed (デプロイに失敗しました)
- Deployment success (デプロイメントに成功しました)
- Secure data gateway connected (ソースデータゲートウェイが接続されました)
- Secure data gateway disconnected (ソースデータゲートウェイが切断されました)
- Worker not responding (ワーカーが応答していません)

### [](#ローカルサーバーにデプロイされているアプリケーションの条件)ローカルサーバーにデプロイされているアプリケーションの条件

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](/runtime-manager/deployment-strategies#hybrid-deployments)

ローカルサーバーにデプロイされているアプリケーションの場合、次のアラート条件が適用されます。

Number of errors (エラー数)

Mule Runtime サーバーによって報告される 1 分間のメッセージングエラー数が指定した制限に達した。 報告されるエラー数は、アプリケーションのエラー処理設定によって異なります。 Mule エラーについては、​[「Mule エラー」](https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept)​を参照してください。

![Number of errors (エラー数)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-number-errors.png)

この条件を有効にするには、アラートをトリガーする 1 分あたりのエラー数を指定します。

Number of Mule messages (Mule メッセージ数)

アプリケーションが開始されてからの Mule メッセージ数が指定した制限に達した。

![Number of Mule messages (Mule メッセージ数)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-number-mule-messages.png)

この条件を有効にするには、アラートをトリガーする Mule メッセージ数を指定します。

Response time (応答時間)

応答時間が指定した制限に達した。

![Response time (応答時間)](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-response-time.png)

この条件を有効にするには、アラートをトリガーする最大応答時間を指定します。

ローカルサーバーにデプロイされているアプリケーションの次のアラートには追加のパラメーターが必要ありません。

- Application undeployed (アプリケーションがデプロイされていません)
- Deployment failure (デプロイメントに失敗しました)
- Deployment success (デプロイメントに成功しました)

### [](#ローカルサーバーの条件)ローカルサーバーの条件

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](/runtime-manager/deployment-strategies#hybrid-deployments)

使用可能なアラートイベントは、サーバー種別によって異なります。 次のアラートは、すべての提供先種別 (サーバーグループおよびクラスターのサーバーおよびノード) で使用できます。

Server CPU usage (サーバーの CPU 使用量)

アプリケーションを実行しているサーバーの CPU 使用量が指定した期間の割合を上回ったか下回った。

![サーバーの CPU 使用量のアラート条件](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-servers-cpu.png)

この条件を有効にするには、アラートをトリガーする CPU の割合と期間を指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CloudHub 複数ワーカーアプリケーションのアラートでは、アプリケーション全体の CPU しきい値が考慮されます。</td></tr></tbody></table>

Server Load average (サーバー負荷の平均)

サーバーの平均処理負荷が指定した期間の量を上回ったか下回った。

![サーバー負荷の平均のアラート条件](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-servers-load-avg.png)

この条件を有効にするには、アラートをトリガーする平均負荷と期間を指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Windows 環境では、この情報が提供されないため、このメトリクスを使用できません。</td></tr></tbody></table>

Server Memory usage (サーバーのメモリ使用量)

サーバーの合計メモリ使用量 (MB) が指定した期間の量を上回ったか下回った。

![サーバーのメモリ使用量のアラート条件](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-servers-memory.png)

この条件を有効にするには、アラートをトリガーするメモリ使用量と期間を指定します。

Server Thread count (サーバースレッド数)

JVM のスレッド数が指定した期間のレベルを上回ったか下回った。

![サーバースレッド数のアラート条件](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-conditions-servers-thread-count.png)

この条件を有効にするには、アラートをトリガーするスレッド数と期間を指定します。

次のアラートは、対象種別 (サーバー、サーバーグループ、クラスター) によって異なり、追加パラメーターが必要になります。

サーバー

- **Agent version changed (エージェントのバージョンが変更されました)**
- **Runtime version changed (ランタイムのバージョンが変更されました)**
- **Server connected (サーバーが接続されました)**
- **Server deleted (サーバーが削除されました)**
- **Server disconnected (サーバーが切断されました)**

サーバーグループ

- **Server Group connected (サーバーグループが接続されました)**
- **Server Group deleted (サーバーグループが削除されました)**
- **Server Group disconnected (サーバーグループが切断されました)**
- **Server Group’s node connected (サーバーグループのノードが接続されました)**
- **Server Group’s node disconnected (サーバーグループのノードが切断されました)**
- **Server added to Server Group (サーバーグループにサーバーが追加されました)**
- **Server removed from Server Group (サーバーグループからサーバーが削除されました)**

クラスター

- **Cluster connected (クラスターが接続されました)**
- **Cluster deleted (クラスターが削除されました)**
- **Cluster disconnected (クラスターが切断されました)**
- **Cluster presents visibility issues (クラスターに表示の問題が発生しました)**
- **Cluster’s node connected (クラスターのノードが接続されました)**
- **Cluster’s node disconnected (クラスターのノードが切断されました)**
- **Server added to Cluster (クラスターにサーバーが追加されました)**
- **Server removed from Cluster (クラスターからサーバーが削除されました)**

## [](#アラート変数)アラート変数

アラートメールの ​**\[Subject (件名)\]**​ 項目と ​**\[Message (メッセージ)\]**​ 項目で次の変数を使用できます。 各変数の説明については、​[変数定義](#var-defs)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">文字 ​<em>$&amp;</em>​ の組み合わせは使用できません。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. アラートの変数</caption>
<colgroup>
<col style="width: 26.3157%;">
<col style="width: 52.6315%;">
<col style="width: 21.0528%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アラートタイプ</th>
<th class="tableblock halign-left valign-top">アラート</th>
<th class="tableblock halign-left valign-top">該当する変数</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="2"><div class="content"><div class="paragraph">
<p>All Alerts (すべてのアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${resource}</code> ​<code>${severity}</code> ​<code>${state}</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="7"><div class="content"><div class="paragraph">
<p>CloudHub App Alerts (CloudHub アプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>CPU usage - CloudHub (CPU 使用量 - CloudHub)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p><code>${operator}</code> ​<code>${value}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Memory usage - CloudHub (メモリ使用量 - CloudHub)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Custom application notification (カスタムアプリケーション通知)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${user}</code> ​<code>${priority}</code> ​<code>${transactionId}</code> ​<code>${message}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Deployment failed (デプロイに失敗しました)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${user}</code> ​<code>${message}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Deployment success (デプロイメントに成功しました)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p><code>${user}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Worker not responding (ワーカーが応答していません)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Exceeds event traffic threshold (イベントトラフィックしきい値を超過しています)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${period}</code> ​<code>${periodTimeUnit}</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="paragraph">
<p>Hybrid App Alerts (ハイブリッドアプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>All Hybrid App Alerts (すべてのハイブリッドアプリケーションアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${name}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Number of Mule messages (Mule メッセージ数)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p><code>${currentValue}</code> ​<code>${threshold}</code> ​<code>${location}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Number of errors (エラー数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Response time (応答時間)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="7"><div class="content"><div class="paragraph">
<p>Server Alerts (サーバーアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>All Server Alerts (すべてのサーバーアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${name}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Agent version changed (エージェントのバージョンが変更されました)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p><code>${oldVersion}</code> ​<code>${newVersion}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Runtime version changed (ランタイムのバージョンが変更されました)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server CPU usage (サーバーの CPU 使用量)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="paragraph">
<p><code>${currentValue}</code> ​<code>${comparison}</code> ​<code>${threshold}</code> ​<code>${location}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Load average (サーバー負荷の平均)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Memory average (サーバーメモリの平均)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Thread count (サーバースレッド数)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"><div class="content"><div class="paragraph">
<p>Server Group Alerts (サーバーグループアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>All Server Group Alerts (すべてのサーバーグループアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${name}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node CPU usage (サーバーグループのノード CPU 使用量)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="paragraph">
<p><code>${memberName}</code> ​<code>${groupName}</code> ​<code>${currentValue}</code> ​<code>${comparison}</code> ​<code>${threshold}</code> ​<code>${location}</code> ​<code>${parentResource}</code> ​<code>${parentLocation}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node Load average (サーバーグループのノード負荷の平均)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node Memory usage (サーバーグループのノードメモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node Thread count (サーバーグループのノードスレッド数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node connected (サーバーグループのノードが接続されました)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="paragraph">
<p><code>${memberName}</code> ​<code>${groupName}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server Group’s node disconnected (サーバーグループのノードが切断されました)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server added to Server Group (サーバーグループにサーバーが追加されました)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server removed from Server Group (サーバーグループからサーバーが削除されました)</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="9"><div class="content"><div class="paragraph">
<p>Cluster Alerts (クラスターアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>All Cluster Alerts (すべてのクラスターアラート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${name}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node CPU usage (クラスターのノード CPU 使用量)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="4"><div class="content"><div class="paragraph">
<p><code>${memberName}</code> ​<code>${clusterName}</code> ​<code>${currentValue}</code> ​<code>${comparison}</code> ​<code>${threshold}</code> ​<code>${location}</code> ​<code>${parentResource}</code> ​<code>${parentLocation}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node Load average (クラスターのノード負荷の平均)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node Memory usage (クラスターのノードメモリ使用量)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node Thread count (クラスターのノードスレッド数)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node disconnected (クラスターのノードが切断されました)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>${resource}</code> ​<code>${memberName}</code> ​<code>${clusterName}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Cluster’s node connected (クラスターのノードが接続されました)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top" rowspan="3"><div class="content"><div class="paragraph">
<p><code>${memberName}</code> ​<code>${clusterName}</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server added to Cluster (クラスターにサーバーが追加されました)</strong></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Server removed from Cluster (クラスターからサーバーが削除されました)</strong></p>
</div></div></td>
</tr>
</tbody>
</table> <table id="var-defs" class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 2. 変数定義</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">定義</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${clusterName}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターの名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${currentValue}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーするメトリクスの現在の値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${comparison}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">上回るまたは下回る</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${groupName}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループの名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${location}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートに関する詳細を検索する場所</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${memberName}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループまたはクラスターのノードの名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${message}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする通知のメッセージ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${name}</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートをトリガーする項目の名前</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Hybrid Apps (ハイブリッドアプリケーション): アラートをトリガーするアプリケーションの名前</p>
</li>
<li>
<p>Servers (サーバー): アラートをトリガーする提供先 (サーバー、サーバーグループ、クラスター) の名前</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${newVersion}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェントまたはランタイムの新しいバージョン番号</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${oldVersion}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェントまたはランタイムの以前のバージョン番号</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${operator}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt; &gt; =</code>​ などの演算子。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${parentLocation}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードの親クラスターのアラートに関する詳細を検索する場所</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${parentResource}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーするノードの親クラスターのリソース (サーバーやアプリケーションなど) の名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${period}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">測定する期間。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${periodTimeUnit}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">期間の単位。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${priority}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする通知の優先度</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${resource}</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートをトリガーする項目の名前</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CloudHub Apps (CloudHub アプリケーション): アラートをトリガーするアプリケーションの名前</p>
</li>
<li>
<p>Hybrid Apps (ハイブリッドアプリケーション): アラートをトリガーするアプリケーションのリソースの名前</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${severity}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの重要度。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${state}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行中や切断済みなど、アラートをトリガーするリソースの状態</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${threshold}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートをトリガーする期間での数</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${transactionId}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションで定義された、または Mule によって割り当てられたトランザクション ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${user}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform 組織名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>${value}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要素に関連付けられている値</p></td>
</tr>
</tbody>
</table>

## [](#runtime-manager-でのアラートへのアクセス)Runtime Manager でのアラートへのアクセス

Runtime Manager のアラートにアクセスする方法はいくつかあります。

アカウントに関連付けられたすべてのアラートを表示するには、左側のナビゲーションペインで ​**\[Alerts (アラート)\]**​ をクリックします。

![「Alerts (アラート)」 メニュー](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-view-all-alerts-tab.png)

Figure 3. 矢印は、​**\[Alerts (アラート)\]**​ メニューを示しています。

このページから、次の操作ができます。

- アラートを作成する。
- アラート名で文字列を検索する。
- 提供元、条件、重要度、状況で表示されるアラートを絞り込む。
- アラート名をクリックしてその設定を変更する。
- アラートを選択して詳細ペインにその状況、設定、履歴を表示する。
    
    ![詳細ペインのアラート履歴](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-history.png)
    
    Figure 4. 矢印は、詳細ペインのアラート履歴を示しています。

アプリケーションまたはサーバーに関連付けられたアラートを表示する手順は、次のとおりです。

1. **\[Applications (アプリケーション)\]**​ または ​**\[Servers (サーバー)\]**​ のリストで、アプリケーションまたはサーバーの ​**\[Status (状況)\]**​ 列をクリックします。
2. 詳細ペインで ​**\[View Associated Alerts (関連付けられたアラートを表示)\]**​ リンクをクリックします。
    
    ![詳細ペインの 「View Associated Alerts (関連付けられたアラートを表示)」 リンク](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-view-details-pane.png)
    
    Figure 5. 矢印は、詳細ペインの ​**\[View Associated Alerts (関連付けられたアラートを表示)\]**​ リンクを示しています。

サーバー、サーバーグループ、またはクラスター、またはローカルサーバーにデプロイされているアプリケーションのアラート履歴を表示する手順は、次のとおりです。

1. **\[Applications (アプリケーション)\]**​ または ​**\[Servers (サーバー)\]**​ のリストで、アプリケーション名またはサーバー名をクリックします。
2. 左側のナビゲーションペインで、​**\[Settings (設定)\]**​ をクリックします。
3. **\[Alerts History (アラート履歴)\]**​ タブをクリックします。
    
    ![「Settings (設定)」 ページの 「Alerts History (アラート履歴)」 タブ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-settings-alerts-history-tab.png)
    
    Figure 6. 矢印は、​**\[Settings (設定)\]**​ ページの ​**\[Alerts History (アラート履歴)\]**​ タブを示しています。

## [](#runtime-manager-でのアラートの管理)Runtime Manager でのアラートの管理

**\[Alerts (アラート)\]**​ ページからアラートを管理するには、リストで 1 つ以上のアラートを選択して、詳細ペインでアクションを選択します。

![「選択切り替え、アラート状態スイッチ、「Duplicate (重複)」 アイコン、「Delete (削除)」 アイコン」](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-multi-select-manage.png)

Figure 7. このスクリーンショットは、(​**1**​) 選択切り替え、(​**2**​) アラート状態スイッチ、(​**3**​) ​**\[Duplicate (重複)\]**​ アイコン、(​**4**​) ​**\[Delete (削除)\]**​ アイコンを示しています。

アラートのオンとオフの切り替え

Anypoint Platform のすべてのユーザーは、アラートを作成する権限がなくても、アラートをオンまたはオフに切り替えて、メールアラートを送信するかどうかを制御できます。

アラートの状態を変更すると、そのアラートのメール通知を受信するすべてのユーザーにその変更が適用されます。

- アラートをオフにするには、切り替えスイッチをクリックします。
    
    ![オンのアラートスイッチ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-switch-on.png)
    
    Figure 8. 矢印は、オンのアラートスイッチを示しています。
    
    **\[Active (アクティブ)\]**​ 列の値が ​**\[Yes (はい)\]**​ から ​**\[No (いいえ)\]**​ に変更されます。
- アラートをオンにするには、切り替えスイッチをクリックします。
    
    ![オフのアラートスイッチ](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-switch-off.png)
    
    Figure 9. 矢印は、オフのアラートスイッチを示しています。
    
    **\[Active (アクティブ)\]**​ 列の値が ​**\[No (いいえ)\]**​ から ​**\[Yes (はい)\]**​ に変更されます。

アラートのコピーの作成

1 つ以上のアラートを選択し、詳細ペインの ​**\[Duplicate (重複)\]**​ アイコンをクリックします。

![「Duplicate (重複)」 アラートアイコン](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-duplicate.png)

Figure 10. 矢印は、​**\[Duplicate (重複)\]**​ アラートアイコンを示しています。

Runtime Manager によってアラートのコピーが作成され、元のアラートの名前に ​`-copy`​ が付加されます。

アラートの削除

1 つ以上のアラートを選択し、詳細ペインの ​**\[Delete (削除)\]**​ (ごみ箱) アイコンをクリックします。

![「Delete (削除)」 (ごみ箱) アイコン](/mulesoft/current/ja-jp/runtime-manager/_images/alerts-delete.png)

Figure 11. 矢印は、​**\[Delete (削除)\]**​ アラート (ごみ箱) アイコンを示しています。

要求されたら、​**\[OK\]**​ をクリックして削除を確定します。

## [](#関連情報)関連情報

- [カスタムアプリケーションアラート](https://docs.mulesoft.com/cloudhub/custom-application-alerts)
- [ダッシュボードの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [デフォルトイベント追跡の設定](https://docs.mulesoft.com/mule-runtime/latest/business-events-in-components)
- [Anypoint Monitoring の基本アラートのセットアップ](https://docs.mulesoft.com/jp/monitoring/basic-alerts)