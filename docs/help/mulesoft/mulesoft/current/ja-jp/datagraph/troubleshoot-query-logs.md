---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8960f80507639f91edc6928164ae03d4e97dc0ebc216ac95e78609b54623456
title: 応答ログを使用したクエリのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/troubleshoot-query-logs.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/troubleshoot-query-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1256886428ec13581dd10fda94ff584c7f264f88c8e3384c934c7e841d158e07
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# 応答ログを使用したクエリのトラブルシューティング

Anypoint DataGraph には、クエリのトラブルシューティングに役立つ情報が記載された応答ログがあります。

応答ログには Anypoint DataGraph のクエリに関する情報のみが示されます。Anypoint DataGraph ではログデータが、最大 100 MB と最長 30 日間の制限のいずれか早いほうに到達するまで保存されます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Titanium サブスクリプションに登録している場合は、​<a href="https://docs.mulesoft.com/jp/monitoring/performance-and-impact#titanium-subscription-limits.adoc" class="xref page">Titanium のログ制限が適用</a>​されます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#anypoint-datagraph-の応答ログのログレベル)Anypoint DataGraph の応答ログのログレベル

Anypoint DataGraph のログレベルには、DEBUG、INFO、WARN、ERROR があります。ログレベルは段階的で、各レベルに次の情報が示されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ログレベル</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">含まれるレベル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DEBUG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リクエストヘッダーと要求クエリに関する情報をログします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのレベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">INFO</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求クエリ、応答時間、クエリで要求された各項目の基盤となる API URL に関する情報をログします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INFO、WARN、ERROR</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">WARN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">警告メッセージをリストします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">INFO、WARN</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ERROR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">無効なクエリ、タイムアウト、認証エラー、ペイロードエラーに関するエラーメッセージをリストします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ERROR</p></td>
</tr>
</tbody>
</table>

デフォルトで、各環境のログレベルは INFO に設定されています。この設定はいつでも変更できます。ログレベルを変更すると、ユーザーに関係なく、​_Anypoint DataGraph インスタンスに対する今後のすべてのクエリ_​に一貫して適用されます。

## [](#操作の応答ログを表示する)操作の応答ログを表示する

応答ログを表示または検索するには、​[「操作」または「管理」権限](https://docs.mulesoft.com/jp/datagraph/permissions)​が必要です。

Titanium のサブスクライバーの場合は、​[Anypoint Monitoring](https://docs.mulesoft.com/jp/monitoring/logs)​ でも応答ログを表示できます。

Anypoint DataGraph で応答ログを表示する手順は、次のとおりです。

1. 操作を作成して実行します。
2. アクションメニュー (​**…​**​) から、​**\[View Response Logs (応答ログを表示)\]**​ を選択します。
    
    このクエリの応答ログは次のように表示されます。
    
    ![クエリの応答ログページ](/mulesoft/current/ja-jp/datagraph/_images/datagraph-qsg-response-logs.png)

## [](#応答ログを検索する)応答ログを検索する

特定の値を含むログを検索したり、日付や優先度でログを検索したりします。

**\[Date & Time (日時)\]**​ 検索条件を使用すると、次の値で日付範囲を指定してログを検索できます。

- Last hour (過去 1 時間)
- Last 24 hours (過去 24 時間)
- Last week (先週)
- Last month (先月)

また、優先度で検索結果を絞り込むこともできます。

- All priorities (すべての優先度)
- INFO
- DEBUG
- WARN
- ERROR

既存のログを検索する手順は、次のとおりです。

1. 検索ボックスに値を入力するか、\[Advanced (詳細)\] をクリックして、指定した時刻、日付、日付範囲、メッセージ優先度のログを検索します。
    
    ![クエリの応答ログの項目を検索](/mulesoft/current/ja-jp/datagraph/_images/search-logs.png)
2. **\[Apply (適用)\]**​ をクリックします。

## [](#関連リソース)関連リソース

- [クエリトレースを使用したクエリのパフォーマンスのトラブルシューティング](https://docs.mulesoft.com/jp/datagraph/troubleshoot-query-traces)
- [クエリおよび変異の実行](https://docs.mulesoft.com/jp/datagraph/query-unified-schema)