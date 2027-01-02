---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d62ea0bd638e6596c300b185e13d5f931aa2abadab88ecd2b1b7c5afd1e204ca
title: HTTP Connector の移行の概要 (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/http-connector/1.10/http-about-http-connector-migration.md
canonical_url: https://docs.mulesoft.com/jp/http-connector/1.10/http-about-http-connector-migration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aeb1c91b2b1985bd26dd51ff80f3a387198f5cc2d130a13517142687817109bb
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.10"
latest: true
---
# HTTP Connector の移行の概要 (Design Center)

HTTP 用 Anypoint Connector (HTTP Connector) の Mule 4 バージョンは、Mule 3 バージョンのコネクタとは主に次のように異なります。

- `http:listener-config`​ 要素に内部接続要素 ​`http:listener-connection`​ が新規追加されています。
- `http:request-config`​ 要素に内部接続要素 ​`http:request-connection`​ が新規追加されています。
- 要求のソースパラメーターは HTTP 本文パラメーターに置き換えられ、リスナーの応答とエラー応答に導入されます。
- HTTP ​**Listener**​ ソースと HTTP ​**Request**​ 操作は属性を返します。
- HTTP ​**Request**​ 設定の ​**\[Enabled Cookie (有効化された Cookie)\]**​ パラメーターが ​`true`​ (デフォルト) に設定されています。
- DataWeave で特殊な MIME タイプが管理されるようになったため、HTTP 解析は削除されました。DataWeave 構文を使用してペイロードの書き込みと読み取りを行います。
- HTTP ​**Load static resource**​ 操作の XML コード ​`static-resource-handler`​ は ​`load-static-resource`​ に名前が変更されます。
- HTTP リスナー属性と HTTP 要求属性にアクセスするために、次の DataWeave 構文で Mule Expression Language (MEL) 式が置き換えられ、過去のプロパティにアクセスできるようにします。
    
    `#[attributes.<parameter>]`
    
    Mule 3.x MEL 式と Mule 4 DataWeave 式のマッピングについての詳細は、​[「HTTP Connector XML リファレンス」](https://docs.mulesoft.com/jp/http-connector/1.10/http-connector-xml-reference)​を参照してください。
- Mule 4 で次の構成要素が削除されました。
    
    - 要求ビルダー ​`http:request-builder`​ と応答ビルダー ​`http:response-builder`
    - ワーカースレッドプロファイル
        
        ビルダーは、要求、応答、エラー応答に置き換えられました。DataWeave 式を使用することで、パラメーターを作成する必要がなくなりました。

## [](#関連情報)関連情報

- [HTTP Connector XML リファレンス](https://docs.mulesoft.com/jp/http-connector/1.10/http-connector-xml-reference)
- [HTTP Connector リファレンス](https://docs.mulesoft.com/jp/http-connector/1.10/http-documentation)