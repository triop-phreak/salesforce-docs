---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c90b0749e746dcd1f3fe3641559a06afee6d79240ea546f4fe53b9a66292126
title: Agentforce Connector 1.0 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/agentforce-connector/1.0/agentforce-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/agentforce-connector/1.0/agentforce-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3aed1c7e198968029ea9fe44651a001c5554c2b02f2d8d318fa97892f6db4e48
description: MuleSoft Documentation Site
products:
  - Agentforce Connector
release: "1.0"
latest: false
---
# Agentforce Connector 1.0 の XML と Maven のサポート

Unresolved include directive in modules/ROOT/pages/agentforce-connector-xml-maven.adoc - include::connectors::partial$t-xml-maven-partial.adoc\[\]

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを設定 XML のヘッダーの ​`mule`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/ms-agentforce
http://www.mulesoft.org/schema/mule/ms-agentforce/current/mule-ms-agentforce.xsd
```

次の例は、​`<mule>`​ XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:ms-agentforce="http://www.mulesoft.org/schema/mule/ms-agentforce"
    xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
    http://www.mulesoft.org/schema/mule/http
	http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
    http://www.mulesoft.org/schema/mule/ms-agentforce
	http://www.mulesoft.org/schema/mule/ms-agentforce/current/mule-ms-agentforce.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Apache Maven ​`pom.xml`​ ファイルは Anypoint Code Builder と Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを ​`pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします:

```xml
<dependency>
	<groupId>com.mulesoft.connectors</groupId>
	<artifactId>mule4-agentforce-connector</artifactId>
	<version>x.x.x</version>
	<classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得する手順は、次のとおりです。

1. [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ に移動します。
2. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
3. Exchange で、​`「agentforce」`​を検索します。
4. コネクタを選択します。
5. 画面の右上付近にある ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Agentforce Connector の概要](https://docs.mulesoft.com/jp/agentforce-connector/1.0/)
- [Agentforce Connector リファレンス](https://docs.mulesoft.com/jp/agentforce-connector/1.0/agentforce-connector-reference)