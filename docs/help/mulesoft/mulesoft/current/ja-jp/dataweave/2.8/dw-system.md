---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a041252ce64f29e3d7691db406d69a0cc11fc4b761cc80a2f7e784785946b89a
title: System (dw::System)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-system.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-system
source_site: docs.mulesoft.com
content_type: documentation
content_hash: edab7bab3e51752934adb9f3d24a0a999815dec7505e824faea745b1740f3925
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# System (dw::System)

このモジュールには、基盤となるシステムを操作する関数が含まれています。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::System`​ を DataWeave スクリプトの ヘッダーに追加します。

## [](#関数)関数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-system-functions-envvar" class="xref page">envVar</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された名前の環境変数を返すか、環境変数が定義されていない場合は ​<code>null</code>​ を返します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/dataweave/2.8/dw-system-functions-envvars" class="xref page">envVars</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホストシステムで文字列の配列として定義されているすべての環境変数を返します。</p></td>
</tr>
</tbody>
</table>