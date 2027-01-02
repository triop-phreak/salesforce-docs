---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b533dd3f95016ee6c3578628bb6bd57e0d99ff93f5480a49281db35238d801e
title: Choice ルーター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/choice-router-concept.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/choice-router-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5f82bcfd404fef970e45fc97ba142ca404271eb5112d6316c44102f488416dc
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# Choice ルーター

Choice ルーターは、メッセージコンテンツを評価する一連の DataWeave 式に従ってフローで動的にメッセージをルーティングします。各式は、異なるルーティングオプションに関連付けられます。これにより、大部分のプログラミング言語の ​`if`​/​`then`​/​`else`​ コードブロックのような条件付き処理がフローに追加されます。

Choice ルーターが実行するルートは 1 つのみです。つまり、最初に ​`true`​ と評価された式がルートの実行をトリガーし、他のルートはチェックされません。どの式も ​`true`​ でない場合は、デフォルトルートが実行されます。

![複数のオプション (1 つはデフォルト) が表示されている Choice ルーターの系統図](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/component-choice-schematic.png)

Figure 1. 3 つのオプション (1 つはデフォルトオプション) がある Choice ルーターの系統図

## [](#設定)設定

Choice ルーターを設定するには、1 つ以上の評価する条件と、いずれかの条件が ​`true`​ と評価された場合に実行されるメッセージプロセッサーを指定します。さらに、定義された条件がいずれも ​`true`​ でない場合に実行されるデフォルトルートを設定します。

### [](#anypoint-studio-設定)Anypoint Studio 設定

Studio で Choice ルートを設定するには、次の手順に従います。

![Studio の Choice コンポーネントの設定が表示されているフロー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-choice-configuration-studio.png)

1. **Choice**​ コンポーネントをフローの任意の位置にドラッグします。
2. Choice ルーター内の ​**\[When (条件)\]**​ をクリックし、プロパティウィンドウで ​**\[Expression (式)\]**​ の値を設定して、評価する条件を指定します。
3. **\[When (条件)\]**​ 内にメッセージプロセッサーをドラッグして、条件を満たした場合に実行されるプロセッサーを指定します。
4. **\[Default (デフォルト)\]**​ 内にメッセージプロセッサーをドラッグして、定義された条件をいずれも満たさなかった場合に実行されるプロセッサーを指定します。

### [](#xml-設定)XML 設定

Choice ルーターの基本的な XML 構造を次に示します。

