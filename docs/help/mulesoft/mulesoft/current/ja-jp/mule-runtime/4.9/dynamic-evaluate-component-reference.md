---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c8569c7242293549b0297def3dceda4c8a7464f768a05b75394bdb29790b471
title: Dynamic Evaluate コンポーネント
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/dynamic-evaluate-component-reference.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/dynamic-evaluate-component-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b8e0251fe5ea2ec857bac3d3703453e260fac19e2fbaaa0e64110c9abfcf9c8d
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Dynamic Evaluate コンポーネント

Dynamic Evaluate コンポーネントは、式を評価して DataWeave スクリプトを選択し、新しいスクリプトを実行して結果を生成します。この動作により、​[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.9/transform-component-about)​でハードコード化する代わりに、動的にスクリプトを選択できます。

スクリプトには、​`message`​、​`payload`​、​`vars`​、​`attributes`​ などの通常の​[コンテキスト変数](https://docs.mulesoft.com/dataweave/latest/dataweave-variables-context)​を使用できますが、キー - 値ペアのセットを指定することによってカスタム変数を追加することもできます。

## [](#動的評価の設定)動的評価の設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 33.3335%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave 式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule が実行する DataWeave スクリプトを選択する式を指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>expression="#[vars.generateOrderScript]"</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーター</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave 式</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave スクリプトが評価するパラメーターとして設定されるキー-値ペアを指定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[{joiner: ' and ', id: payload.user.id}]</code>​</p></td>
</tr>
</tbody>
</table>

## [](#ファイルシステムから-dataweave-スクリプトを評価する例)ファイルシステムから DataWeave スクリプトを評価する例

次の例は、Dynamic Evaluate コンポーネントで、ファイルシステムのローカルに保存されている DataWeave スクリプトを選択して実行する方法を示しています。アプリケーションのフロー動作は次のようになります。

1. HTTP Listener ソースで、​`locale`​ クエリパラメーターとペイロードを含む POST URL 要求をリスンします。
2. File Read 操作で、HTTP 要求で受信した ​`locale`​ クエリパラメーターを使用して、パラメーター名に一致する DataWeave スクリプトをローカルで検索します。
3. File Read 操作で、スクリプトのコンテンツを新しい変数に保存します。
4. Dynamic Evaluate コンポーネントで、変数に保存された DataWeave 式を実行します。
5. Logger コンポーネントで、変換のペイロード結果をログに記録します。

ローカルに保存された DataWeave スクリプトは、ローカルではなくデータベースに保存することができ、ファイルシステムではなくデータベースからファイルを選択するようにアプリケーションを変更できます。これにより、アプリケーションのデプロイおよび実行中に任意の ​`.dwl`​ ファイルを置き換えることができ、アプリケーションを変更または再デプロイすることなく、実行する DataWeave スクリプトを変更できます。

この例では、2 つの DataWeave スクリプトを作成してローカルに保存し、Mule アプリケーションを作成して、アプリケーションを実行およびテストします。

![Anypoint Studio の Dynamic Evaluate コンポーネントが表示されているフロー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/dynamic-evaluate-flow-1.png)

Figure 1. Anypoint Studio での Dynamic Evaluate フローの例

### [](#dataweave-スクリプトの作成と保存)DataWeave スクリプトの作成と保存

ファイルシステムから DataWeave スクリプトを評価する最初のステップは、スクリプトを作成してローカルに保存することです。

1. Studio で新しい Mule プロジェクトを作成します。
2. **Package Explorer**​ ウィンドウの Mule プロジェクト名の下で、​**src/main/resources**​ フォルダーをクリックし、​**\[New (新規)\] > \[File (ファイル)\]**​ を選択します。
3. **\[File name (ファイル名)\]**​ 項目で、名前 ​`dw_en-US.dwl`​ を追加して、新しい DataWeave スクリプトファイルを作成します。
4. **\[Finish (完了)\]**​ をクリックします。
5. **dw\_en-US.dwl**​ ウィンドウで、次の DataWeave 式を貼り付けます。
    
    ```dataweave
    %dw 2.0
    output application/json
    ---
    {
        "First Name": payload.name,
        "Last Name": payload.last,
        "Country": payload.loc
    }
    ```
6. 前の手順を繰り返して、次の DataWeave 式を含む ​`dw_es-AR.dwl`​ という名前の新しいファイルを作成します。
    
    ```dataweave
    %dw 2.0
    output application/json
    ---
    {
        "Nombre": payload.name,
        "Apellido": payload.last,
        "País": payload.loc
    }
    ```
7. 変更を保存します。

### [](#mule-アプリケーションの作成)Mule アプリケーションの作成

サンプルスクリプトを作成してローカルに保存したら、Studio で Mule アプリケーションを作成します。

1. **Package Explorer**​ ウィンドウの ​**src/main/mule (フロー)**​ フォルダーで、フローの ​`.xml`​ ファイルに移動します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**HTTP Listener**​ ソースを選択してキャンバスにドラッグします。  
    ソースが受信 HTTP 要求をリスンすることでフローが開始します。
3. **\[Path (パス)\]**​ 項目を ​`/test`​ に設定します。
4. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の HTTP リスナーのすべてのインスタンスで使用できるグローバル要素を設定します。
5. **\[General (一般)\]**​ タブで、次の項目を設定します。
    
    - **Host (ホスト)**​: `All Interfaces [0.0.0.0] (default)`
    - **Port (ポート)**​: `8081`
6. **\[OK\]**​ をクリックします。
7. **\[File Read\]**​ 操作を ​**\[HTTP Listener\]**​ の右にドラッグします。
8. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の File Read 操作のすべてのインスタンスで使用できるグローバル要素を設定します。
9. **\[General (一般)\]**​ タブで、​**\[Working Directory (作業ディレクトリ)\]**​ 項目を Studio プロジェクトと以前の DataWeave スクリプトを含むメインリソースフォルダーに設定します。
    
    `/Users/username/AnypointStudio/studio-workspace/dynamicevaluate/src/main/resources`
10. **\[OK\]**​ をクリックします。
11. **\[File path (ファイルパス)\]**​ 項目で、パス ​`#["dw_" ++ attributes.queryParams.locale ++ ".dwl"]`​ を設定します。
    
    コネクタは、​`dw_`​ で始まり、HTTP 要求で受信した ​`locale`​ クエリパラメーター (​`attributes.queryParams.locale`​) を含む、ローカルに保存された DataWeave スクリプトファイル名を読み取ります。
12. **\[Advanced (詳細)\]**​ タブで、​**\[Target Variable (対象変数)\]**​ 項目を ​`dwScript`​ に設定します。  
    この変数には、ファイル検索に一致した DataWeave スクリプトが保存されます。
13. **\[Dynamic Evaluate\]**​ コンポーネントを ​**\[File Read\]**​ の右にドラッグします。
14. **\[Expression (式)\]**​ 項目を ​`#[vars."dwScript"]`​ に設定して、変数 ​`dwScript`​ に保存された一致する DataWeave スクリプトを実行します。
15. **\[Target value (対象値)\]**​ 項目を ​`payload`​ に設定します。
16. **\[Logger\]**​ コンポーネントを ​**\[Dynamic Evaluate\]**​ の右にドラッグします。
17. **\[Message (メッセージ)\]**​ 項目を ​`#[payload]`​ に設定します。
18. Mule アプリケーションを保存します。

### [](#mule-アプリケーションの実行とテスト)Mule アプリケーションの実行とテスト

Mule アプリケーションを作成したら、実行してテストします。

1. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\] > \[Run As (別のユーザーとして実行)\] > \[Mule Application (Mule アプリケーション)\]**​ をクリックします。
2. 次のクエリパラメーター ​`locale=en-US`​ または ​`locale=es-AR`​ のいずれかを URL に追加して、POST 要求を ​`http://localhost:8081/test`​ に送信します。次に例を示します。  
    `http://localhost:8081/test?locale=en-US`
    
    さらに、POST 要求で次のペイロードを送信します。
    
    ```JSON
    {
    "name": "Max",
    "last": "The Mule",
    "loc": "Argentina"
    }
    ```
