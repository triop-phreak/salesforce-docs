---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c99b9bcb630da1c6615c000e571fe60e80e1203f9e6e152f9b476662e6f744d0
title: xsiType
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-core-functions-xsitype.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-core-functions-xsitype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb61e2d1507f59d190203865f7c45799b2b30bfa0813ee0e4a815b1bba67c594
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# xsiType

## [](#xsitype1)xsiType(name: String, namespace: Namespace)

`xsi:type`​ 型の属性を作成します。このメソッドはオブジェクトを返すため、動的属性と共に使用する必要があります。

_DataWeave バージョン 2.2.2 で導入されました。_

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プレフィックスなしで参照されるスキーマ ​<code>type</code>​ の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>namespace</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この型の名前空間。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、さまざまな入力での ​`xsiType`​ の動作を示します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/xml
ns acme http://acme.com
---
  {
      user @((xsiType("user", acme))): {
          name: "Peter",
          lastName: "Parker"
      }
  }
```

#### [](#出力)出力

```Xml
<?xml version='1.0' encoding='UTF-8'?>
 <user xsi:type="acme:user" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:acme="http://acme.com">
     <name>Peter</name>
     <lastName>Parker</lastName>
 </user>
```