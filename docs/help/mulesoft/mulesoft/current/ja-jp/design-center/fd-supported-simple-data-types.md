---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e4c7e00e337b15c2ec27a11099851a823eb056b4042e399150e488d87ee4363
title: "Flow Designer でサポートされるシンプルデータ型:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-supported-simple-data-types.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-supported-simple-data-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f07e26c0e3ed429cfe4a44862b8f4e7c436e29c3ac5b32397f5d15925f0d4374
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Designer でサポートされるシンプルデータ型:page-support-status: eolScheduled

このデータ型はデータを特定の形式で保存しますが、カスタムデータ型などとは異なり構造を持たないため、シンプルと呼ばれます。シンプルデータ型は Boolean、Date、DateTime、Integer、Number、String です。

Boolean (ブール)

true または false に評価します。使用可能な値: `true`​、​`false`​。

Date (日付)

年、月、日を ​`yyyy-MM-dd`​ 形式で保存します。

DateTime (日時)

タイムゾーン内の日時を保存します。タイムゾーンはグリニッジ標準時 (GMT) を基準とする相対的な時間です。タイムゾーンには「+」または「-」を含める必要があります。たとえば、​`03:00:00`​ は時刻ですが、​`+03:00`​ はタイムゾーンです。マカオの 2019 年 6 月 1 日午後 12 時 30 分を表す例: `2019-06-01T12:30:00+08:00`

Integer (整数)

\-2,147,483,647 ～ 2,147,483,647 の整数を保存します。整数に小数点はありません。

Number (数値)

`number`​ は浮動小数点数を保存します。これには、1.40129846432481707e-45 ～ 3.40282346638528860e+38 の値を使用でき、小数点または整数を含むことができます。

String (文字列)

テキスト、数値 (​`number`​ データ型ではない)、またはこの両方の組み合わせを保存します。例: 「94u0sfjlk\*(f!\`lkkjd」、「18005555555」、「Fred」

## [](#関連情報)関連情報

- [フローでのデータ型の定義および使用](https://docs.mulesoft.com/jp/design-center/about-data-types)
- [Flow Designer でのカスタムデータ型](https://docs.mulesoft.com/jp/design-center/fd-custom-data-types)