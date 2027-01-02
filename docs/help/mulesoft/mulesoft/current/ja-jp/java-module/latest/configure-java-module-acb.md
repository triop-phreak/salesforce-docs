---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08e2ecdcf649c2ca8cf0d9d0264e4bbf668df41f039cfaca3d51f55c143e581f
title: Anypoint Code Builder を使用した Java Module の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/java-module/latest/configure-java-module-acb.md
canonical_url: https://docs.mulesoft.com/jp/java-module/latest/configure-java-module-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c6e9c580af6ba7a2a1a885d90c79f41e26302861c24dc2bbe22f8a093d800fd
description: MuleSoft Documentation Site
products:
  - Java Module
release: "2.0"
latest: true
---
# Anypoint Code Builder を使用した Java Module の設定

Anypoint Code Builder プロジェクトで使用する Java Module を使用してカスタム Java コードを定義します。Anypoint Code Builder を使用して Java Module を設定するには、Anypoint Code Builder で基本インテグレーションプロジェクトを作成し、ビジネスロジックを処理する Mule アプリケーションにコネクタと他のコンポーネントを追加してから、Java Module の属性を設定します。

## [](#始める前に)始める前に

Anypoint Code Builder インテグレーションを作成する前に、次の作業を行う必要があります。

- [Anypoint Code Builder の Web またはデスクトップ IDE をセットアップしてアクセスします](https://docs.mulesoft.com/anypoint-code-builder/start-acb)​。
- Anypoint Platform にアクセスするためのログイン情報を用意します。
- Extension Pack for Java (Microsoft 提供) が Visual Studio Code にインストールされていることを確認します。

## [](#creating-new-integration-project)新しいインテグレーションプロジェクトの作成

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

新しいインテグレーションプロジェクトを作成すると、Anypoint Code Builder によりプロジェクトに ​`src/main/java`​ および ​`/src/test/java`​ フォルダーが作成されます。既存のプロジェクトの場合、これらのフォルダーを手動で作成できます。

## [](#adding-components-to-project)プロジェクトへのコンポーネントの追加

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configuring-component-attributes)コンポーネント属性の設定

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configure-trigger)フローのトリガーを設定する

トリガー (ソース) は、指定された条件が満たされたときにフローを開始します。コネクタに独自のソースが関連付けられている場合、コネクタ固有のトリガーを使用してフローを開始できます。各コネクタトリガーには、固有の設定があります。

このコネクタの以下のソースを設定できます。

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

### [](#configuring-new)新しい操作の設定

Java Module の ​**New**​ 操作を使用して新しいクラスインスタンスを作成します。コンストラクターの識別子にクラス名とコンストラクター名が含まれます。コンストラクターは、各パラメーターの型を含む署名の詳しい説明です。

たとえば、​`org.bar.Me`​ クラスに属する ​`Me(String name, int age)`​ というコンストラクターを呼び出す場合、このメソッドの識別子は ​`Me(String,int)`​ になります。

Anypoint Code Builder UI で ​**New**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[New\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。 Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\]
    
    1. **\[Constructor (コンストラクター)\]**​ で、使用するコンストラクターを検索して選択します。
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">この項目が空白の場合、更新アイコンをクリックして入力してください。</td></tr></tbody></table>
3. **\[Advanced (詳細)\]**​ タブを選択して、次の属性を設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスインスタンスを割り当てる変数の名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーのマッピング</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule エラー種別をマップするカスタムエラー種別。マッピングは、アプリケーションのエラーをさらに識別してグループ化するのに役立つ場合があります。この属性は、XML エディターで設定します。<a href="https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept" class="xref page">Mule Errors</a>を参照してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>
4. **\[Input/Output (入力/出力)\]**​ タブを選択して、DataWeave に保存される入力変数と出力変数を絞り込んで表示します。

クラスインスタンスを追加したら、​[**Invoke**​ 操作を設定します](#configuring-invoke)​。

### [](#configuring-invoke)Invoke 操作の設定

指定したクラスインスタンスを使用して引数を指定したメソッドを呼び出します。呼び出すメソッドの識別子にはクラス名とメソッド名が含まれます。

Anypoint Code Builder UI で ​**Invoke**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Invoke\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。
    
    1. メソッドを呼び出すためのクラス​**インスタンス**​を選択します。
        
        この値は ​**New**​ 操作に割り当てられる対象変数です。 Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\]

### [](#configuring-invoke-static)Invoke Static 操作の設定

指定した引数で静的メソッドを呼び出します。

Anypoint Code Builder UI で ​**Invoke Static**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Invoke Static\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。 Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\] Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$acb-java-module-partial.adoc\[\]

### [](#validate-type-操作の設定)Validate Type 操作の設定

クラスインスタンスが、​**Validate Type**​ 操作を使用する想定されるクラス (​`instanceof`​) のインスタンスであることを確認します。

