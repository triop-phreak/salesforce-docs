---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ffed2fb2f35ab3cc4b2c822d7e0eafc61623043fc0c2cb2cf48d27ee333f10c1
title: Hadoop (HDFS) Connector - XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/hdfs-connector/latest/hdfs-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/hdfs-connector/latest/hdfs-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7078a76f683da5cdd5a9ff5720fdcd72ecb4650039b5407909bfdb4e878b4db6
description: MuleSoft Documentation Site
products:
  - Hadoop (HDFS) Connector
release: "6.0"
latest: true
---
# Hadoop (HDFS) Connector - XML と Maven のサポート

Anypoint Studio の XML エディターまたはテキストエディターから XML で Mule アプリケーションを手動でコーディングする場合、参照名前空間ステートメントを XML Mule フローに、連動関係を Apache Maven POM ファイルに追加することで、アプリケーションのコネクタへのアクセスを設定します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Anypoint Studio を使用すると、この手動プロセスを回避できます。Studio でコネクタを追加すると、Studio は自動的に XML コードにコネクタの名前空間およびスキーマの場所を入力し、​<code>pom.xml</code>​ ファイルに連動関係を追加します。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#コネクタの参照名前空間ステートメントの追加)コネクタの参照名前空間ステートメントの追加

次のコードを設定 XML のヘッダーの ​`mule`​ タグ内に貼り付けます。

```xml
http://www.mulesoft.org/schema/mule/hdfs
http://www.mulesoft.org/schema/mule/hdfs/current/mule-hdfs.xsd
```

次の例は、XML 内に名前空間ステートメントが配置される方法を示しています。

```xml
<mule xmlns:hdfs="http://www.mulesoft.org/schema/mule/hdfs"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
	http://www.mulesoft.org/schema/mule/hdfs
	http://www.mulesoft.org/schema/mule/hdfs/current/mule-hdfs.xsd">
```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Apache Maven ​`pom.xml`​ ファイルは Anypoint Studio によって生成され、Mule アプリケーションコネクタの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを POM ファイルに含めてこのコネクタにアクセスできるようにします。

```xml
<dependency>
	<groupId>org.mule.connectors</groupId>
    <artifactId>mule-hdfs-connector</artifactId>
    <version>6.0.3</version>
    <classifier>mule-plugin</classifier>
</dependency>
```

コネクタの ​`version`​ が、使用しているバージョンと一致していることを確認します。

最新の ​`pom.xml`​ ファイル情報を取得する手順は、次のとおりです。

1. [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ に移動します。
2. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
3. Exchange で、「​`hdfs`​」を検索します。
4. **\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)