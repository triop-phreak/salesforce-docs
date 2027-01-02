---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ea6eada1f1a5991f4301c7f1bc21bc779e872a91b628c50c25a55ec522713ed3
title: Salesforce XML と Maven のサポート v10.2 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-connector/10.2/salesforce-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-connector/10.2/salesforce-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2ff248cb053644e769a1169d1ce7508c4c2043cc0737c5009a679e8ef75b3d1
description: MuleSoft Documentation Site
products:
  - Salesforce Connector
release: "10.2"
latest: false
---
# Salesforce XML と Maven のサポート v10.2 - Mule 4

Anypoint Studio の XML エディターまたはテキストエディターで Mule アプリケーションを手動でコーディングする場合、次のアクションを実行してコネクタへのアクセス権を取得します。

- コネクタの名前空間を XML フローに追加する。
- 連動関係情報を Maven `pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターでパレットからキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを設定 XML のヘッダーの `<mule>`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/salesforce
http://www.mulesoft.org/schema/mule/salesforce/current/mule-salesforce.xsd
```

次の例は、`mule`​ XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:salesforce="http://www.mulesoft.org/schema/mule/salesforce"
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
	http://www.mulesoft.org/schema/mule/salesforce
	http://www.mulesoft.org/schema/mule/salesforce/current/mule-salesforce.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Maven の `pom.xml`​ ファイルは Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを `pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-salesforce-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を Exchange から取得したバージョン情報に置き換えます。コネクタバージョンが使用しているバージョンに対応していることを確認します。

最新の `pom.xml`​ ファイル情報を取得するには、​[Anypoint Exchange](https://www.mulesoft.com/exchange/)​ のコネクタにアクセスして、**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。。

## [](#次のステップ)次のステップ

名前空間および `pom.xml`​ ファイルを完了したら、[例](https://docs.mulesoft.com/jp/salesforce-connector/10.2/salesforce-connector-examples)​を作成できます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)