3. Studio コンソールで、ログをスクロールして結果のメッセージを確認します。
    
    ```console
    INFO  2021-01-19 11:18:25,559 [[MuleRuntime].uber.12: [dynamicevaluate].dynamicevaluateFlow.CPU_INTENSIVE @2588f400] [processor: dynamicevaluateFlow/processors/2; event: 319aacc0-5a61-11eb-bbb8-f01898ad2638] org.mule.runtime.core.internal.processor.LoggerMessageProcessor: {
      "First Name": "Max",
      "Last Name": "The Mule",
      "Country": "Argentina"
    }
    ```

### [](#ファイルシステムから-dataweave-スクリプトを評価するための-xml)ファイルシステムから DataWeave スクリプトを評価するための XML

この例のフローをすばやく Mule アプリケーションに読み込むには、次のコードを Studio XML エディターに貼り付けます。

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core" xmlns:file="http://www.mulesoft.org/schema/mule/file"
	xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/file http://www.mulesoft.org/schema/mule/file/current/mule-file.xsd
http://www.mulesoft.org/schema/mule/ee/core http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">
	<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" >
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<file:config name="File_Config" doc:name="File Config" >
		<file:connection workingDir="/Users/ktroller/AnypointStudio/studio-workspace/dynamicevaluate/src/main/resources" />
	</file:config>
	<flow name="dynamicevaluateFlow" >
		<http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/test"/>
		<file:read doc:name="Read" config-ref="File_Config" path='#["dw_" ++ attributes.queryParams.locale ++ ".dwl"]' target="dwScript"/>
		<ee:dynamic-evaluate doc:name="Dynamic Evaluate" expression='#[vars."dwScript"]'/>
		<logger level="INFO" doc:name="Logger" message="#[payload]"/>
	</flow>
