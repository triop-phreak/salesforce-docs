---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a1905b01f7f777c113a5210afdbf83e775ef8cadeef637267905809ca715b629
title: Anypoint Monitoring のアラートの取得
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/alerts.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/alerts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 89f0380d91e7953a608b47b8ac06459ad593900e08c257c80a45128e73df62f8
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# Anypoint Monitoring のアラートの取得

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

アラートは、リソース (Mule アプリケーションや API など) が期待どおりに動作しているか、または定義したしきい値を超えているかどうかを示します。

![Anypoint Monitoring のアラート](/mulesoft/current/ja-jp/monitoring/_images/intro-alerts.png)

次の種別のアラートを作成できます。

- サーバー、Mule アプリケーション、および API の​[基本アラート](https://docs.mulesoft.com/jp/monitoring/basic-alerts)
- Anypoint Monitoring のカスタムダッシュボードのグラフの​[カスタムダッシュボードアラート](https://docs.mulesoft.com/jp/monitoring/custom-dashboard-alerts)
- [API Manager または Runtime Manager のその他のアラート](#other-alerts)​:
    
    - API Manager を使用した API の運用アラート
    - Runtime Manager を使用したサーバーおよびアプリケーションイベントの運用アラート

Anypoint Monitoring のアラートでは、次の操作を実行できます。

- カスタムダッシュボードのグラフに設定されたアラートを有効または無効にする
- [アラート状況](#alert_status)​で絞り込む
- [アラートの重要度](#alert_severity)​で絞り込む

## [](#アラートしきい値)アラートしきい値

Anypoint Monitoring の基本アラートとカスタムダッシュボードアラートでは、しきい値が 5 分ごとに確認されます。評価されるクエリは、過去 5 分間のメトリクスの平均値です。カスタムダッシュボードアラートでは、グラフの ​**\[General (一般)\]**​ タブで参照されるメトリクスが評価されます。メトリクスの値が指定されたしきい値を超えると、アラートがトリガーされます。アラートは、アラート状態が変化した場合にのみ (\[​`OK`​\] 状態から \[​`Alerting`​ (アラート)\] 状態、またはその逆)、トリガーされます。アラート受信者のメールアドレスを変更すると、アラートがトリガーされるまで受信者にメールは送信されません。

## [](#アラート制限)アラート制限

組織に割り当てられるアクティブなアラートの数は、組織の価格設定モデルによって異なります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">価格設定パッケージ</th>
<th class="tableblock halign-left valign-top">アクティブな基本アラート</th>
<th class="tableblock halign-left valign-top">アクティブな詳細アラート</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Integration Advanced</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションまたは API インスタンスごとに 10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションまたは API インスタンスごとに 10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Gold サブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織全体で 50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Platinum サブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織全体で 50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Titanium サブスクリプション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織内の vCore 数の 50 倍に 100 を加えた値</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織全体で 20</p></td>
</tr>
</tbody>
</table>

### [](#アラート状態によるアラートの絞り込み)アラート状態によるアラートの絞り込み

次の検索条件を使用して状態に基づいてアラートを絞り込みます。

All states (すべての状態)

すべてのアラートをリストします。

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

### [](#アラートの重要度によるアラートの絞り込み)アラートの重要度によるアラートの絞り込み

基本アラートとカスタムダッシュボードアラートを作成するときに、これらのアラートの重要度を選択できます。重要度は、アラートの受信者にとってそのアラートがどれだけ重要であるかを示します。

次の検索条件を使用して重要度に基づいてアラートを絞り込みます。

All severities (すべての重要度)

すべての重要度をリストします。

Not defined (未定義)

重要度が割り当てられていないアラートをリストします。

Info (情報)

トリガーされた時点で直ちに対応する必要がないアラートに割り当てられる可能性があります。この重要度は、メトリクスを受動的に監視する必要があることを示しています。

Warning (警告)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられる可能性があります。この重要度は、アラートを綿密に監視する必要があることを示しています。

Critical (重大)

トリガーされた時点で直ちに対応する必要があるアラートに割り当てられている可能性があります。この重要度は、アラートに直ちに対応する必要があることを示しています。

### [](#アラートの有効化と無効化)アラートの有効化と無効化

右側の​[スイッチ](#alerts)​を切り替えることで、アラートを有効化または無効化できます。

- 無効化されているアラートを有効化すると、アラートは評価されるまで \[​`Pending`​ (待機中)\] になります。
    
    値に応じて、アラートは \[​`OK`​\] または \[​`Alerting`​ (アラート)\] に移行します。
- アラートを無効化すると、アラートは \[​`Disabled`​ (無効)\] に移行します。

## [](#other-alerts)API Manager および Runtime Manager アラートの追加

Anypoint Monitoring で基本アラートおよびカスタムダッシュボードアラートを作成するだけでなく、Anypoint Monitoring から、API Manager および Runtime Manager のアラート作成ページに移動することもできます。

![基本アラート、カスタムダッシュボードアラート、その他の種別のアラートをセットアップするアラートメニューオプション](/mulesoft/current/ja-jp/monitoring/_images/alerts-menu.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API Manager および Runtime Manager で作成されたアラートは、Anypoint Monitoring の [Alerts (アラート)] ページにはリストされません。</td></tr></tbody></table>

1. Anypoint Monitoring の ​**\[Alerts (アラート)\]**​ から ​**\[+ New alert (+ 新規アラート)\]**​ をクリックします。
2. API Manager または Runtime Manager のアラート設定ページにアクセスするには、​**\[Other (その他)\]**​ を選択します。
    
    - **Create an alert for your API in API Manager (API Manager で API のアラートを作成)**
    - **Create an alert for your API in Runtime Manager (Runtime Manager で API のアラートを作成)**
3. 次のアラートを作成するには、各リンク先に進みます。
    
    - [Runtime Manager アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
    - [API Manager アラート](https://docs.mulesoft.com/jp/api-manager/latest/using-api-alerts)

## [](#関連情報)関連情報

- [基本アラート](https://docs.mulesoft.com/jp/monitoring/basic-alerts)
- [カスタムダッシュボードアラート](https://docs.mulesoft.com/jp/monitoring/custom-dashboard-alerts)