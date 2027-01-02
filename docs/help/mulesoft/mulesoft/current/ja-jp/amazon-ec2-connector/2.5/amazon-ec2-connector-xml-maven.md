---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a205d3a0115adc49418532d9e11f27b0b377844cb76ef23abcc710e60a25a52
title: Amazon EC2 Connector 2.5 の XML と Maven のサポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-ec2-connector/2.5/amazon-ec2-connector-xml-maven.md
canonical_url: https://docs.mulesoft.com/jp/amazon-ec2-connector/2.5/amazon-ec2-connector-xml-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 654af15648f7f859844daf28c0a119bf3abd2ae2ce91eb3a27b93e0206612160
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "2.5"
latest: true
---
# Amazon EC2 Connector 2.5 の XML と Maven のサポート

XML で Mule アプリケーションを手動でコーディングすることもできますが、Anypoint Studio を使用した方が効率的です。

- Anypoint Studio の XML エディターまたはテキストエディターから Mule Runtime Engine (Mule) アプリケーションを手動でコーディングする場合、参照ステートメントを XML Mule フローと Apache Maven ​`pom.xml`​ ファイルの両方に追加することで、アプリケーションからコネクタにアクセスできます。
- Studio でコネクタを追加すると、Studio は自動的に XML コードにコネクタの名前空間およびスキーマの場所を入力し、​`pom.xml`​ ファイルに連動関係を追加します。

## [](#コネクタの名前空間の追加)コネクタの名前空間の追加

1. 設定ファイルに Amazon EC2 の名前空間とスキーマの場所を含めます。
    
    名前空間: `http://www.mulesoft.org/schema/mule/ec2`  
    スキーマの場所: `http://www.mulesoft.org/schema/mule/ec2/current/mule-ec2.xsd`
    
    これらのステートメントは、Mule アプリケーションを開始する ​`<mule>`​ ブロックに表示されます。
    
    ```xml
    <mule xmlns:ec2="http://www.mulesoft.org/schema/mule/ec2"
    	xmlns="http://www.mulesoft.org/schema/mule/core"
    	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
    	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    	xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
    	http://www.mulesoft.org/schema/mule/core/current/mule.xsd
    	http://www.mulesoft.org/schema/mule/ec2
    	http://www.mulesoft.org/schema/mule/ec2/current/mule-ec2.xsd">
    ```
2. 次のグローバル設定コードを使用して、フローの外側にグローバル Amazon EC2 設定を作成します。
    
    ```xml
    <ec2:config name="Amazon_EC2_configuration" doc:name="Amazon EC2 Configuration" >
    	<ec2:basic-connection
    		accessKey="${amazon.accesskey}"
    		secretKey="${amazon.secretkey}"
    		region="${amazon.region}"
    		sessionToken="{amazon.sessionToken}"/>
    </ec2:config>
    ```

## [](#pom-ファイルの連動関係の追加)POM ファイルの連動関係の追加

Apache Maven ​`pom.xml`​ ファイルは Anypoint Studio によって生成され、Mule アプリケーションの連動関係が含まれます。Mule アプリケーションを手動でコーディングする場合、次の XML スニペットを ​`pom.xml`​ ファイルに含めてこのコネクタにアクセスできるようにします:

```xml
<dependency>
    <groupId>com.mulesoft.connectors</groupId>
    <artifactId>mule-amazon-ec2-connector</artifactId>
    <version>x.x.x</version>
    <classifier>mule-plugin</classifier>
</dependency>
```

`x.x.x`​ を使用しているコネクタに対応するバージョンに置き換えます。

最新の ​`pom.xml`​ ファイル情報を取得する手順は、次のとおりです。

1. [Anypoint Exchange](https://www.mulesoft.com/exchange/)​ に移動します。
2. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
3. Exchange で、「​`amazon ec2`​」を検索します。
4. **\[Amazon EC2 Connector\]**​ を選択します。
5. 画面の右上付近にある ​**\[Dependency Snippets (連動関係スニペット)\]**​ をクリックします。

## [](#次のステップ)次のステップ

名前空間および ​`pom.xml`​ ファイルを完了したら、​[例](https://docs.mulesoft.com/jp/amazon-ec2-connector/2.5/amazon-ec2-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)