```xml
<choice doc:name="Choice">
  <when expression=${expressionToEvaluate}> (1)
  	<!-- Message processors --> (2)
  </when>
  <otherwise>
    <!-- Message processors--> (3)
  </otherwise>
</choice>
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>expression</code>​ 属性には、評価する条件が含まれています。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><code>expression</code>​ が ​<code>true</code>​ と評価された場合に実行される任意の数のメッセージプロセッサーを追加します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>条件がいずれも ​<code>true</code>​ と評価されなかった場合に実行される任意の数のメッセージプロセッサーを追加します。</td></tr></tbody></table>

## [](#choice-ルーターへのルートの追加)Choice ルーターへのルートの追加

デフォルトでは、Choice ルーターは設定された DataWeave 式が ​`true`​ に評価されると実行される 1 つのルートオプションと、既存ルートのどの式も ​`true`​ に評価されなかったときに実行されるデフォルトルートを持ちます。複数の条件を評価して、成立した条件に応じて異なる操作を実行する必要がある場合は、ルートを追加してください。

### [](#studio-でコンポーネントをドラッグしてルートを追加する)Studio でコンポーネントをドラッグしてルートを追加する

Anypoint Studio の ​**\[Mule Palette (Mule パレット)\]**​ で任意のコンポーネントをクリックして、Choice ルーターまでドラッグします (黒い垂直線が表示されます)。

![コンテンツベースのルーティング設定が表示されているフロー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-choice-add-route.png)

### [](#xml-を編集してルートを追加する)XML を編集してルートを追加する

XML 設定ファイルを編集して Choice ルーターにルートオプションを追加することもできます。

1. Studio で Choice ルーターを右クリックして ​**\[Go to XML…​ (XML へ移動…​)\]**​ を選択します。
2. `<choice>`​ 要素内に ​`<when>`​ 要素を追加します。
    
    ```xml
    <!--Content based routing example flow -->
    <flow name="content-based-routingFlow">
      <http:listener config-ref="HTTP_Listener_config" path="/" doc:name="Listener"/>
      <set-variable variableName="language" value="#[attributes.queryParams.language]" doc:name="Set Variable" />
      <!-- Choice router block-->
      <choice doc:name="Choice" >
        <when expression="#[vars.language == 'Spanish']" >
          <set-payload value="Hola!" doc:name="Reply in Spanish" />
        </when>
        <when expression="#[vars.language == 'French']" >
          <set-payload value="Bonjour!" doc:name="Reply in French" />
        </when>
        <!-- This is the new route option added in this step -->
        <when>
        </when>
        <otherwise>
          <flow-ref name="reply-in-default-languageSub_Flow" doc:name="reply-in-default-languageSub_Flow" />
        </otherwise>
      </choice>
      <logger level="INFO" doc:name="Log the reply" message='#["The reply $(payload) means hello in $(vars.language)" ]'/>
    </flow>
    ```

新しい ​`<when>`​ 要素を追加すると、新しいルートオプションが \[Message Flow (メッセージフロー)\] ビューに表示されます。 ![新しいコンテンツベースのルーティングパスのフロー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-choice-new-route.png)

## [](#サンプルプロジェクト)サンプルプロジェクト

Anypoint Studio を使用して、Anypoint Exchange からサンプルプロジェクト ​_Content-Based Routing_​ (コンテンツベースのルーティング) をダウンロードできます。このプロジェクトでは、Choice ルーターを使用するフローの稼働サンプルが提供されます。

![ペイロード設定とエラー処理が含まれるコンテンツベースのルーティングのフロー](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-choice-example.png)

Figure 2. 3 つのオプション (1 つはデフォルトオプション) がある Choice ルーターを含むフロー

このサンプルプロジェクトをダウンロードして開く手順は、次のとおりです。

1. Anypoint Studio で Exchange アイコン (​![](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-exchange-icon.png)​) をクリックします。
2. 左側のパネルで ​**\[All assets (すべてのアセット)\]**​ をクリックします。
3. 開いたウィンドウで、Anypoint Exchange にログインし、サンプルプロジェクトの Content-Based Routing (コンテンツベースのルーティング) を検索します。
4. \[Open (開く)\] アイコン (​![](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-open-exchange-icon.png)​) をクリックします。

### [](#サンプルプロジェクトの動作)サンプルプロジェクトの動作

プロジェクトを Mule アプリケーションとして実行すると、アプリケーションは次のアクションを実行します。

1. メッセージをリスンします。
2. メッセージを変数設定コンポーネントに渡します。このコンポーネントは、パラメーター ​`language`​ でメッセージに渡される言語を変数 ​`language`​ に設定します。
3. Choice ルーターを使用して、各メッセージに ​`language`​ 属性が含まれているかどうかを確認します。この属性の存在や値によって、Choice ルーターによるメッセージのルーティング方法が決まります。
    
    - 値が ​`French`​ の場合、ルーターはメッセージを​_「Reply in French (フランス語で返信)」_​という名前の Set Payload コンポーネントにルーティングします。後者のコンポーネントは、メッセージ ​`Bonjour!`​ をリクエスターに返します。
    - 値が ​`Spanish`​ の場合、ルーターはメッセージを​_「Reply in Spanish (スペイン語で返信)」_​という名前の Set Payload コンポーネントにルーティングします。後者のコンポーネントは、メッセージ ​`Hola!`​ をリクエスターに返します。
    - メッセージに ​`language`​ 属性が含まれていない場合、ルーターはメッセージをデフォルトパスにルーティングします。デフォルトパスは、次の作業を行うサブフローです。
4. メッセージ「No language specified. Using English as a default. (言語が指定されていません。デフォルトとして英語が使用されます。)」をコンソールに記録する。
5. `language`​ の値を ​`English`​ に設定する。
6. メッセージ ​`Hello!`​ を返す。

このサンプルプロジェクトは、フローで Choice ルーターを使用してメッセージをルーティングするときに 4 つの側面を考慮する必要があることを示しています。

- メッセージのルーティング方法を決定するために Choice ルーターが評価するコンテンツ
- ルーターの数
- デフォルトルーティングオプション
- ルーティングオプションごとにフローで実行する処理

## [](#サンプル-xml)サンプル XML

サンプル Choice ルーターの XML コードを次に示します。

```xml
<mule xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns="http://www.mulesoft.org/schema/mule/core"
	xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
	xmlns:spring="http://www.springframework.org/schema/beans"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans-current.xsd
