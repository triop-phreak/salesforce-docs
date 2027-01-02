---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69b6a1c1ab5c87d242ffca3a3c2128681746fcd8ef340d478cec619d70263145
title: マルチパートデータの操作
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dataweave-cookbook-work-with-multipart-data.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-work-with-multipart-data
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c15fd5fe2819b42f22781be64e8491f37f73bd042ce1bb5bd445b339cecd47db
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# マルチパートデータの操作

次の例では、マルチパートペイロードを反復処理し、各パートからデータを抽出します。

この例では、以下の関数を使用します。

- `read`​ (スクリプトのヘッダー) は、境界を ​`34b21`​ に設定する ​`multi`​ 変数からマルチパートコンテンツを読み取ります。
- `mapObject`​ は ​`read`​ によって返されたマルチパートデータのパートを反復処理し、JSON オブジェクト内の各パートのインデックスと ​`name`​ キーを返します。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/json
var multi = '--34b21
Content-Disposition: form-data; name="text"
Content-Type: text/plain

Book
--34b21
Content-Disposition: form-data; name="file1"; filename="a.json"
Content-Type: application/json

{
  "title": "Java 8 in Action",
  "author": "Mario Fusco",
  "year": 2014
}
--34b21
Content-Disposition: form-data; name="file2"; filename="a.html"
Content-Type: text/html

<!DOCTYPE html>
<title>
  Available for download!
</title>
--34b21--'
var parsed = read(multi, "multipart/form-data", {boundary:'34b21'})
---
parsed.parts mapObject ((value, key, index) -> {(index): key})
```

出力:

```json
{
  "0": "text",
  "1": "file1",
  "2": "file2"
}
```

他の例については、​[Multipart (dw::module::Multipart)](https://docs.mulesoft.com/jp/dataweave/2.5/dw-multipart)​ で参照されている​[「マルチパート形式 (フォームデータ)」](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-formats-multipart#examples)​の例と関数を参照してください。

## [](#関連情報)関連情報

- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook)