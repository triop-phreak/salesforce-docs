---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e49b2298f3ba2c33794b984b61cad65e8569bd1de994c64a5a94044e533e9ef0
title: SFTP セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/manufacturing/latest/sftp-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/manufacturing/latest/sftp-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e99e5b562ef9fb462cb52ddffcf3ee9afeb47b56e6fb7620329851bebd77a4fc
description: MuleSoft Documentation Site
products:
  - Manufacturing
release: "1.4"
latest: true
---
# SFTP セットアップガイド

このセットアップガイドにより、ユーザーは SFTP を介して既存の顧客データ、商品データ、注文データを Manufacturing Cloud にアップロードできます。データは、​`csv`​ または ​`xlsx`​ 形式でエクスポートして Salesforce の読み込むことができます。

## [](#アーキテクチャの概要)アーキテクチャの概要

_Manufacturing Cloud へのデータの読み込み_

![mfg-data-load](https://www.mulesoft.com/ext/solutions/images/mfg-data-load.png)

### [](#機能的な考慮事項)機能的な考慮事項

- 顧客データ、商品データ、注文データは、csv または xlsx 形式にする必要があります。
- 注文が既存の顧客と商品にアタッチされるように、顧客データと商品データを Manufacturing Cloud に読み込んでから注文データを読み込む必要があります。

### [](#技術的な考慮事項)技術的な考慮事項

このセクションでは、ソリューション設計に関する技術的な考慮事項と制約についてリストします。

- csv および xlsx ファイルは、​[以下](#file-formats)​で指定される形式にする必要があります。
- 注文の顧客データと商品データを参照するには、MDM 実装が必要です。

### [](#関与するシステム)関与するシステム

- Salesforce Manufacturing Cloud
- SFTP Server
- PIM データベース
- Anypoint MQ
- グローバルデータ管理

### [](#処理ロジック)処理ロジック

- SFTP CIM ハンドラーは、sftp の場所にあるファイルを読み取り、レコードをそれぞれの CIM 構造に変換して、関連するオブジェクトのレコードを顧客、商品、注文変換にパブリッシュします。
- 対応するプロセス API は、CIM 形式のメッセージを処理し、対応するシステム API を介してデータを Manufacturing Cloud に挿入します。

## [](#sftp-setup-sftp-セットアップ)SFTP Setup (SFTP セットアップ)

SFTP サーバーで、顧客、商品、注文の受信箱、アーカイブフォルダー、エラーフォルダーを作成します。

## [](#ファイルの設定)ファイルの設定

- sftp インテグレーションは、​\*.csv 拡張子のカンマ区切りテキストファイルまたは \*​.xlsx 拡張子の Microsoft Excel ファイルのみを読み取ることができます。
- Excel ファイルの場合、すべてのデータが 1 つのタブに含まれていて、タブ名がそれぞれ CustomerInfo、OrderInfo、ProductInfo になっていることを確認します。

### [](#ファイルの形式)ファイルの形式

#### [](#顧客ファイルの形式)顧客ファイルの形式

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の説明</th>
<th class="tableblock halign-left valign-top">コメント</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExternalId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部システムの顧客 ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須項目</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FirstName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関係者の名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人の場合は必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MiddleName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関係者のミドルネームのイニシャル</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人の場合は省略可能な項目</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LastName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関係者の姓</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">個人の場合は必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrgAccountName</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の場合は必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EmailAddress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メールアドレス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EmailType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メール種別 (Home や Work など)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PhoneNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電話番号</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">InternationalCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電話の国コード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能。デフォルトは「001」</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PhoneType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電話種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能。デフォルトは「Home」</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PhoneExt</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電話内線</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AddressLine1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">町名・番地</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AddressLine2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">町名・番地</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">City</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">市区郡名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">State</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">都道府県名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Country</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">国名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能。デフォルトは「USA」</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PostalCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">郵便番号</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AddressType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">住所種別 (Home や Work など)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能。デフォルトは「Home」</p></td>
</tr>
</tbody>
</table>

#### [](#注文ファイルの形式)注文ファイルの形式

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の説明</th>
<th class="tableblock halign-left valign-top">コメント</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文 ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrderNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文番号</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文の説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TotalPriceAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文の総額</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AccountId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウント ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TotalDeliveryFeeAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送料</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EffectiveDate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExternalId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部システムの注文 ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ProductCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文した品目の商品 SKU コード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ProductDescription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文した品目の商品の説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrderedQuantity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">注文数量</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnitPriceAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の単価</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TotalPriceAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての品目の総額</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OrderProductNumber</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">税込総額</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TotalTaxAmount</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">消費税の総額</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
</tbody>
</table>

#### [](#商品のファイル形式)商品のファイル形式

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目名</th>
<th class="tableblock halign-left valign-top">項目の説明</th>
<th class="tableblock halign-left valign-top">コメント</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品 ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品名</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ProductCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品 SKU コード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ProductCategory</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品カテゴリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">省略可能</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Description</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ShortDescription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の簡単な説明</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LongDescription</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の詳細な説明</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Status</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の状況 (Active など)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExternalId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">外部システムの商品 ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品種別</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UnitListPrice</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">商品の単価</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/manufacturing/latest/prerequisites)
- [MuleSoft Accelerator for Manufacturing](https://docs.mulesoft.com/jp/manufacturing/latest/)