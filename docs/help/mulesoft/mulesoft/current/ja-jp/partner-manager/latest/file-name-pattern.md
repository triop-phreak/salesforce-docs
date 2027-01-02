---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c82f8844924e463cc375c9bb176a64f8cb621d9900937de4358ae8056677b4d
title: 送信エンドポイントのファイル名パターン
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/file-name-pattern.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/file-name-pattern
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 231ebcbb43f1441741c39fffabfbb6f8fb31556cf5e2f581ecf7244d544fe0dd
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# 送信エンドポイントのファイル名パターン

Partner Manager では、プロパティプレースホルダーを使用して、SFTP および AS2 送信エンドポイントに配信されるファイルに対して、プロパティとプロパティの順序をファイル名パターンで指定したテンプレートを設定できます。

ファイル名パターン項目が (​`${ }`​ 内に指定された) プロパティプレースホルダーを使用して設定されている場合は、実行時に最新の情報でファイル名が動的に供給されます。プレースホルダー内で指定されていないファイル名プロパティ項目は静的であり、実行時には更新されません。

次の表に Partner Manager でサポートされるプロパティプレースホルダーと、実行時に置き換えられる動的値を示します。すべての日時は UTC 形式である必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プレースホルダー</th>
<th class="tableblock halign-left valign-top">置換される値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${DocType}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDI ドキュメント種別</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${GSSender}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者のグループ ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${GSReceiver}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者のグループ ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${ISASender}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信者のインターチェンジ ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${ISAReceiver}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信者のインターチェンジ ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${uuid}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意の識別子: 例: <code>93de0793-63e1-5a06-aedf-fcd052ed2155</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${YYYY}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">年: 例: <code>2021</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${MM}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">月: 例: <code>04</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${DD}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日: 例: <code>14</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${HH}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">時: 例: <code>15</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${mm}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">分: 例: <code>25</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${SS}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">秒: 例: <code>46</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${sss}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ミリ秒: 例: <code>345</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${timeInMillis}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ミリ秒単位の現在の時刻: 例: <code>1648805073834</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${ICN}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御番号</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${GCN}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グループ制御番号</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${BusKey}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プライマリビジネスキー値: 例: <code>PO12345</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${FormatTypeExt}</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイルの形式:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>edifact</code>​</p>
</li>
<li>
<p><code>json</code>​</p>
</li>
<li>
<p><code>x12</code>​</p>
</li>
<li>
<p><code>xml</code></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#例)例

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Filename Pattern (ファイル名パターン)</th>
<th class="tableblock halign-left valign-top">生成されるファイル名</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${DocType}​<em>${ISASender}</em>​${YYYYMMDD}​<em>${HHmmSSsss}</em>​${ICN}.edi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>850_NTORETAIL_20201102_192655521_300001.edi</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">INVOICE_${SenderGSID}_${ICN}.${FormatTypeExt}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>INVOICE_MYTHICALSUPPLIERS_12355343.xml</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${uuid}.edi</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>93de0793-63e1-5a06-aedf-fcd052ed2155.edi</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${DocType}-${YYYY}-${MM}-${DD}-${HHmmSSsss}.dat</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>204-2020-06-24-192655521.dat</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">${DocType}​<em>${ISASender}</em>​${YYYYMMDD}​<em>${HHmmSSsss}</em>​${ICN}.${FormatTypeExt}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>850_NTORETAIL_20201102_192655521_300001.json</code></p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [AS2 送信エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send)
- [SFTP 送信エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-send)