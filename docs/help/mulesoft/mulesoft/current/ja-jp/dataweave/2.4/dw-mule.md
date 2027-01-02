---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e9ab37a8f8090c28a3ed4ed61161e038c6c0643ad7f8b0e20185be447ac63b2a
title: Mule (dw::Mule)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-mule.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 316715b9b3c449ad687db8356fcb0225b3806da6b0aada2f3e414e98840da8b7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# Mule (dw::Mule)

この DataWeave モジュールには、Mule Runtime Engine とやりとりする関数が含まれます。

このモジュールを使用するには、DataWeave コードにインポートする必要があります。その方法として、たとえば、行 ​`import * from dw::Mule`​ を DataWeave スクリプトの ヘッダーに追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule-functions-causedby" class="xref page">causedBy</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数は、エラーハンドラーのように、エラーをその種別によって一致させます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule-functions-lookup" class="xref page">lookup</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数を使用すると、Mule アプリケーション内でフローを実行し、結果のペイロードを取得できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<a href="https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule-functions-p" class="xref page">p</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この関数は、Mule プロパティプレースホルダー、システムプロパティ、または環境変数のいずれかの入力プロパティの値を識別する文字列を返します。</p></td>
</tr>
</tbody>
</table>

## [](#型)型

- [Mule 型](https://docs.mulesoft.com/jp/dataweave/2.4/dw-mule-types)