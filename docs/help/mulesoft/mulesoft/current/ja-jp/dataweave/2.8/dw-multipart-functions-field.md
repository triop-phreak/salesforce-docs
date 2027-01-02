---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c24b43e423225ce65c381060149469e60372c3d294101c78efdc86e61e8de06e
title: field
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-multipart-functions-field.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-multipart-functions-field
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 13cb1034c9a8237779cb299205387975abb78dc00b22c1eeb1a1c3d14f57c9db
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# field

## [](#field1)field(opts: {| name: String, value: Any, mime?: String, fileName?: String |}): MultipartPart

指定されたパート名、そのパートの入力コンテンツ、形式 (または MIME タイプ)、および省略可能なファイル名を使用して、​`MultipartPart`​ データ構造を作成します。

このバージョンの ​`field`​ 関数は、パラメーター名をキーとして使用するオブジェクトの配列として引数を受け入れます。例: `Multipart::field({name:"order",value: myOrder, mime: "application/json", fileName: "order.json"})`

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>opts</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>以下を指定するオブジェクトの配列。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>name</code>​ (必須): パートの ​<code>Content-Disposition</code>​ ヘッダーの一意の名前。</p>
</li>
<li>
<p><code>value</code>​ (必須): パートのコンテンツの値。</p>
</li>
<li>
<p><code>mime</code>​ (文字列の場合は省略可能): パート内のコンテンツに適用する MIME タイプ (例: <code>application/json</code>​)。この設定を使用して、JSON から XML など、入力の種別を変換できます。</p>
</li>
<li>
<p><code>fileName</code>​ (省略可能): パートの ​<code>Content-Disposition</code>​ ヘッダー内の ​<code>filename</code>​ パラメーターに指定できるファイル名の値。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、パートを含む ​`Multipart`​ データ構造を作成します。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var firstPart = "content for my first part"
var secondPart = "content for my second part"
---
{
  parts: {
    part1: Multipart::field({name:"myFirstPart",value: firstPart}),
    part2: Multipart::field("mySecondPart", secondPart)
  }
}
```

#### [](#出力)出力

```json
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="myFirstPart"
content for my first part
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="mySecondPart"
content for my second part
------=_Part_320_1528378161.1542639222352--
```

### [](#例-2)例

次の例では、2 つのパートを生成します。最初のパート (​`order`​) はコンテンツを JSON 形式で出力し、パートのファイル名 (​`order.json`​) を提供します。2 番目のパート (​`clients`​) はコンテンツを XML 形式で出力し、ファイル名を提供しません。また、この例では、関数の名前空間を関数名に追加する必要があります。例: `Multipart::field`​。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var myOrder = [
  {
    order: 1,
    amount: 2
  },
  {
    order: 32,
    amount: 1
  }
]
var myClients = {
  clients: {
    client: {
      id: 1,
      name: "Mariano"
    },
    client: {
      id: 2,
      name: "Shoki"
    }
  }
}
---
{
  parts: {
    order: Multipart::field({name:"order",value: myOrder, mime: "application/json", fileName: "order.json"}),
    clients: Multipart::field({name:"clients", value: myClients, mime: "application/xml"})
  }
}
```

#### [](#出力-2)出力

```txt
------=_Part_8032_681891620.1542560124825
Content-Type: application/json
Content-Disposition: form-data; name="order"; filename="order.json"

[
  {
    "order": 1,
    "amount": 2
  },
  {
    "order": 32,
    "amount": 1
  }
]
------=_Part_8032_681891620.1542560124825
Content-Type: application/xml
Content-Disposition: form-data; name="clients"

<clients>
  <client>
    <id>1</id>
    <name>Mariano</name>
  </client>
  <client>
    <id>2</id>
    <name>Shoki</name>
  </client>
</clients>
------=_Part_8032_681891620.1542560124825--
```

## [](#field2)field(name: String, value: Any, mime: String = "", fileName: String = ""): MultipartPart

指定されたパート名、そのパートの入力コンテンツ、形式 (または MIME タイプ)、および省略可能なファイル名を使用して、​`MultipartPart`​ データ構造を作成します。

このバージョンの ​`field`​ 関数は、次のようにカンマ区切りリストで引数を受け入れます。

```txt
Multipart::field("order", myOrder,"application/json", "order.json")`
```

### [](#パラメーター-2)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>opts</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>以下を指定するパラメーターのセット。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>name</code>​ (必須): パートの ​<code>Content-Disposition</code>​ ヘッダーの一意の名前。</p>
</li>
<li>
<p><code>value</code>​ (必須): パートのコンテンツの値。</p>
</li>
<li>
<p><code>mime</code>​ (文字列の場合は省略可能): パート内のコンテンツに適用する MIME タイプ (例: <code>application/json</code>​)。この種別を使用して入力種別を変換できます。</p>
</li>
<li>
<p><code>fileName</code>​ (省略可能): パートの ​<code>Content-Disposition</code>​ ヘッダー内の ​<code>filename</code>​ パラメーターに指定できるファイル名の値。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例-3)例

次の例では、2 つのパートを生成します。最初のパート (​`order`​) はコンテンツを JSON 形式で出力し、パートのファイル名 (​`order.json`​) を提供します。2 番目のパート (​`clients`​) はコンテンツを XML 形式で出力し、ファイル名を提供しません。この ​`field`​ の例と前述の ​`field`​ の例の唯一の違いは、メソッドに引数を渡す方法です。また、この例では、関数の名前空間を関数名に追加する必要があります。例: `Multipart::field`​。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var myOrder = [
  {
    order: 1,
    amount: 2
  },
  {
    order: 32,
    amount: 1
  }
]
var myClients = {
  clients: {
    client: {
      id: 1,
      name: "Mariano"
    },
    client: {
      id: 2,
      name: "Shoki"
    }
  }
}
---
{
  parts: {
    order: Multipart::field("order", myOrder, "application/json", "order.json"),
    clients: Multipart::field("clients", myClients, "application/xml")
  }
}
```

#### [](#出力-3)出力

```txt
------=_Part_4846_2022598837.1542560230901
Content-Type: application/json
Content-Disposition: form-data; name="order"; filename="order.json"

[
  {
    "order": 1,
    "amount": 2
  },
  {
    "order": 32,
    "amount": 1
  }
]
------=_Part_4846_2022598837.1542560230901
Content-Type: application/xml
Content-Disposition: form-data; name="clients"

<clients>
  <client>
    <id>1</id>
    <name>Mariano</name>
  </client>
  <client>
    <id>2</id>
    <name>Shoki</name>
  </client>
</clients>
------=_Part_4846_2022598837.1542560230901--
```