---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7635ac460d0f662d4ddd64a70b3dccb4b8c0f4d6b06e37b74e204b0216945ad2
title: Amazon SNS 4.6 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.6/amazon-sns-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.6/amazon-sns-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7352d9889348ac33cc47363799ff27dff522501c1f392ff76541a8a9116649d
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.6"
latest: false
---
# Amazon SNS 4.6 の XML と Maven のサポート

(Studio XML エディターまたはテキストエディターから) XML で Mule アプリケーションを手動でコーディングする場合、次のアクションを実行してコネクタへのアクセス権を取得する必要があります。

1. コネクタの名前空間を XML フローに追加する。
2. 連動関係情報を Apache Maven ​`pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターでパレットからキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

次のコードを設定 XML のヘッダーの ​`<mule>`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/sns
http://www.mulesoft.org/schema/mule/sns/current/mule-sns.xsd
```

次の例は、​`<mule>`​ XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<?xml version="1.0"?>

<mule xmlns:http="http://www.mulesoft.org/schema/mule/http"
   xmlns:sns="http://www.mulesoft.org/schema/mule/sns"
   xmlns="http://www.mulesoft.org/schema/mule/core"
   xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
   xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
   http://www.mulesoft.org/schema/mule/sns
   http://www.mulesoft.org/schema/mule/sns/current/mule-sns.xsd
   http://www.mulesoft.org/schema/mule/http
   http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd">

<!-- Put your flows and configuration elements here -->

</mule>
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Maven ​`pom.xml`​ ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを ​`pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-amazon-sns-connector</artifactId>
  <version>x.x.x</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

名前空間および ​`pom.xml`​ ファイルを完了したら、​[例](https://docs.mulesoft.com/jp/amazon-sns-connector/4.6/amazon-sns-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)