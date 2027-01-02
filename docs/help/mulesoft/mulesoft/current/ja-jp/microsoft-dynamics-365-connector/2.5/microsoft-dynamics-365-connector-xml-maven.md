---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7cb377c4754ebb7c5632b804950c3a4d5ace4e525e43bc34807688a123ce1b2
title: Microsoft Dynamics 365 Connector 2.5 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dynamics-365-connector/2.5/microsoft-dynamics-365-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/2.5/microsoft-dynamics-365-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8bfa912b8e1567cd00f2d11ea1103eb06337d6973011fde3b2edba8c223a44c7
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 Connector
release: "2.5"
latest: false
---
# Microsoft Dynamics 365 Connector 2.5 の XML と Maven のサポート

Anypoint Studio の XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、XML Mule フローと Apache Maven pom.xml ファイルに参照ステートメントを追加して、アプリケーションで Microsoft Dynamics 365 Connector にアクセスできます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Studio を使用して、このトピックで説明されている手動プロセスを回避できます。Microsoft Dynamics 365 Connector を Anypoint Studio にインストールすると、Studio によって自動的に XML コードに Microsoft Dynamics 365 Connector の名前空間とスキーマの場所が入力され、pom.xml ファイルに連動関係が追加されます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを設定 XML のヘッダーの ​`mule`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/microsoft-dynamics-365
http://www.mulesoft.org/schema/mule/microsoft-dynamics-365/current/mule-microsoft-dynamics-365.xsd
```

次の例は、XML 内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:$2="http://www.mulesoft.org/schema/mule/$2"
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
	http://www.mulesoft.org/schema/mule/$2
	http://www.mulesoft.org/schema/mule/$2/current/mule-$2.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Maven ​`pom.xml`​ ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、この XML スニペットを pom.xml ファイルに含め、コネクタへのアクセスを有効にします。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-microsoft-dynamics365-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

名前空間および ​`pom.xml`​ ファイルを完了したら、​[例](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/2.5/microsoft-dynamics-365-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)