http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd">
	<http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" >
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<flow name="content-based-routingFlow" >
		<http:listener config-ref="HTTP_Listener_config" path="/" doc:name="Listener" />
		<set-variable variableName="language" value="#[attributes.queryParams.language]" doc:name="Set Variable" />
    <!-- START OF CHOICE BLOCK-->
		<choice doc:name="Choice" >
			<when expression="#[vars.language == 'Spanish']" >
				<set-payload value="Hola!" doc:name="Reply in Spanish" />
			</when>
			<when expression="#[vars.language == 'French']" >
				<set-payload value="Bonjour!" doc:name="Reply in French" />
			</when>
			<otherwise>
				<flow-ref name="reply-in-default-languageSub_Flow" doc:name="reply-in-default-languageSub_Flow" />
			</otherwise>
		</choice>
    <!-- END OF CHOICE BLOCK-->
		<logger level="INFO" doc:name="Log the reply" message='#["The reply $(payload) means hello in $(vars.language)" ]'/>
	</flow>
  <sub-flow name="reply-in-default-languageSub_Flow" >
		<logger level="INFO" doc:name="Logger" message="No language specified. Using English as a default. "/>
		<set-variable variableName="language" value="English" doc:name="Set Language to English" />
		<set-payload value="Hello!" doc:name="Reply in English" />
	</sub-flow>
</mule>
```

## [](#choice-ルーター-xml-リファレンス)Choice ルーター XML リファレンス

Choice フロー制御コンポーネントには次の要素が含まれます。

- 1 つのルート要素 ​`<choice>`
- 各ルーティングオプションの ​`<when>`​ 子要素 (それぞれに照合する式がある)
- `<when>`​ 要素のどの式も ​`true`​ に評価されないすべてのケースを処理する Choice の ​`<otherwise>`​ 子要素 (省略可能)
- 各 Choice に基づいて条件付きで実行されるコンポーネント (​`when`​ および ​`otherwise`​ 要素の子要素として定義される)

### [](#choice-のプロパティ)<choice> のプロパティ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスイベント</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスイベント機能をアクティブ化する場合に使用します。<br></p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;choice doc:name="Choice" tracking:enable-default-events="true" &gt;</code></pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>

### [](#when-のプロパティ)<when> のプロパティ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">式 (​<code>expression</code>​)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>入力を評価する DataWeave 言語の式。<br>
式が ​<code>true</code>​ に評価されると、このルーティングオプションが使用されます。<br></p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlightjs highlight"><code class="language-xml hljs" data-lang="xml">&lt;when expression="#[vars.language == 'Spanish']" &gt;</code></pre>
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [フローおよびサブフロー](https://docs.mulesoft.com/jp/mule-runtime/4.9/about-flows)
- [データの抽出](https://docs.mulesoft.com/dataweave/latest/dataweave-cookbook-extract-data)
- [DataWeave スクリプト](https://docs.mulesoft.com/dataweave/latest/dataweave-language-introduction)
- [ビジネスイベント](https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events)