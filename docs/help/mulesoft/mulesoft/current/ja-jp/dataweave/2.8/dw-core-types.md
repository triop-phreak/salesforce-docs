---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d5a8e5763d929d76ad59032fdcf08a38bd6bbc77ce0e311b780bdca906167c00
title: Core 型 (dw::Core)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dw-core-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dw-core-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4fc42cbb47f865b319209d230070ec36eb1cd12a6572c1dfc4a946a1336798cd
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# Core 型 (dw::Core)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">定義</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Any (任意)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Any = Any</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最上位型。  <code>Any</code>​ はすべてのシステム型を拡張します。つまり、​<code>Any</code>​ 型の変数には任意のものを割り当てることができます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array (配列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Array = Array</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>配列型。​<code>Type(T)</code>​ によってリストの要素を表す必要があります。
例: <code>Array&lt;Number&gt;</code>​ は数値の配列を表し、​<code>Array&lt;Any&gt;</code>​ は任意の型の配列を表します。</p>
</div>
<div class="paragraph">
<p>例: <code>[1, 2, "a", "b", true, false, { a : "b"}, [1, 2, 3] ]</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Binary = Binary</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>blob。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Boolean = Boolean</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code>​ または ​<code>false</code>​ の ​<code>Boolean</code>​ 型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CData</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type CData = String {cdata: true}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML は、​<code>String</code>​ から拡張され、CDATA XML ブロックを識別するために使用される ​<code>CData</code>​ カスタム型を定義します。</p>
</div>
<div class="paragraph">
<p>CDATA 内でコンテンツをラップするか、CDATA ブロック内に文字列が到達したかどうかを確認するように、これを使用してライターに指示することができます。  <code>CData</code>​ は型 ​<code>String</code>​ から継承されます。</p>
</div>
<div class="paragraph">
<p><strong>ソース</strong>​:</p>
</div>
<div class="paragraph">
<p><code>output application/xml --- { "user" : "Shoki" as CData }</code>​</p>
</div>
<div class="paragraph">
<p><strong>出力</strong>​:</p>
</div>
<div class="paragraph">
<p><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;&lt;user&gt;&lt;![CDATA[Shoki]]&gt;&lt;/user&gt;</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Comparable (比較可能)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Comparable = String | Number | Boolean | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>互いに比較できるすべての型を表す結合型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Date = Date</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>年、月、日で表される日付。例: <code>|2018-09-17|</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type DateTime = DateTime</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>TimeZone</code>​ 内での ​<code>Date</code>​ と ​<code>Time</code>​。例: <code>|2018-09-17T22:13:00Z|</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dictionary (ディクショナリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Dictionary = { _?: T }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>汎用ディクショナリインターフェース。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enum (列挙)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Enum = String {enumeration: true}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この型は  <a href="https://docs.oracle.com/javase/7/docs/api/java/lang/Enum.html">Enum Java クラス</a>​に基づきます。</p>
</div>
<div class="paragraph">
<p>常に ​<code>class</code>​ プロパティと共に使用する必要があります。このプロパティは、次の例に示すように完全な Java クラス名を指定します。</p>
</div>
<div class="paragraph">
<p><strong>ソース:</strong>​</p>
</div>
<div class="paragraph">
<p><code>"Max" as Enum {class: "com.acme.MuleyEnum"}</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Iterator (イテレーター)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Iterator = Array {iterator: true}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この型は、 <a href="https://docs.oracle.com/javase/8/docs/api/java/util/Iterator.html">iterator Java クラス</a>​に基づきます。
イテレーターにはコレクションと、その反復処理と絞り込みを行うメソッドが含まれます。</p>
</div>
<div class="paragraph">
<p>Java クラスと同様に、​<code>Iterator</code>​ は 1 回のみコンシュームされるように設計されています。たとえば、この型を  <a href="https://docs.mulesoft.com/dataweave/latest/logger-component-reference">Logger コンポーネント</a>​に渡すと、Logger によってコンシュームされるため、フロー内のそれ以降の要素が参照することはできなくなります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Key (キー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Key = Key</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Object</code>​ のキー。</p>
</div>
<div class="paragraph">
<p>例: <code>{ myKey : "a value" }</code>​、​<code>{ myKey : { a : 1, b : 2} }</code>​、​<code>{ myKey : [1,2,3,4] }</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalDateTime</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type LocalDateTime = LocalDateTime</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在の ​<code>TimeZone</code>​ 内の ​<code>DateTime</code>​。例: <code>|2018-09-17T22:13:00|</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalTime</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type LocalTime = LocalTime</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在の ​<code>TimeZone</code>​ 内の ​<code>Time</code>​。例: <code>|22:10:18|</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NaN</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type NaN = Null {NaN: true}</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>java.lang.Float</code>​ と ​<code>java.lang.Double</code>​ には、​<code>NaN</code>​ と ​<code>Infinit</code>​ の特殊なケースがあります。
DataWeave では、数値が多倍精度である性質から、これらの概念はありません。
そのため、DataWeave 値にマップされると、スキーママーカーを使用して Null にラップされます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Namespace (名前空間)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Namespace = Namespace</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>URI</code>​ とプレフィックスで表される ​<code>Namespace</code>​ 型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nothing (空)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Nothing = Nothing</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボトム型。この型は、すべての型に割り当てることができます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Null</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Null = Null</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>null</code>​ 値を表す Null 型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Number = Number</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>数値型。Number (数値) 型で表される任意の数値`、10 進数、または整数。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Object = Object</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Key</code>​ と値のペアのコレクションである任意のオブジェクトを表す型。</p>
</div>
<div class="paragraph">
<p>例: <code>{ myKey : "a value" }</code>​、​<code>{ myKey : { a : 1, b : 2} }</code>​、​<code>{ myKey : [1,2,3,4] }</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pair (ペア)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Pair = { l: LEFT, r: RIGHT }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>値のペアを表すために使用する型。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.2.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Period (期間)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Period = Period</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>期間。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">範囲</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Range = Range</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Range</code>​ 型は、一連の数値を表します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Regex (正規表現)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Regex = Regex</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java 正規表現 (regex) 型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Result (結果)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Result = { success: true, result: T } | { success: false, error: E }</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行結果を表す型。</p>
</div>
<div class="paragraph">
<p>次の項目がサポートされています。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>success</code>​: 実行が正常に終了したかどうかを決定します。​<code>true</code>​ の場合、データ型で ​<code>result</code>​ が表示されます。​<code>false</code>​ の場合、データ型で ​<code>error</code>​ が表示されます。</p>
</li>
<li>
<p><code>result</code>​: 成功結果データ。</p>
</li>
<li>
<p><code>error</code>​: エラーデータ。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.7.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SimpleType</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type SimpleType = String | Boolean | Number | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone | Period</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての単純型を表す結合型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type String = String</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>String</code>​ (文字列) 型</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">StringCoerceable</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type StringCoerceable = String | Boolean | Number | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone | Period | Key | Binary | Uri | Type&lt;Any&gt; | Regex | Namespace</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>強制的に文字列型に変換できるすべての型の結合型。</p>
</div>
<div class="paragraph">
<p><em>DataWeave バージョン 2.3.0 で導入されました。</em>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time (時刻)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Time = Time</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の ​<code>TimeZone</code>​ での時刻。例: <code>|22:10:18Z|</code>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TimeZone</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type TimeZone = TimeZone</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タイムゾーン。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Type = Type</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave 型システムの型。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Uri</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>type Uri = Uri</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>URI。</p>
</div></div></td>
</tr>
</tbody>
</table>