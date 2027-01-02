---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb40a475ceecfc82ac6a02d358c31a11f89c075890a0b410b0b72bf80b22b723
title: readUrl
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-core-functions-readurl.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-core-functions-readurl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a477d6df37022234f608d8c1695688dcf3f0d1b6f273b52b327c12bd43117f6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# readUrl

## [](#readurl1)readUrl(url: String, contentType: String = "application/dw", readerProperties: Object = {}): Any

URL (クラスパスベースの URL を含む) を読み取り、解析後のコンテンツを返します。 この関数は、​`read`​ 関数と同様に機能します。

クラスパスベースの URL は ​`classpath:`​ プロトコルプレフィックスを使用します (例: `classpath://myfolder/myFile.txt`​。​`myFolder`​ は Mule プロジェクトの ​`src/main/resources`​ の下に配置されています)。URL 以外の場合、​`readURL`​ は ​`read`​ と同じ引数を受け入れます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>url</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取る URL 文字列。クラスパスベースの URL も受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contentType</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされる形式 (または MIME タイプ)。デフォルト: <code>application/dw</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>readerProperties</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) リーダー設定プロパティを定義します。他の形式およびリーダー設定プロパティについては、 <a href="https://docs.mulesoft.com/dataweave/latest/dataweave-formats">「サポートされるデータ形式」</a>​を参照してください。</p></td>
</tr>
</tbody>
</table>

### [](#例)例

次の例では、URL から JSON オブジェクトを読み取ります。(読みやすいように、下記の出力値は ​`…​`​ で短縮されています)。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
output application/json
---
readUrl("https://jsonplaceholder.typicode.com/posts/1", "application/json")
```

#### [](#出力)出力

```JSON
{ "userId": 1, "id": 1, "title": "sunt aut ...", "body": "quia et ..." }
```

### [](#例-2)例

次の例では、Studio の ​`src/main/resources`​ ディレクトリに配置されている ​`myJsonSnippet.json`​ ファイルから JSON オブジェクトを読み取ります。(このファイルのサンプル JSON コンテンツは以下の「入力」セクションで示されています)。 ファイルのコンテンツを読み取ったら、スクリプトは、選択された項目を JSON から CSV に変換します。サンプルデータで DataWeave スクリプトを試す場合、特に取得元データが大きく、スクリプトが複雑なときは、この方法でファイルを読み取ることが役立つ可能性があります。

#### [](#ソース-2)ソース

```DataWeave
%dw 2.0
var myJsonSnippet = readUrl("classpath://myJsonSnippet.json", "application/json")
output application/csv
---
(myJsonSnippet.results map(item) -> item.profile)
```

#### [](#入力)入力

```JSON
{
  "results": [
    {
      "profile": {
        "firstName": "john",
        "lastName": "doe",
        "email": "johndoe@demo.com"
      },
      "data": {
        "interests": [
          {
            "language": "English",
            "tags": [
              "digital-strategy:Digital Strategy",
              "innovation:Innovation"
            ],
            "contenttypes": []
          }
        ]
      }
    },
    {
      "profile": {
      "firstName": "jane",
        "lastName": "doe",
        "email": "janedoe@demo.com"
      },
      "data": {
        "interests": [
          {
            "language": "English",
            "tags": [
              "tax-reform:Tax Reform",
              "retail-health:Retail Health"
            ],
            "contenttypes": [
              "News",
              "Analysis",
              "Case studies",
              "Press releases"
            ]
          }
        ]
      }
    }
  ]
}
```

#### [](#出力-2)出力

```CSV
firstName,lastName,email
john,doe,johndoe@demo.com
jane,doe,janedoe@demo.com
```

### [](#例-3)例

次の例では、URL から CSV ファイルを読み取り、ヘッダーがないことを示すようにリーダープロパティを設定し、データを JSON に変換します。

#### [](#ソース-3)ソース

```DataWeave
%dw 2.0
output application/json
---
readUrl("https://mywebsite.com/data.csv", "application/csv", {"header" : false})
```

#### [](#入力-2)入力

Max,the Mule,MuleSoft

#### [](#出力-3)出力

```JSON
[
 {
   "column_0": "Max",
   "column_1": "the Mule",
   "column_2": "MuleSoft"
 }
]
```

### [](#例-4)例

次の例では、Studio の ​`src/main/resources`​ ディレクトリから単純な ​`dwl`​ ファイルを読み取って、そのファイルからキー ​`name`​ の値を動的に読み取ります。(入力ファイルのサンプルコンテンツは以下の「入力」セクションで示されています)。

#### [](#ソース-4)ソース

```DataWeave
%dw 2.0
output application/json
---
(readUrl("classpath://name.dwl", "application/dw")).firstName
```

#### [](#入力-3)入力

```JSON
{
  "firstName" : "Somebody",
  "lastName" : "Special"
}
```

#### [](#出力-4)出力

```CSV
"Somebody"
```