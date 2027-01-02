---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c9b1fadd42cfb917eedceb75d573f6f67f319b917e473126d12ebfe5f71ee9b
title: カスタムダッシュボードのテキストパネルの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/dashboard-custom-config-text.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config-text
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1724aaf830c94f8ffb1c2b2bc99cfd2874c3fe3b81f4c59836322ba1112ad488
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# カスタムダッシュボードのテキストパネルの設定

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

Anypoint Monitoring のカスタムダッシュボードにテキストパネルを追加できます。テキストパネルでは、ダッシュボードに関する情報を提供できます。テキストパネルは、ダッシュボードの行に追加できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のモードでテキストを記述できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>HTML: HTML の例については、​<a href="https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#samples_html" class="xref page">「HTML サポート」</a>​を参照してください。</p>
</li>
<li>
<p>Markdown (マークダウン): マークダウンの例については、​<a href="https://docs.mulesoft.com/jp/monitoring/dashboard-config-ref#samples_markdown" class="xref page">「マークダウン構文のサポート」</a>​を参照してください。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/monitoring/_images/text-config-html.png" alt="[Mode (モード)] のドロップダウンメニューには [html]、[Content (コンテンツ)] のドロップダウンメニューには [markdown (マークダウン)] が表示されています。">
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#マークダウンの例)マークダウンの例

次のマークダウンの例が示すように、入力しながら UI にテキストがどう表示されるかを確認できます。

![テキストの書式設定に \[Markdown (マークダウン)\] を使用しているテキストエディター。](_images/text-config.png)

Figure 1. マークダウンの例

設定を完了したら、\[Save Changes (変更を保存)\] をクリックできます。設定を終了してダッシュボードに戻るには、\[​`X`​\] をクリックします。

## [](#html-の例)HTML の例

次の HTML の例では、​[「テキストの例」](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config#text_example)​で表示する見出しを作成します。

![HTML の例](/mulesoft/current/ja-jp/monitoring/_images/dashboard-text-config-html.png)