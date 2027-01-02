---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55187b0a1501b124145456d76aeaa29815019d9e65207448d1f7b05f0c788e39
title: JSON キーの名前変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dataweave-cookbook-rename-keys.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-rename-keys
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cbb5edaefb0d6ceb304ea78c4e959122d74dbbf21c008093256fb5328742bd94
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# JSON キーの名前変更

この DataWeave の例では、JSON オブジェクトの一部のキーの名前を変更し、出力の他のキーの名前はすべてそのままにします。 開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

この例では、次の関数を使用します。

- JSON オブジェクトの ​`key:value`​ ペアを調べる ​`mapObject`​。
- どのような場合にキーの名前を変更するのかを単独で決定する ​`if`​。
- 新しい名前の 2 つのキーを除くすべてのキーの名前を保持する ​`if`​ と ​`and`​。
- キーの型を String (文字列) に強制変換する ​`as`​。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/json
---
payload.flights map (flight) -> {
    (flight mapObject (value, key) -> {
        (emptySeats: value) if(key as String == 'availableSeats'),
        (airline: value) if(key as String == 'airlineName'),
        ((key):value) if(key as String !='availableSeats' and key as String != 'airlineName')
    })
}
```

入力 JSON ペイロード:

```json
{
  "flights":[
  {
  "availableSeats":45,
  "airlineName":"Ryan Air",
  "aircraftBrand":"Boeing",
  "aircraftType":"737",
  "departureDate":"12/14/2017",
  "origin":"BCN",
  "destination":"FCO"
  },
  {
  "availableSeats":15,
  "airlineName":"Ryan Air",
  "aircraftBrand":"Boeing",
  "aircraftType":"747",
  "departureDate":"08/03/2017",
  "origin":"FCO",
  "destination":"DFW"
  }]
}
```

出力 JSON:

```json
[
  {
    "emptySeats": 45,
    "airline": "Ryan Air",
    "aircraftBrand": "Boeing",
    "aircraftType": "737",
    "departureDate": "12/14/2017",
    "origin": "BCN",
    "destination": "FCO"
  },
  {
    "emptySeats": 15,
    "airline": "Ryan Air",
    "aircraftBrand": "Boeing",
    "aircraftType": "747",
    "departureDate": "08/03/2017",
    "origin": "FCO",
    "destination": "DFW"
  }
]
```

より管理しやすい方法で同じ出力を生成するには、DataWeave パターン一致を使用します。

この例では、以下の関数とステートメントを使用します。

- JSON オブジェクトの ​`key:value`​ ペアを調べる ​`mapObject`​。
- 入力の各キーに対する ​`match`​。
- 入力内の一致するキーの名前を変更する ​`case`​ ステートメント。
- 名前の変更を必要としないキーの名前を保持する ​`else`​ ステートメント。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/json
fun renameKey(key: Key) = key match {
    case "availableSeats" -> "emptySeats"
    case "airlineName" -> "airline"
    else -> (key)
}
---
payload.flights map (flight) ->
flight mapObject (value, key) -> {
    (renameKey(key)) : value
}
```

入力 JSON ペイロード:

```json
{
  "flights":[
  {
  "availableSeats":45,
  "airlineName":"Ryan Air",
  "aircraftBrand":"Boeing",
  "aircraftType":"737",
  "departureDate":"12/14/2017",
  "origin":"BCN",
  "destination":"FCO"
  },
  {
  "availableSeats":15,
  "airlineName":"Ryan Air",
  "aircraftBrand":"Boeing",
  "aircraftType":"747",
  "departureDate":"08/03/2017",
  "origin":"FCO",
  "destination":"DFW"
  }]
}
```

出力 JSON:

```json
[
  {
    "emptySeats": 45,
    "airline": "Ryan Air",
    "aircraftBrand": "Boeing",
    "aircraftType": "737",
    "departureDate": "12/14/2017",
    "origin": "BCN",
    "destination": "FCO"
  },
  {
    "emptySeats": 15,
    "airline": "Ryan Air",
    "aircraftBrand": "Boeing",
    "aircraftType": "747",
    "departureDate": "08/03/2017",
    "origin": "FCO",
    "destination": "DFW"
  }
]
```

## [](#関連する例)関連する例

- [存在する項目の出力](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-output-a-field-when-present)
- [定義に基づいた動的なマップ](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-map-based-on-an-external-definition)
- [関数を引数として渡す](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-pass-functions-as-arguments)

## [](#関連情報)関連情報

- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook)