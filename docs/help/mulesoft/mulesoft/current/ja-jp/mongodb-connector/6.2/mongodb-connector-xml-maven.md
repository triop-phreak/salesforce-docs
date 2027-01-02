---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 788ab5cd40fa870f75e1dd800745cbdf77ff502beeda1a3e0a09a790e9995841
title: MongoDB Connector 6.2 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mongodb-connector/6.2/mongodb-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/mongodb-connector/6.2/mongodb-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20d1b5917757c7ee2d72b78b235b8abc088b0c0a78a17af75027d9ea44088949
description: MuleSoft Documentation Site
products:
  - MongoDB Connector
release: "6.2"
latest: false
---
# MongoDB Connector 6.2 の XML と Maven のサポート

Anypoint Studio の XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、XML Mule フローと Apache Maven ​`pom.xml`​ ファイルに参照ステートメントを追加して、アプリケーションで MongoDB 用 Anypoint Connector (MongoDB Connector) にアクセスできます。

Studio を使用して、このトピックで説明されている手動プロセスを回避できます。MongoDB Connector を Studio にインストールすると、Studio によって自動的に XML コードに MongoDB Connector の名前空間とスキーマの場所が入力され、​`pom.xml`​ ファイルに連動関係が追加されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

以下を設定 XML のヘッダーの ​`<mule>`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/mongodb
http://www.mulesoft.org/schema/mule/mongodb/current/mule-mongo.xsd
```

次の例は、<mule> XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:mongodb="http://www.mulesoft.org/schema/mule/mongodb"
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
	http://www.mulesoft.org/schema/mule/mongodb
	http://www.mulesoft.org/schema/mule/mongodb/current/mule-mongo.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

`pom.xml`​ Maven ファイルは Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを ​`pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-mongodb-connector</artifactId>
  <version>6.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。​`<version>`​ 要素の ​`6.x.x`​ を MongoDB のバージョンに変更します。

## [](#次のステップ)次のステップ

名前空間および ​`pom.xml`​ ファイルを完了したら、MongoDB の​[例](https://docs.mulesoft.com/jp/mongodb-connector/6.2/mongodb-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)