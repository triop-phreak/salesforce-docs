---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 09d5a70ca11ab14e009b0f2314ace8d7a1774f5900160a9a79bfc7d6fb917cef
title: Zuora XML と Maven のサポート - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/5.0/zuora-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 93987ef40c0fcd6417feb3b47a2e0789c85751d81a6236f06cb236558e234f5a
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "5.0"
latest: false
---
# Zuora XML と Maven のサポート - Mule 4

Studio の XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、次のアクションを実行してコネクタにアクセスする必要があります。

1. コネクタの名前空間を XML フローに追加する。
2. 連動関係情報を Maven `pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターでパレットからキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

Studio の XML エディターまたはその他のテキストエディターで手動で Mule アプリケーションのコーディングを行う場合は、設定 XML のヘッダーの `<mule>`​ タグの内部に次のコードを貼り付けます。

```text
xsi:schemaLocation="
...
http://www.mulesoft.org/schema/mule/zuora-connector
http://www.mulesoft.org/schema/mule/zuora-connector/current/mule-zuora-connector.xsd"
```

次の例は、mule XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:http="http://www.mulesoft.org/schema/mule/http"
      xmlns:mule-zuora-connector="http://www.mulesoft.org/schema/mule/mule-zuora-connector"
	    xmlns="http://www.mulesoft.org/schema/mule/core"
	    xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="
               http://www.mulesoft.org/schema/mule/core
               http://www.mulesoft.org/schema/mule/core/current/mule.xsd
               http://www.mulesoft.org/schema/mule/mule-zuora-connector
               http://www.mulesoft.org/schema/ mule/mule-zuora-connector/current/mule-mule-zuora-connector.xsd
               http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd">
      <!-- Insert your configuration elements and your flow here -->
</mule>
```

## [](#pomfile)POM ファイルの連動関係の追加

`pom.xml`​ Maven ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを `pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします。Mule Runtime Engine は、`RELEASE`​ 連動関係キーワードを現在のバージョンに変換します。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-zuora-connector</artifactId>
  <version>RELEASE</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

## [](#次のステップ)次のステップ

このセクションを完了したら、[「Zuora の例」](https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-examples)​を参照して Zuora Connector をお試しください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)