Anypoint Code Builder UI で ​**Validate Type**​ の属性を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Validate type\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。
    
    1. インスタンスが所属する ​**\[Class (クラス)\]**​ を選択します。
    2. 検証するクラス​**インスタンス**​の名前を入力します。
    3. **\[Accept subtypes (サブタイプの受け入れ)\]**​ を選択して、クラスのサブタイプを受け入れます。
        
        クラスインスタンスのクラスが同じである必要がある場合は、このオプションをオフにします。

## [](#例)例

### [](#creating-java-class)Java クラスの作成

アプリケーションフローで使用するメソッドが含まれる Java クラスを作成します。プロジェクトに作成するクラスは、Anypoint Code Builder ワークスペースの他のプロジェクトでは使用できません。

1. Anypoint Code Builder プロジェクトの ​`src/main/java`​ の下に ​`com.me`​ という新しい Java パッケージを作成します。
2. `TaxCalculator.java`​ という新しい Java クラスを作成し、実装を追加します。次に例を示します。
    
    ```java
    package com.me;
    
    public class TaxCalculator {
    
        private Double percentBaseTax = 7.0;
    
        public Double calculateTax(Double price, Integer percentAdditionalTax) {
            return price * (this.percentBaseTax + percentAdditionalTax) / 100;
        }
    
        public Boolean isTaxFree(Double price) {
            if (price < 10) {
                return true;
            }
            return false;
        }
    }
    ```

このコードの例には 2 つのメソッドがあります。

- `calculateTax`​。​`price`​ および ​`percentAdditionalTax`​ パラメーターを受け取ります。
- `isTaxFree`​。​`price`​ パラメーターを受け取ります。

### [](#http-トリガーを設定する)HTTP トリガーを設定する

1. キャンバス UI で ​**\[Listener\]**​ コンポーネントをクリックします。
2. 必要に応じて、編集アイコンをクリックして ​**Listener**​ コンポーネントの名前を変更します。
3. コネクタの設定ファイルを選択するか、フローの外部の XML に HTTP 設定を追加します。次に例を示します。
    
    ```xml
    <mule xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    	xmlns:http="http://www.mulesoft.org/schema/mule/http"
    	xmlns:java="http://www.mulesoft.org/schema/mule/java" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
    	http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
    	http://www.mulesoft.org/schema/mule/java http://www.mulesoft.org/schema/mule/java/current/mule-java.xsd">
      <http:listener-config name="HTTP_listener_config">
        <http:listener-connection host="0.0.0.0" port="8081" />
      </http:listener-config>
      <flow name="name1">
        <http:listener path="/calculatePath" config-ref="HTTP_listener_config" doc:name="Listener" doc:id="511e4743-a5ed-4e74-8174-ead32ff575ea" allowedMethods="POST" />
      </flow>
    </mule>
    ```
4. **\[General (一般)\]**​ タブの ​**\[Path (パス)\]**​ 項目に​`「/calculateTax」`​と入力します。
5. **\[Advanced (詳細)\]**​ タブで ​**\[Allowed methods (許可されるメソッド)\]**​ を ​`POST`​ に設定します。

### [](#新しいクラスインスタンスを作成する)新しいクラスインスタンスを作成する

この例で使用するメソッドは非静的のため、新しいクラスインスタンスを作成する必要があります。

1. キャンバスで ​**\[New\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。
    
    1. 使用するメソッドが含まれる ​**\[Class (クラス)\]**​ を選択します。この場合は ​`com.me.TaxCalculator`​ です。
    2. 使用する ​**\[Method (メソッド)\]**​ を選択します。この場合は ​`TaxCalculator()`​ です。
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">この項目が空白の場合、更新アイコンをクリックして入力してください。</td></tr></tbody></table>
3. **\[Advanced (詳細)\]**​ タブで、新しいクラスインスタンスを ​`taxCalculator`​ という対象変数に割り当てます。
    
    コードは次のようになります。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:java="http://www.mulesoft.org/schema/mule/java" xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
  http://www.mulesoft.org/schema/mule/java http://www.mulesoft.org/schema/mule/java/current/mule-java.xsd
  http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
  http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">

  <http:listener-config name="HTTP_Listener_config">
    <http:listener-connection host="0.0.0.0" port="8081" />
  </http:listener-config>

  <flow name="java1">
    <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/calculateTax" allowedMethods="POST"/>
    <java:new class="com.me.TaxCalculator" constructor="TaxCalculator()" target="taxCalculator" />
  </flow>
</mule>
```

### [](#invoke-操作を追加する)Invoke 操作を追加する

メソッドを呼び出すには、​**Invoke**​ 操作を追加します。

1. キャンバスで ​**\[Invoke\]**​ コンポーネントをクリックします。
2. **\[General (一般)\]**​ タブで次の手順を実行します。
    
    1. メソッドを呼び出すためのクラス​**インスタンス**​として​`「#[vars.taxCalculator]」`​と入力します。
    2. 使用するメソッドが含まれる ​**\[Class (クラス)\]**​ を選択します。この場合は ​`com.me.TaxCalculator`​ です。
    3. 使用する ​**\[Method (メソッド)\]**​ を選択します。この場合は ​`calculateTax(java.lang.Double,java.lang.Integer)`​ です。
        
        表示されているメソッドは標準の非静的 Java メソッドと、作成したメソッドです。
3. **\[Advanced (詳細)\]**​ タブで、Invoke 操作を ​`taxResult`​ という対象変数に割り当てます。
4. XML エディターで Java 引数を DataWeave 式として追加します。
    
    ```xml
    <java:args>#[{
            arg0: payload:price,
            arg1: payload:percentAdditionalTax
          }]</java:args>
    ```

XML コードは次のようになります。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:java="http://www.mulesoft.org/schema/mule/java" xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
  http://www.mulesoft.org/schema/mule/java http://www.mulesoft.org/schema/mule/java/current/mule-java.xsd
  http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
  http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">

  <http:listener-config name="HTTP_Listener_config">
    <http:listener-connection host="0.0.0.0" port="8081" />
  </http:listener-config>

  <flow name="java1">
    <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/calculateTax" allowedMethods="POST"/>
    <java:new class="com.me.TaxCalculator" constructor="TaxCalculator()" target="taxCalculator" />

    <java:invoke instance="#[vars.taxCalculator]" class="com.me.TaxCalculator" method="calculateTax(Double, Integer)" target="taxResult">
      <java:args>#[{
        arg0: payload.price,
        arg1: payload.percentAdditionalTax
      }]</java:args>
    </java:invoke>
  </flow>
