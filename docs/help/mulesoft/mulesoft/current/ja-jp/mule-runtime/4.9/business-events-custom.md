---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 64cb079472c5d0b6707d8f86a0b27c3c02e25175fc15c8f6bdfa292119835154
title: Custom Business Event コンポーネント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/business-events-custom.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events-custom
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3557527ffc4d3375a48937df6d513fa4fddf01eb5685527d63c0edcad700d9ae
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Custom Business Event コンポーネント

Custom Business Event コンポーネント (XML ビューの ​`tracking:custom-event`​ 要素) を使用して、メタデータおよび重要業績評価指標 (KPI) をフローに追加します。次の手順に従って、コンポーネントを設定します。

1. Anypoint Studio の ​**\[Mule Palette (Mule パレット)\]**​ タブをクリックします。
2. **\[Custom Business Event\]**​ をフローの任意の位置にドラッグします。
3. コンポーネントのプロパティビューを開き、​**\[Display Name (表示名)\]**​ と ​**\[Event Name (イベント名)\]**​ の値を指定します。
    
    ![カスタムビジネスイベントのセットアップ](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-custom-business-event.png)

重要業績評価指標 (KPI) を設定して、メッセージペイロードから情報を取得することもできます。

- UI では、次の手順を実行します。
    
    1. **\[Key Performance Indicators (重要業績指標)\]**​ 内のプラスボタン (​![追加アイコン](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/green-plus-icon.png)​\]) をクリックします。
    2. **\[Name (名前)\]**​ と ​**\[Expression / Value (式 / 値)\]**​ を設定します。
        
        ![重要業績評価指標の設定が表示されている設定パネル](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-business-events-kpi.png)
- XML では、次の手順を実行します。
    
    1. 子要素 ​`tracking:meta-data`​ を ​`tracking:custom-event`​ に追加します。
    2. `tracking:meta-data`​ 内の ​`key`​ 属性と ​`value`​ 属性を設定します。
        
        次に例を示します。
        
        ```xml
        <tracking:custom-event doc:name="Custom Business Event" event-name="New order">
        			<tracking:meta-data key="order-id" value="#[payload.order.header.orderID]" />
        </tracking:custom-event>
        ```

KPI については、Anypoint Runtime Manager インターフェースで容易に検索できる名前を使用し、代表値を使用します (任意の Mule 式を使用できます)。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">Expression / Value (式 / 値)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>employee-id</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload['ID']]</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>employee-email</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload['Email']]</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>employee-git-id</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload['GITHUB_ID']]</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>price</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>700</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>price-after-discount</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[vars.price]</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>order-id</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>#[payload.order.header.orderID]</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

[ビジネスイベント](https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events)