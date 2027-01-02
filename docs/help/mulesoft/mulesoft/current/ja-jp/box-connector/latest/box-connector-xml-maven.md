---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1618fb7fd9a370e171220349ec0e975afa3ad72dbd6a78e1b5ed03546bf0c1e7
title: Box 5.3 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/box-connector/latest/box-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/box-connector/latest/box-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dfaa083fd1dbf8a227901a584730eee6b60788065631380a083cf9ea9b4c0c54
description: MuleSoft Documentation Site
products:
  - Box Connector
release: "5.3"
latest: true
---
# Box 5.3 の XML と Maven のサポート

Studio XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、次のアクションを実行してコネクタへのアクセス権を取得する必要があります。

1. コネクタの名前空間を XML フローに追加する。
2. 連動関係情報を Maven ​`pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターでパレットからキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを XML 設定のヘッダーの ​`mule`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/mule-box-connector
http://www.mulesoft.org/schema/mule/box-connector/current/mule-mule-box-connector.xsd
```

次の例は、mule XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:mule-box-connector="http://www.mulesoft.org/schema/mule/mule-box-connector"
	xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
	xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns:file="http://www.mulesoft.org/schema/mule/file"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
	http://www.mulesoft.org/schema/mule/file
	http://www.mulesoft.org/schema/mule/file/current/mule-file.xsd
	http://www.mulesoft.org/schema/mule/http
	http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
	http://www.mulesoft.org/schema/mule/ee/core
	http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
	http://www.mulesoft.org/schema/mule/mule-box-connector
	http://www.mulesoft.org/schema/mule/box-connector/current/mule-mule-box-connector.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

pom.xml Maven ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、この XML スニペットを pom.xml ファイルに含め、コネクタへのアクセスを有効にします。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-box-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

これで XML のサポートについて確認したので、Box の​[例](https://docs.mulesoft.com/jp/box-connector/latest/box-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)