</mule>
```

### [](#set-payload-トランスフォーマーを追加する)Set Payload トランスフォーマーを追加する

メッセージのペイロードを更新するには、Set Payload (​`set-payload`​) コンポーネントを使用します。ペイロードは、文字列リテラルまたは DataWeave 式です。

1. キャンバス UI で ​![](anypoint-code-builder::icon-plus.png)​ (​**\[Add component (コンポーネントを追加)\]**​) アイコンをクリックします。
2. **\[Add Component (コンポーネントを追加)\]**​ パネルで、「​`Set Payload`​」を検索して選択します。
3. **\[Set Payload\]**​ コンポーネントをクリックします。
4. **\[General (一般)\]**​ タブで、​**\[Value (値)\]**​ に「​`#[vars.taxResult as String]`​」と入力します。
5. **\[Encoding (エンコード)\]**​ で ​**\[ISO 10646/Unicode(UTF8)\]**​ を選択します。
6. **\[Mime type (MIME タイプ)\]**​ で ​**\[text/plain (テキスト/プレーン)\]**​ を選択します。

XML コードは次のようになります。

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:java="http://www.mulesoft.org/schema/mule/java" xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
  http://www.mulesoft.org/schema/mule/java http://www.mulesoft.org/schema/mule/java/current/mule-java.xsd
  http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
  http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">

  <http:listener-config name="HTTP_Listener_config">
    <http:listener-connection host="0.0.0.0" port="8081" />
  </http:listener-config>

  <flow name="java1">
    <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/calculateTax" allowedMethods="POST"/>
    <java:new class="com.me.TaxCalculator" constructor="TaxCalculator()" target="taxCalculator" />

    <java:invoke instance="#[vars.taxCalculator]" class="com.me.TaxCalculator" method="calculateTax(Double, Integer)" target="taxResult">
      <java:args>#[{
        arg0: payload.price,
        arg1: payload.percentAdditionalTax
      }]</java:args>
    </java:invoke>

    <set-payload value="#[vars.taxResult as String]" doc:name="Set payload" doc:id="kyujdh" mimeType="text/plain" encoding="UTF-8"/>
  </flow>
</mule>
```

### [](#run-debug-mode)デバッグモードでアプリケーションを実行する

デバッグ条件を設定したら、デバッグセッションを実行し、各ブレークポイントで Mule アプリケーションを評価します。

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\] Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>[Run (実行)]</strong>​ &gt; ​<strong>[Start without Debugging (デバッグなしで実行)]</strong>​ を選択すると、エラーが発生します。</td></tr></tbody></table>

Anypoint Code Builder でアプリケーションがパッケージ化され、埋め込み Mule Runtime Engine にデプロイされます。 ターミナルが開き、状況を参照できます。

![ターミナルウィンドウでのデバッグの状況](anypoint-code-builder::deb-terminal-running.png)

ターミナルにメッセージが表示されます。ステータスバーが赤に変わり、アプリケーションが実行中であることが示されます。

デバッグツールバーのボタンを使用して、Mule アプリケーションのデバッグを制御します。

## [](#関連情報)関連情報

Unresolved include directive in modules/ROOT/pages/configure-java-module-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\] [Java Module リファレンス](https://docs.mulesoft.com/jp/java-module/latest/java-reference)