---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41d835754f74321b7525b708b4abb331a8a55479d39dcd09e152acd534362a7e
title: コンテンツパラメーター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/content-parameters.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/content-parameters
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3f34cec77ea7e3b04be602246f8a5c2a1f0d74cf95b24983f73cf3b57f40cbb
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# コンテンツパラメーター

次の操作 (疑似コード) を考えてみます。

```xml
<file:write path="hello.txt" overwrite="true" content="#[payload]" />
```

操作を構成するパラメーターは、多くの場合異なる役割を果たします。

## [](#動作パラメーター)動作パラメーター

これらのパラメーターは、操作の動作方法を決定する設定を管理します。上記の例では、​`overwrite`​ パラメーターは、ファイルがすでに存在する場合に実行するアクションを設定します。​`path`​ パラメーターは、コンテンツの書き込み先を示します。両方のパラメーターは操作を構成しますが、これは Write 操作であるため、 書き込まれるデータの主な概念を表すものではありません。

一部の操作は、次のように動作パラメーターによって排他的に形成されます。

```xml
<file:copy from="somePath" to="anotherPath" />
```

この操作はコンテンツを取得しないため、両方のパラメーターが動作パラメーターです。コンテンツはコピーされるファイル内にあります。

## [](#content-param)コンテンツパラメーター

上記の動作パラメーターの説明を考慮すると、コンテンツパラメーターの定義は明確です。上記の ​`file:write`​ の例では、コンテンツは ​`@Content`​ パラメーターです。

コンテンツパラメーターには、次の特性があります。

- 式を受け入れる必要がある。​SUPPORTS\_EXPRESSIONS​ と ​EXPRESSION\_REQUIRED​ の両方がサポートされていますが、​`@Expression(NOT_SUPPORTED)`​ が使用されている場合はコンパイルに失敗します。
- 各コンテンツパラメーターは、コンテンツを生成するために独自の DataWeave スクリプトを埋め込むことができる。
- コンテンツパラメーターは、埋め込まれた DataWeave スクリプトを有効にするため、常にテキスト要素として DSL に変換される。

今回はコンテンツパラメーターを使用して、もう一度 ​`file:write`​ 操作を考えてみます。この操作をフローで使用し、メッセージペイロードは XML として保存する JSON であるとします。

```xml
<file:write path="myFile.xml">
	<file:content>
		<![CDATA[#[
        %dw 2.0
        output application/xml
        ---
        rootElement: payload
        ]
        ]]>
	</file:content>
</file:write>
```

モジュールのコードでは、​`content`​ パラメーターは ​`@Content`​ アノテーションでマークされます。

```java
public void write(String path, @Content InputStream content) {
    // write code
}
```

## [](#primary_content_parameter)プライマリコンテンツパラメーター

場合によっては、次のように操作に多数のコンテンツパラメーターがあります。

```xml
<http:request path="/my/api">
	<http:request-builder>
		<http:body>
			#[body..]
		</http:body>
		<http:uri-params>
			#[uri-params …]
		</http:uri-params>
		<http:headers>
			#[you get the picture..]
		</http:headers>
	</http:request-builder>
</http:request>
```

ご覧のとおり、必要なだけのコンテンツパラメーターを設定できます。つまり、​`@Content`​ アノテーションを複数のメソッド引数で使用できます。 ただし、その場合でも ​`body`​ パラメーターは他のパラメーターよりも重要です。ヘッダーも HTTP 要求で送信されるコンテンツの一部ですが、それらのヘッダーは送信される本文を補完するものです。そのため、操作に複数のコンテンツパラメーターがある場合、​`@Content(primary = true)`​ を使用してその 1 つをプライマリコンテンツとしてマークする必要があります。

プライマリコンテンツパラメーターは、通常のコンテンツパラメーターと同じ特性のすべてに加えて、次の特性があります。

- 自動的に省略可能になる。
- デフォルトで自動的に ​`#[payload]`​ に設定される。

これら 2 つの機能は、ランタイムによって自動的にパラメーターに追加されます。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">コンテンツパラメーターが 1 つのみだった ​<code>file:write</code>​ の例に戻りましょう。これはプライマリですか? ​<em>YES</em>​。操作のコンテンツパラメーターが 1 つのみの場合、SDK は自動的にそれをプライマリと見なします。つまり、​<code>file:write</code>​ 操作のコンテンツパラメーターは自動的に省略可能になり、デフォルトで ​<code>#[payload]</code>​ に設定されます。これは、モジュール間の一貫性を強化するために役立ちます。</td></tr></tbody></table>

## [](#プライマリコンテンツのデフォルトの変更)プライマリコンテンツのデフォルトの変更

プライマリコンテンツをデフォルトでペイロード以外の何かに設定する必要がある極端な状況があります。これは、操作のコンテンツパラメーターが 1 つのみで、そのパラメーターが常に必要とは限らない場合に発生しがちです。たとえば、Database Connector を考えてみます。選択クエリの入力パラメーターはプライマリコンテンツですが、すべてのクエリに入力パラメーターが必要なわけではありません。そのため、実際のデフォルトは空のマップにする必要があります。

これを行うには、​`@Content`​ アノテーションと ​`@Optional`​ アノテーションを組み合わせます。たとえば、次の例はデフォルトを空のマップに設定しています。

```java
public List<Map> select(@Text String sql,
                        @Optional(defaultValue="#[{}]") @Content Map<String, Object> inputParameters) {
	// select
}
```

コンテンツパラメーターを省略可能として、デフォルトなしで設定することもできます。

```java
public List<Map> select(@Text String sql,
                        @Optional @Content Map<String, Object> inputParameters) {
	// select
}
```

最後に、次のように ​`@Content`​ アノテーションを ​`@NullSafe`​ と組み合わせることができます。

```java
public List<Map> select(@Text String sql,
                        @Optional @NullSafe @Content Map<String, Object> inputParameters) {
	// select
}
```

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">最初と 3 番目の例は同等です。ただし、モジュールのユーザーの操作性が向上するため、​<code>@NullSafe</code>​ オプションをお勧めします。​<code>#[{}]</code>​ を明示的なデフォルトとして設定すると、経験の浅い Mule ユーザーは混乱する可能性があります。</td></tr></tbody></table>

## [](#パラメーターグループへのコンテンツパラメーターの埋め込み)パラメーターグループへのコンテンツパラメーターの埋め込み

上記の ​[`http:request`](#primary_content_parameter)​ 操作のコンテンツパラメーターは、​`request-builder`​ という要素に含まれています。使いやすさの理由から、コネクタの作成者はすべての要求関連の属性をそれを囲むオブジェクトでグループ化することを選択しました。これは、SDK によって 次の方法でサポートされています。

```java
public void request(String path, @ParameterGroup(showInDsl=true) HttpRequestBuilder requestBuilder) {
    // request
}
```

ご覧のとおり、ここにはコンテンツパラメーターはありません。ただし、​`HttpRequestBuilder`​ クラス内を見ると、​`@Content`​ アノテーションがあります。

```java
public class HttpRequestBuilder {

    @Parameter
    @Content(primary = true)
    private InputStream body;

    @Parameter
    @Content
    @NullSafe
    private Map<String, String> uriParams;

    @Parameter
    @Content
    @NullSafe
    private Map<String, String> uriParams;
}
```

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">サンプル要求操作の ​<code>HttpRequestBuilder</code>​ 引数から ​<code>@ParameterGroup</code>​ アノテーションを削除すると、コンパイルエラーになります。​<code>@Content</code>​ は複合型には使用できません。</td></tr></tbody></table>