---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a3cf535f6b6200266c75045ce8cfed93062287a75f917f2af6679e005d3542a
title: Runtime Manager の CloudHub 通知
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/notifications-on-runtime-manager.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/notifications-on-runtime-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ca07eddd452c0aa298f0ba0a870658aff9ddce9a684b0f83c81a7b8e6482301
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# Runtime Manager の CloudHub 通知

## [](#概要)概要

**通知**​は、アプリケーションの状況に関する情報を提供するために、Runtime Manager コンソールに表示される標準メッセージです。通知には、コンソールの右上隅にあるベルアイコンを使用してアクセスできます。 新しい通知がある場合は、ベルが赤に変わります。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">また、特定のイベントが発生した場合に警告するために、任意のメールアドレスに送信できるメール​<a href="https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager" class="xref page">アラート</a>​をセットアップすることもできます。通知は現在、CloudHub にデプロイされたアプリケーションのみで生成されます。オンプレミスにデプロイされたアプリケーションの場合はアラートを使用してください。</td></tr></tbody></table>

## [](#通知の管理)通知の管理

各通知には、優先度レベルと、関連付けられたメッセージがあります。通知が特定のアプリケーションに関連付けられている場合は、アプリケーション名も表示されます。

![AlertMessage](/mulesoft/current/ja-jp/cloudhub/_images/alertmessage.png)

既読のものも含め、すべての通知を表示するには、​**\[Show All Notifications (すべての通知を表示)\]**​ をクリックします。

## [](#標準通知)標準通知

CloudHub にデプロイされたアプリケーションの場合、いずれかのアプリケーションに特定のイベントが発生することによって通知が自動的に生成されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Event (イベント)</th>
<th class="tableblock halign-left valign-top">Message (メッセージ)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Worker will restart (ワーカーが再起動します)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A worker ​<code>&lt;ip&gt;</code>​ has become unresponsive. Restarting the worker. (ワーカー ​<code>&lt;ip&gt;</code>​ が応答しなくなりました。 ワーカーを再起動しています。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Worker has restarted (ワーカーが再起動しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Restart SUCCEEDED for worker ​<code>&lt;ip&gt;</code>​. (ワーカー ​<code>&lt;ip&gt;</code>​ の再起動に成功しました。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Worker restart failed (ワーカーの再起動に失敗しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Restart FAILED for worker ​<code>&lt;ip&gt;</code>​. (ワーカー ​<code>&lt;ip&gt;</code>​ の再起動に失敗しました。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Maximum Restarts attempted for a worker (ワーカーの再起動を最大回数まで試行しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>We’ve reached the maximum amount of restart attempts. (再起動の最大試行回数に達しました。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Worker needs restarting, but restarts are disabled (ワーカーの再起動が必要ですが、再起動が無効になっています)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A worker ​<code>&lt;ip&gt;</code>​ has become unresponsive. Restarts are disabled. (ワーカー ​<code>&lt;ip&gt;</code>​ が応答しなくなりました。 ワーカーの再起動が無効になっています。)</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#カスタム通知)カスタム通知

CloudHub にデプロイされたアプリケーションでは、アプリケーションにインストールされている必要がある CloudHub Connector を使用して、カスタム通知を作成できます。

1. [Anypoint Exchange](https://docs.mulesoft.com/jp/exchange/)​ から CloudHub Connector をダウンロードしてください。
    
    ![cloudhub connector](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-connector.png)
2. 何か意味のあることが起きるとトリガーされるよう、CloudHub Connector のインスタンスをプロジェクトのフローに配置します。
3. コネクタを設定します。​**\[Operation (操作)\]**​ 項目で ​**\[Create Notification (通知を作成)\]**​ を選択し、​**\[Domain (ドメイン)\]**​、​**\[Message (メッセージ)\]**​、​**\[Priority (優先度)\]**​ を設定します。
    
    これで通知を受信するようになります。
4. 必要に応じて、いずれかのカスタムイベントが発生したときに、そのことを知らせるメールアラートをセットアップします。メールアラートのセットアップ方法は、​[Runtime Manager のアラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)​を参照してください。カスタム通知に一致する ​**\[Custom Notification Alert (カスタム通知アラート)\]**​ 種別のアラートを作成する必要があります。

チュートリアルを参照してください。

## [](#通知の保持)通知の保持

通知は、次の制限の (先に生じた) 範囲内で Anypoint Platform によって保持されます。

- 30 日間
- アプリケーションあたり最大 1000 個の通知

## [](#関連情報)関連情報

- [カスタムアプリケーションアラート](https://docs.mulesoft.com/jp/cloudhub/custom-application-alerts)​のチュートリアル。
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [CloudHub の概要](https://docs.mulesoft.com/jp/cloudhub/)
- [CloudHub のアプリケーションの開発](https://docs.mulesoft.com/jp/cloudhub/developing-applications-for-cloudhub)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [クラスタリング](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)
- [アプリケーションの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [キューの管理](https://docs.mulesoft.com/jp/cloudhub/managing-queues)
- [スケジュールの管理](https://docs.mulesoft.com/jp/cloudhub/managing-schedules)
- [オブジェクトストアを使用したアプリケーションデータの管理](https://docs.mulesoft.com/jp/cloudhub/managing-application-data-with-object-stores)
- [Anypoint Platform コマンドラインインターフェース](https://docs.mulesoft.com/jp/anypoint-cli/latest/)
- [アプリケーションプロパティの保護](https://docs.mulesoft.com/jp/cloudhub/secure-application-properties)
- [Virtual Private Cloud](https://docs.mulesoft.com/jp/cloudhub/virtual-private-cloud)
- [侵入テストポリシー](https://docs.mulesoft.com/jp/cloudhub/penetration-testing-policies)