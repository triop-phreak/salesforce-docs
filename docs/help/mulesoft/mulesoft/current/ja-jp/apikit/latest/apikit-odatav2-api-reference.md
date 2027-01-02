---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 83d7a049b6e6452434d379c850b732cbbcc47f8cd35b3321a68e2d6570427ce8
title: APIkit for OData v2 API リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-odatav2-api-reference.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav2-api-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 867ee5cbd92b8f4bbd27cebca7a1c1960bb01f8c2f76e5359e24079cace4ad17
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for OData v2 API リファレンス

RAML を使用して作成したエンティティデータモデル (EDM) は、OData API をビルドするための基盤となります。EDM 互換のデータ型を使用して、このリファレンスで説明されているように ​`odata.raml`​ ファイルを作成します。APIkit OData 拡張を使用してフローを生成したら、API エンドポイントを実装する必要があります。

## [](#エンティティデータモデル)エンティティデータモデル

APIkit OData 拡張は、サポートされる EDM 型を使用して OData エンティティデータモデル (EDM) を記述する ​`odata.raml`​ に基づいて OData API をビルドします。​`odata.raml`​ ファイルは RAML ライブラリです。各 DataType は EntityModel を表します。次に例を示します。

```yaml
#%RAML 1.0 Library
uses:
  odata: !include libraries/odata.raml
types:
  Employee:
    properties:
      id:
        type: integer
        (odata.key): bool
        (odata.nullable): bool
      name:
        type: string
```

アノテーション (odata.key) を使用して、各エンティティの少なくとも 1 つのプロパティにアノテーションを追加します。

次のアノテーションは各プロパティに関連します。

```yaml
(odata.precision): int
(odata.scale): int
```

省略可能な (odata.remote) アノテーションを使用して、リモートデータソースのエンティティの名前を指定します。

```yaml
types:
  Employee:
  (odata.remote): SAP_VBAK
    properties:
      ...
```

## [](#サポートされる-edm-データ型)サポートされる EDM データ型

APIkit OData 拡張では、Edm.Sbyte 以外のすべての EDM 型がサポートされています。モデル内で、次のサポートされる EDM 型のリストに示されている EDM 型にマップする RAML 型を定義します。

### [](#edm-string)Edm.String

String (文字列) 型は、固定長または可変長の文字データを表します。

RAML ​`type: string`

### [](#edm-boolean)Edm.Boolean

Boolean (ブール) データ型は、バイナリ値ロジックの数学的概念を表すために使用されます。この型に該当するファセットはありません。

RAML ​`type: boolean`

### [](#edm-double)Edm.Double

Double (倍精度浮動小数点数) 型は、± 2.23e -308 から ± 1.79e +308 までのおおよその範囲の値を表すことができる 15 桁の精度の浮動小数点数を表します。

RAML ​`type: number`

### [](#edm-single)Edm.Single

Single (単一) 型は、± 1.18e -38 から ± 3.40e +38 までのおおよその範囲の値を表すことができる 7 桁の精度の浮動小数点数を表します。

RAML ​`type: number`

RAML ​`format: float`

### [](#edm-binary)Edm.Binary

binary (バイナリ) データ型は、固定長または可変長のバイナリデータを表します。

RAML ​`type: file`

### [](#edm-datetime)Edm.DateTime

DateTime (日時) 型は、西暦 1753 年 1 月 1 日午前 0 時から西暦 9999 年 12 月 31 日午後 11:59:59 までの範囲の値の日時を表します。

RAML ​`type: datetime-only`

### [](#edm-int32)Edm.Int32

Int32 型は、符号付き 32 ビット整数値を表します。

RAML ​`type: integer`

### [](#edm-int64)Edm.Int64

Int64 型は、符号付き 64 ビット整数値を表します。

RAML ​`type: integer`

RAML ​`format: int64`

### [](#edm-int16)Edm.Int16

Int16 型は、符号付き 16 ビット整数値を表します。

RAML ​`type: integer`

RAML ​`format: int16`

### [](#edm-byte)Edm.Byte

Byte (バイト) 型は、符号なし 8 ビット整数値を表します。

RAML ​`type: integer`

RAML ​`format: int8`

### [](#edm-decimal)Edm.Decimal

Decimal (小数) 型は、精度と桁数が固定された数値を表します。これらの省略可能なプロパティを変更して、必要な精度と桁数を指定できます。この型は、負の 10^255 + 1 から正の 10^255 -1 までの範囲の数値を表示できます。

RAML ​`type: number`

RAML ​`(odata.precision): 3`

RAML ​`(odata.scale): 3`

### [](#edm-guid)Edm.Guid

グローバル一意識別子 (GUID) 型は、UUID 標準 (RFC 4122) に準拠している 16 バイト (128 ビット) の番号を表します。

RAML ​`type: string`

RAML ​`(odata.type): guid`

### [](#edm-time)Edm.Time

Time (時間) 型は、0:00:00.x から 23:59:59.y までの範囲の値の時刻を表します。x と y は精度によって異なります。

RAML ​`type: time-only`

### [](#edm-datetimeoffset)Edm.DateTimeOffset

DateTimeOffset 型は、西暦 1753 年 1 月 1 日午前 0 時から西暦 9999 年 12 月 31 日午後 11:59:59 までの範囲の値の GMT からのオフセット (分) で日時を表します。

RAML ​`type: datetime`