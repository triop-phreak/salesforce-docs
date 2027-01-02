---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4bd2f1adb3bcb17565f87407267ec1c0f0ff9ef0fb8cfd20d4654c3d30e0b7ee
title: HTTP Connector の移行の概要 (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/http-connector/1.5/http-about-http-connector-migration.md
canonical_url: https://docs.mulesoft.com/jp/http-connector/1.5/http-about-http-connector-migration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32d8241ac4a5acaf350d4026e3e2c6bc00100bf11626307e134317757e0178f6
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.5"
latest: false
---
# HTTP Connector の移行の概要 (Design Center)

Mule Runtime 4.0 以降の HTTP Connector の以下の主要な変更は、移行に影響する可能性があります。

- `http:listener-config`​ および ​`http:request-config`​ には内部接続要素が新規追加されています。
- 要求のソースパラメーターは HTTP 本文オプションに置き換えられ、Listener の応答とエラー応答に導入されます。
- HTTP Listener および Request コンポーネントは属性を返します。この属性には以前のプロパティがすべて含まれます。
- HTTP ​**Request**​ 設定の ​**\[Enabled Cookie (有効化された Cookie)\]**​ パラメーターが ​`true`​ (デフォルト) に設定されています。
- HTTP 解析は削除されました。DataWeave が特殊な MIME タイプを処理するようになりました。こうしたペイロードの読み取りと書き込みの両方に使用できます。
- `static-resource-handler`​ は ​`load-static-resource`​ という名前に変更されました。
- ソースの HTTP Listener および HTTP Request 属性にアクセスするために、次の DataWeave 構文で Mule Expression Language (MEL) 式が置き換えられ、過去のプロパティにアクセスできるようにします。
    
    `#[attributes.<parameter>]`

「HTTP Connector XML リファレンス」で Mule 3.x MEL 式と Mule 4.0 DataWeave 式がマップされています。

Mule Runtime 4.0 で次の構成要素が削除されました。

- 要求ビルダー ​`http:request-builder`​ と応答ビルダー ​`http:response-builder`
- ワーカースレッドプロファイル

ビルダーは、要求、応答、エラー応答に置き換えられました。DataWeave 式を使用することで、パラメーターを作成する必要がなくなりました。

## [](#関連情報)関連情報

- [HTTP Connector XML リファレンス](https://docs.mulesoft.com/jp/http-connector/1.5/http-connector-xml-reference)
- [HTTP Connector リファレンス](https://docs.mulesoft.com/jp/http-connector/1.5/http-documentation)