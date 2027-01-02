---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b07cfc1813301aa80458586614aad9bbc5b60201ba296b8c1fec19aa7a1c012
title: コネクタとモジュールの Mule 4 への移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/migration-connectors.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-connectors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da4842310c0806325bfb93dcd4128c5219d11cff07ac1de0a73307079f194876
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# コネクタとモジュールの Mule 4 への移行

このセクションでは、コネクタに固有の機能の移行について説明し、Mule 4 で廃止または排除されたコネクタの一覧を示します。

## [](#廃止または排除されたコネクタ)廃止または排除されたコネクタ

次表は、廃止/排除された Mule 3.x のモジュールと Mule 4.0 の代替方法を示しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Mule 3.x のモジュール</th>
<th class="tableblock halign-left valign-top">Mule 4.0 の代替法</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ajax</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">APIkit + 標準 REST を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Atom</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">代わりに HTTP + DataWeave が導入されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Axis</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web サービスコンシューマー/APIkit for SOAP を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BPM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pega/Appian for BPM への接続性が提供されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CXF</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web サービスコンシューマーを使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Drools</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EJB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Guice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">jBPM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pega/Appian for BPM への接続性が提供されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jetty</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい HTTP Module を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OGNL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">代わりに DataWeave 式言語、Compatibility Module には MEL が導入されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パターン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。代わりにフローを使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Quartz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい Scheduler コンポーネントを使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RSS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP + DataWeave を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Servlet</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい組み込みモードを開発中です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stdio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SXC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tomcat</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい組み込みモードを開発中です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UDP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sockets Connector を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XMPP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">排除されました。</p></td>
</tr>
</tbody>
</table>