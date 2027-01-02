---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 621882126aa75971b5f22d997a9109de7e5fce9372d478a9a73c363e8e3373fd
title: Anypoint Monitoring のカスタムダッシュボードのアラートのセットアップ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/custom-dashboard-alerts.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/custom-dashboard-alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01953b0b940131782fa1fbfa90a57657b6e1842029fdad027e194b5b3ce6af33
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Monitoring のカスタムダッシュボードのアラートのセットアップ

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

チャートの ​**\[Alert (アラート)\]**​ タブから​[カスタムダッシュボード](https://docs.mulesoft.com/jp/monitoring/create-custom-dashboard)​のチャートのアラートをセットアップします。アラートは、測定しているデータポイントが過去 5 分間の指定されたしきい値を超えたらメール通知をトリガーします。この 5 分の期間は固定されているため、設定することはできません。

複数のワーカーで実行されるように設定されているアプリケーションの場合、Anypoint Monitoring ダッシュボードのワーカー関連のメトリクスを表示するチャートでは、メトリクスがワーカーごとに分類されます。

グラフのアラートを設定すると、アラート状態アイコンがチャートに表示されます。

![経時的な CPU 使用量が表示されている、アラート状態が \[OK\] の折れ線チャート](_images/alert-in-graph.png)

ベルアイコンにマウスポインターを置くと、説明のポップアップがトリガーされます。このケースでは、​`Status OK`​ という説明が表示されます。

アラート状態は次のように定義されます。

No data (データなし)

アラートしきい値を評価するためのデータが系列にありません。

Disabled (無効)

アラートは無効化されています。

Alerting (アラート)

メトリクスの値が指定されたしきい値を超えています。

OK

メトリクスの値はしきい値未満です。

Pending (保留中)

アラートは有効になっており、評価を待機中です。

## [](#カスタムダッシュボードのチャートのアラートを作成する)カスタムダッシュボードのチャートのアラートを作成する

1. カスタムダッシュボードでグラフの設定画面に移動します。案内については、​[「カスタムダッシュボードの設定」](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config)​を参照してください。
2. グラフの \[general (一般)\] 設定で高度、アラートを設定するメトリクス、環境、およびリソースを (少なくとも) 定義します。
    
    案内については、​[「\[General (一般)](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config-graph#general_settings) 設定」\]​を参照してください。
3. グラフの ​**\[Alert configuration (アラート設定)\]**​ タブに移動します。
4. **\[Advanced Mode (高度なモード)\]**​ が無効化されていることを確認します。
    
    高度なモードが設定されたチャートではアラートを使用できません。
5. **\[Add Alert (アラートを追加)\]**​ をクリックします。
6. **\[Alert Config (アラート設定)\]**​ を使用してアラートを設定します。​[「Alert Config (アラート設定)」](#alert_config)​を参照してください。
7. アラートがトリガーされたときのメール通知を設定します。​[「Notifications (通知)」](#notifications)​を参照してください。
8. **\[Save Changes (変更を保存)\]**​ をクリックします。
9. \[​`X`​\] クリックをして設定を終了し、ダッシュボードに戻します。

[状態履歴](#state_history)​の表示やアラートの​[削除](#delete_alert)​もできます。

### [](#alert_config)カスタムダッシュボードのチャートのアラートを設定する

**\[Alert Config (アラート設定)\]**​ セクションで、アラートがトリガーされる条件を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">カスタムダッシュボードのアラートのセットアップ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートのタイトル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Severity level (重要度レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラートの重要度レベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Condition</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WHEN (次の条件に一致): 測定しているメトリクスが指定されたレベルを上回ったらアラートをトリガーします。</p></td>
</tr>
</tbody>
</table>

使用可能な重要度レベル:

Info (情報)

トリガーされた時点で直ちに対応する必要がないアラートに割り当てられる可能性があります。この重要度は、メトリクスを受動的に監視する必要があることを示しています。

Warning (警告)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられる可能性があります。この重要度は、アラートを綿密に監視する必要があることを示しています。

Critical (重大)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられている可能性があります。この重要度は、アラートに直ちに対応する必要があることを示しています。

### [](#notifications)Notifications (通知)

アラートがトリガーされたときのメール通知を設定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top" colspan="2">アラートの通知設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Send To</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アラート通知の各受信者のメールアドレス。アラート受信者のメールアドレスを追加または変更すると、アラートがトリガーされるまでアラート受信者にメールは送信されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Message</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者に送信するメッセージ。</p></td>
</tr>
</tbody>
</table>

### [](#state_history)State History (状態履歴)

UI のこのセクションには、過去 50 件の状態変更が表示されます。

履歴を消去することもできます。

### [](#delete_alert)Delete (削除)

カスタムダッシュボードのチャートからアラートを削除するには、チャートの ​**\[Alerts (アラート)\]**​ タブから、​**\[Delete (削除)\]**​ をクリックし、削除を確認します。