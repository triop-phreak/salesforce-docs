---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fce39ca0bd56a8457bf7395ac862909a3331ceaa48d693569398d5546ad76ba2
title: Core 型 (dw::Core)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-core-types.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-core-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc150ba44d3cf55d730edf45ad65fe8a940b2429682c375f67e0137c3f998db6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# Core 型 (dw::Core)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Any (いずれか)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Any = Any</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最上位型。​<code>Any</code>​ はすべてのシステム型を拡張します。つまり、​<code>Any</code>​ 型の変数には任意のものを割り当てることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array (配列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Array = Array</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">配列型。​<code>Type(T)</code>​ によってリストの要素を表す必要があります。
例: <code>Array&lt;Number&gt;</code>​ は数値の配列を表し、​<code>Array&lt;Any&gt;</code>​ は任意の型の配列を表します。</p>
<p class="tableblock">例: <code>[1, 2, "a", "b", true, false, { a : "b"}, [1, 2, 3] ]</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Binary = Binary</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">blob。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Boolean = Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>true</code>​ または ​<code>false</code>​ の ​<code>Boolean</code>​ 型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CData</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type CData = String {cdata: true}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML は、​<code>String</code>​ から拡張され、CDATA XML ブロックを識別するために使用される ​<code>CData</code>​ カスタム型を定義します。</p>
<p class="tableblock">CDATA 内でコンテンツをラップするか、CDATA ブロック内に文字列が到達したかどうかを確認するように、これを使用してライターに指示することができます。​<code>CData</code>​ は型 ​<code>String</code>​ から継承されます。</p>
<p class="tableblock"><strong>取得元</strong>​:</p>
<p class="tableblock"><code>output application/xml --- { "user" : "Shoki" as CData }</code>​</p>
<p class="tableblock"><strong>出力</strong>​:</p>
<p class="tableblock"><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;&lt;user&gt;&lt;![CDATA[Shoki]]&gt;&lt;/user&gt;</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Comparable (比較可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Comparable = String | Number | Boolean | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">互いに比較できるすべての型を表す結合型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Date (日付)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Date = Date</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">年、月、日で表される日付。例: <code>|2018-09-17|</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type DateTime = DateTime</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>TimeZone</code>​ 内での ​<code>Date</code>​ と ​<code>Time</code>​。例: <code>|2018-09-17T22:13:00Z|</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dictionary (ディクショナリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Dictionary = { _?: T }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">汎用ディクショナリインターフェース。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enum (列挙)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Enum = String {enumeration: true}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この型は  <a href="https://docs.oracle.com/javase/7/docs/api/java/lang/Enum.html">Enum Java クラス</a>​に基づきます。</p>
<p class="tableblock">常に ​<code>class</code>​ プロパティと共に使用する必要があります。このプロパティは、次の例に示すように完全な Java クラス名を指定します。</p>
<p class="tableblock"><strong>取得元:</strong>​</p>
<p class="tableblock"><code>"Max" as Enum {class: "com.acme.MuleyEnum"}</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Iterator (イテレーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Iterator = Array {iterator: true}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この型は、 <a href="https://docs.oracle.com/javase/8/docs/api/java/util/Iterator.html">iterator Java クラス</a>​に基づきます。
イテレーターにはコレクションと、その反復処理と絞り込みを行うメソッドが含まれます。</p>
<p class="tableblock">Java クラスと同様に、​<code>Iterator</code>​ は 1 回のみコンシュームされるように設計されています。たとえば、この型を <a href="https://docs.mulesoft.com/mule-runtime/4.3/logger-component-reference">ロガーコンポーネント</a>​に渡すと、ロガーによってコンシュームされるため、フロー内のそれ以降の要素が参照することはできなくなります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">キー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Key = Key</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Object</code>​ のキー。</p>
<p class="tableblock">例: <code>{ myKey : "a value" }</code>​、​<code>{ myKey : { a : 1, b : 2} }</code>​、​<code>{ myKey : [1,2,3,4] }</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalDateTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type LocalDateTime = LocalDateTime</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在の ​<code>TimeZone</code>​ 内の ​<code>DateTime</code>​。例: <code>|2018-09-17T22:13:00|</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LocalTime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type LocalTime = LocalTime</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在の ​<code>TimeZone</code>​ 内の ​<code>Time</code>​。例: <code>|22:10:18|</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NaN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type NaN = Null {NaN: true}</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>java.lang.Float</code>​ と ​<code>java.lang.Double</code>​ には、​<code>NaN</code>​ と ​<code>Infinit</code>​ の特殊なケースがあります。
DataWeave では、数値が多倍精度である性質から、これらの概念はありません。
そのため、DataWeave 値にマップされると、スキーママーカーを使用して Null にラップされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前空間</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Namespace = Namespace</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>URI</code>​ とプレフィックスで表される ​<code>Namespace</code>​ 型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nothing (空)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Nothing = Nothing</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボトム型。この型は、すべての型に割り当てることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Null</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Null = Null</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Null 型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Number = Number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">数値型。数値型で表される任意の数値、10 進数、または整数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Object = Object</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Key</code>​ と値のペアのコレクションである任意のオブジェクトを表す型。</p>
<p class="tableblock">例: <code>{ myKey : "a value" }</code>​、​<code>{ myKey : { a : 1, b : 2} }</code>​、​<code>{ myKey : [1,2,3,4] }</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pair (ペア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Pair = { l: LEFT, r: RIGHT }</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">値のペアを表すために使用する型。</p>
<p class="tableblock"><em>DataWeave 2.2.0 で導入されました。Mule 4.2 以降でサポートされます。</em>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Period (期間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Period = Period</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">期間。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">範囲</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Range = Range</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Range</code>​ 型は、一連の数値を表します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Regex (正規表現)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Regex = Regex</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 正規表現 (regex) 型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SimpleType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type SimpleType = String | Boolean | Number | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone | Period</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての単純型を表す結合型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type String = String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>String</code>​ (文字列) 型</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">StringCoerceable</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type StringCoerceable = String | Boolean | Number | DateTime | LocalDateTime | Date | LocalTime | Time | TimeZone | Period | Key | Binary | Uri | Type&lt;Any&gt; | Regex | Namespace</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">強制的に文字列型に変換できるすべての型の結合型。</p>
<p class="tableblock"><em>DataWeave 2.3.0 で導入されました。Mule 4.3 以降でサポートされます。</em>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time (時刻)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Time = Time</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定の ​<code>TimeZone</code>​ での時刻。例: <code>|22:10:18Z|</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TimeZone</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type TimeZone = TimeZone</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タイムゾーン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Type = Type</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave 型システムの型。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Uri</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>type Uri = Uri</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI。</p></td>
</tr>
</tbody>
</table>