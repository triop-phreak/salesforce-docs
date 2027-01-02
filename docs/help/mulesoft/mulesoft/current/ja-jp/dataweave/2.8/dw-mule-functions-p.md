---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4483cd6bf2a3fa578f6ceba4cf98134b369736b458b280fed0e9bfbeebad7fca
title: p
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-mule-functions-p.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-mule-functions-p
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15db73768f4b208ac94198635a85715ee1f4d086a22d6e01ff7182accc9d2036
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# p

## [](#p1)p(propertyName: String): String

この関数は、Mule プロパティプレースホルダー、システムプロパティ、または環境変数のいずれかの入力プロパティの値を識別する文字列を返します。

このトピックについての詳細は、 [「プロパティの設定」](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties)​を参照してください。

### [](#パラメーター)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>propertyName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロパティを識別する文字列。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、Logger コンポーネントでプロパティ ​`http.port`​ の値を記録します。

#### [](#ソース)ソース

```xml
<flow name="simple">
 <logger level="INFO" doc:name="Logger"
   message="#[Mule::p('http.port')]"/>
</flow>
```