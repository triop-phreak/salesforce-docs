---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c7def6f0b9205de81ca818ec568439f6abfb4c852c1dca028cd3158d22357e5
title: WSS Module の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/wss-module/1.0/wss-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/wss-module/1.0/wss-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ad85285effbe42c0b22f9e46c18e7726b0ef93b94f80cb0586eac357ad025c9
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "1.0"
latest: false
---
# WSS Module の XML と Maven のサポート

Studio XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、次のアクションを実行してコネクタへのアクセス権を取得する必要があります。

コネクタの名前空間を XML フローに追加する。

連動関係情報を Maven ​`pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターで \[Mule Palette (Mule パレット)\] からキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

Studio XML エディターまたは別のテキストエディターで Mule アプリケーションを手動でコーディングする場合、次のコードを XML 設定の <mule> タグの内部に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/wss
http://www.mulesoft.org/schema/mule/wss/current/mule-wss.xsd
```

次の例は、​`mule`​ XML ブロック内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule
	xmlns:wss="http://www.mulesoft.org/schema/mule/wss"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/wss
	http://www.mulesoft.org/schema/mule/wss/current/mule-wss.xsd">

</mule>
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

`pom.xml`​ Apache Maven ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを POM ファイルに含めてこのコネクタにアクセスできるようにします。

```xml
<dependency>
        <groupId>org.mule.modules</groupId>
        <artifactId>mule-wss-module</artifactId>
        <version>1.0.0</version>
        <classifier>mule-plugin</classifier>
    </dependency>
```

最新の pom.xml ファイル情報を取得する手順は、次のとおりです。

1. [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ に移動します。
2. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
3. Exchange で、「​`WSS Module`​」を検索します。
4. コネクタを選択します。
5. 画面の右上付近にある ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

名前空間および ​`pom.xml`​ ファイルを完了したら、​[例](https://docs.mulesoft.com/jp/wss-module/1.0/wss-examples)​を試すことができます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)