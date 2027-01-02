---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 11544620a619dc4a4efc8b824d5131c983fbd2d0ec617570872167f306926ac4
title: form
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.4/dw-multipart-functions-form.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.4/dw-multipart-functions-form
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 380fa31030b054fdee4828dde8e1400de39636497c8dd3196db00234e971e407
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
# form

## [](#form1)form(parts: Array<MultipartPart>): Multipart

指定されたパートの配列を使用して ​`Multipart`​ データ構造を作成します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>parts</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パートの配列 (​<code>MultipartPart</code>​ データ構造)。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、3 つのパートを含む ​`Multipart`​ データ構造を作成します。

最初のパートは ​`Multipart::file()`​ 関数を使用して ​`orders.xml`​ という外部ファイルをインポートします。このファイルは、Mule アプリケーションの内部 ​`src/main/resources`​ フォルダーにあります。この例についての詳細は、​[file](https://docs.mulesoft.com/jp/dataweave/2.4/dw-multipart-functions-file)​ 関数のドキュメントを参照してください。

2 つ目のパートでは、項目名をキー/値ペアを含むオブジェクトの形式で入力パラメーターとして受け入れる ​`Multipart::field()`​ 関数のバージョンを使用して、キーを任意の順序で渡せるようにします。このパートでも省略可能な ​`fileName`​ パラメーターを指定しません。指定すると、​`fileName`​ はそのパートの ​`Content-Distribution`​ 要素に含まれます。​`mime`​ 項目も省略可能です。指定すると、この項目は ​`Content-Type`​ 要素を ​`mime`​ 値に設定します。この場合、​`Content-Type`​ は ​`text/plain`​ に設定されます。

3 つ目のパートではよりコンパクトなバージョンの ​`Multipart::field()`​ 関数を使用して必須および省略可能なパラメーターを正しい順序で入力パラメーターとして設定します。最初の 3 つのパラメーター ​`name`​、​`value`​、​`mime`​ は必須です。​`fileName`​ パラメーターは省略可能です。コンテンツをファイルから読み取る場合やファイルに書き込む場合にのみ使用します。このバージョンでは、​`mime`​ パラメーターは ​`Content-Type`​ 要素としての出力、​`fileName`​ は ​`Content-Distribution`​ 要素の ​`filename`​ パラメーターとしての出力になります。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var myOrders = "./orders.xml"
var fileArgs = { name: "file", path: myOrders, mime: "application/xml", fileName: "myorders.xml"}
var fieldArgs = {name:"userName",value: "Annie Point", mime: "text/plain"}
---
Multipart::form([
  Multipart::file(fileArgs),
  Multipart::field(fieldArgs),
  Multipart::field("myJson", {"user": "Annie Point"}, "application/json", "userInfo.json")
])
```

#### [](#出力)出力

```json
------=_Part_146_143704079.1560394078604
Content-Type: application/xml
Content-Disposition: form-data; name="file"; filename="myorders.xml"
<?xml version='1.0' encoding='UTF-8'?>
<orders>
  <order>
    <item>
      <id>1001</id>
      <qty>1</qty>
      <price>$100</price>
    </item>
    <item>
      <id>2001</id>
      <qty>2</qty>
      <price>$50</price>
    </item>
  </order>
</orders>
------=_Part_146_143704079.1560394078604
Content-Type: text/plain
Content-Disposition: form-data; name="userName"
Annie Point
------=_Part_146_143704079.1560394078604
Content-Type: application/json
Content-Disposition: form-data; name="myJson"; filename="userInfo.json"
{
  "user": "Annie Point"
}
------=_Part_146_143704079.1560394078604--
```

### [](#例-2)例

次の例は、​`multipart/form-data`​ 出力形式と互換性のある DataWeave コードを使用してデータ構造を作成し、どうすれば ​`form`​ 関数を使用することなく、​`multipart/form-data`​ 出力と互換性のあるデータ構造を手動で作成できるかを示しています。

次の構造では、パートキー ​`part1`​ と ​`part2`​ は ​`multipart/form-data`​ 出力から削除されています。

#### [](#ソース-2)ソース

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

#### [](#出力-2)出力

```txt
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="myFirstPart"

content for my first part
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="mySecondPart"

content for my second part
------=_Part_320_1528378161.1542639222352--
```