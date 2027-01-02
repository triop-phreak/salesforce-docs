---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: af4512be78aad262a5c07361000a7cf8ffa5aabe1bbcdf996541fbfdbf53daae
title: AS2 - XML と Maven のサポート - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/5.1/as2-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9d643718b19ffa155f8653cb873ef0bffd2cc2667e392e8c4ec5293c525ddc29
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "5.1"
latest: false
---
# AS2 - XML と Maven のサポート - Mule 4

Anypoint Studio の XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、参照ステートメントを XML Mule フローおよび Apache Maven `pom.xml`​ ファイルに追加することで、アプリケーションで <コネクタ> にアクセスできます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Studio を使用して、ここで説明されている手動プロセスを回避できます。AS2 Connector を Anypoint Studio にインストールすると、Studio は自動的に XML コードに AS2 Connector の名前空間およびスキーマの場所を入力し、<code>pom.xml</code>​ ファイルに連動関係を追加します。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを設定 XML のヘッダーの `mule`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/as2-mule4
http://www.mulesoft.org/schema/mule/as2/current/mule-as2-mule4.xsd
```

次の例は、XML 内に名前空間ステートメントが配置される方法を示しています。

```xml
[source,xml,linenums]
<mule xmlns:http="http://www.mulesoft.org/schema/mule/http"
xmlns:as2="http://www.mulesoft.org/schema/mule/as2-mule4"
xmlns="http://www.mulesoft.org/schema/mule/core"
xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:spring="http://www.springframework.org/schema/beans"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	    xsi:schemaLocation="http://www.springframework.org/schema/beans
	    http://www.springframework.org/schema/beans/spring-beans-current.xsd
        http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
        http://www.mulesoft.org/schema/mule/as2-mule4
	http://www.mulesoft.org/schema/mule/as2/current/mule-as2-mule4.xsd">
      <!-- put your global configuration elements and flows here -->
</mule>
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

`pom.xml`​ Maven ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、この XML スニペットを `pom.xml`​ ファイルに含め、コネクタへのアクセスを有効にします。Mule Runtime Engine は、`RELEASE`​ 連動関係キーワードを現在のバージョンに変換します。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-as2-connector</artifactId>
  <version>5.1.0</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

最新の `pom.xml`​ ファイル情報を取得するには、​[Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

名前空間および `pom.xml`​ ファイルを完了したら、[例](https://docs.mulesoft.com/jp/as2-connector/5.1/as2-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)