</mule>
```

## [](#データベースから-dataweave-スクリプトを評価する例)データベースから DataWeave スクリプトを評価する例

次の例では、​`userId`​ クエリパラメーターを使用してデータベースからスクリプトを選択し、そのスクリプトを ​`userScript`​ 変数に保存します。​`dynamic-evaluate`​ コンポーネントは、​`userScript`​ 変数にアクセスし、指令された (​`attributes.queryParams.userName`​ の値を含む) パラメーター ​`name`​ を使用してスクリプトを呼び出します。

```xml
<flow name="dynamic-evaluate-example-flow">
  <http:listener config-ref="HTTP_Listener_Configuration" path="/"/>
  <!-- This SQL query uses queryParams.userId to dynamically select a DataWeave script stored in a Database,
  and then assign this script to target variable userScript-->
  <db:select config-ref="dbConfig" target="userScript">
    <db:sql>#["SELECT script FROM SCRIPTS WHERE ID = $(attributes.queryParams.userId)"]</db:sql>
  </db:select>
  <!-- The dynamic evaluate component executes the script stored in vars.userScript-->
  <ee:dynamic-evaluate expression="#[vars.userScript]">
    <!-- This line sets a parameter called 'name', so the expression in the Dynamic Evaluate component can use it -->
    <ee:parameters>#[{name: attributes.queryParams.userName}]</ee:parameters>
  </ee:dynamic-evaluate>
</flow>
```

次のスクリプトが例のデータベースのエントリ ​`lsalander`​ と ​`mblomkvist`​ にそれぞれ保存されているとします。

例: lsalander スクリプト

output application/json
---
{
  message: "Order " ++ attributes.queryParams.orderId ++ " has been received from " ++ name,
  items: payload.items
}

例: mblomkvist スクリプト

output application/x-www-form-urlencoded
---
{
  message: "Order " ++ attributes.queryParams.orderId ++ " has been received from " ++ name,
  items: payload.items
}

### [](#アプリケーション動作の例)アプリケーション動作の例

このサンプル Mule アプリケーションが要求で ​`lsalander`​ を ​`queryParams.userId`​ として受け取ると、Mule は対応するスクリプトを実行して JSON 応答を返します。アプリケーションが ​`mblomkvist`​ を ​`queryParams.userId`​ 値として受け取った場合、Mule は別のスクリプトを実行して ​`x-www-form-urlencoded`​ 応答を返します。

この例は、ユーザーに基づいて応答種別をパラメーター化でき、さらに各ユーザーのニーズに合わせて応答全体をパラメーター化できることを示しています。