---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6db678ee19c0d91aafce8d5df7ec619d1b175e2dd73bfeffa24228c268db33fd
title: Cassandra の XML および Maven サポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cassandra-connector/3.1/cassandra-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/cassandra-connector/3.1/cassandra-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 888b4325783e01c6ee5a23a41843b90a4caa36db22cc5c82099ce22492907af0
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "3.1"
latest: false
---
# Cassandra の XML および Maven サポート

Studio XML エディターまたはスタンドアロンから XML で Mule アプリケーションを手動でコーディングする場合、コネクタへのアクセス権を取得するには、次の操作を行う必要があります。

- コネクタの名前空間を XML フローに追加する。
- 連動関係情報を Maven ​`pom.xml`​ ファイルに追加する。

Studio ビジュアルエディターでパレットからキャンバスにコネクタをドラッグすると、コネクタの名前空間とスキーマの場所が自動的に XML コードに入力されます。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

Studio の XML エディターまたは別のテキストエディターで Mule アプリケーションを手動でコーディングする場合、次のコードを設定 XML のヘッダーの ​`<mule>`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/cassandra-db
http://www.mulesoft.org/schema/mule/cassandra-db/current/mule-cassandra-db.xsd
```

## [](#maven-pom-ファイルの設定)Maven POM ファイルの設定

pom.xml は、Anypoint Studio で生成される Maven ファイルで、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、この XML スニペットを pom.xml ファイルに含め、このコネクタへのアクセスを有効にします。

XML でアプリケーションを手動で作成する場合は、プロジェクトの ​`pom.xml`​ をセットアップします。

```xml
<repositories>
   <repository>
        <id>mule-ee-releases</id>
        <name>MuleEE Releases Repository</name>
        <url>https://repository-master.mulesoft.org/nexus/content/repositories/releases-ee/</url>
    <repository>
        <id>mule-ee-snapshots</id>
        <name>MuleEE Snapshots Repository</name>
        <url>https://repository-master.mulesoft.org/nexus/content/repositories/ci-snapshots/</url>
    </repository>
</repositories>
```

次のスニペットは、特定のバージョンのプロジェクトの連動関係を示しています。

```xml
<dependency>
  <groupId>com.mulesoft.connectors</groupId>
  <artifactId>mule-cassandradb-connector</artifactId>
  <version>3.1.1</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

`<version>`​ タグのコンテンツを、使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得するには、​ [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ でコネクタにアクセスし、​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

これで XML と Maven が完了したので、​[例](https://docs.mulesoft.com/jp/cassandra-connector/3.1/cassandra-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)