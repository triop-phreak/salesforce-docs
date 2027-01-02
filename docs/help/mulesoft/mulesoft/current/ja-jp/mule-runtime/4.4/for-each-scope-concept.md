---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 03874a2f01dce44862fc57b37196abc77ede2ac0606d09fe6092fe63dc7df3e1
title: For Each スコープ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/for-each-scope-concept.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/for-each-scope-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 06197b9066f80401c49932a37613053631c982700ac9ef661f985d096f4e7643
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# For Each スコープ

For Each スコープは、ペイロードを要素に分割し、それらを 1 つずつ、スコープ内に配置したコンポーネントで処理します。 これは、ほとんどのプログラミング言語の ​`for-each`​/​`for`​ loop コードブロックに似ており、リストや配列を含め、あらゆるコレクションを処理できます。 コレクションには、サポートされている任意のコンテンツ種別 (​`application/json`​、​`application/java`​、​`application/xml`​ など) を使用できます。

For Each スコープに関する一般的な考慮事項:

- デフォルトでは、For Each はペイロードを分割しようとします。ペイロードが単純な Java コレクションであれば、For Each スコープは設定なしでペイロードを分割できます。For Each スコープ内のペイロードは、分割された各要素です。元のメッセージ内の属性は、メッセージ全体に関連するため無視されます。
- For Each によって、現在のペイロードは変更されません。出力ペイロードは入力と同じです。
- XML や JSON など、Java 以外のコレクションの場合は、DataWeave 式を使用してデータを分割します。それには ​**\[Collection (コレクション)\]**​ 項目を使用します。
    
    次の例では、For Each の ​**\[Collection (コレクション)\]**​ 項目は、​`payload.topics`​ に保存された配列に対して反復処理を行うように設定されています。
    
    ![For Each コンポーネント](/mulesoft/current/ja-jp/mule-runtime/4.4/_images/component-foreach-example.png)

For Each スコープでは、各反復中にコレクションの各項目が ​`payload`​ に保存されます。

配列をバッチに分割することで、処理時間を短縮することもできます。各バッチは、個別の Mule メッセージとして処理されます。たとえば、コレクションに 200 個の要素があり、​**\[Batch Size (バッチサイズ)\]**​ を ​`50`​ に設定すると、For Each スコープは 50 個の要素から成る 4 つのバッチをそれぞれ個別の Mule メッセージとして反復処理します。

## [](#サンプル-xml)サンプル XML

これは、上述の For Each スコープ設定に基づくサンプル XML です。

```xml
...
  <foreach doc:name="For Each" collection="#[payload.topics]" batchSize="1" rootMessageVariableName="rootMessage" counterVariableName="counter">
      <file:write ... >
      <!--Any other module that you want to include in the For Each scope -->
  </foreach>
...
```

## [](#変数の伝播)変数の伝播

For Each スコープの各実行は、ブロックの前回の実行からの変数と値を使用して開始されます。1 つの要素の処理時に作成された新しい変数や既存の変数に加えられた変更は、別の要素の処理中に参照できます。変数へのこれらの変更は、引き続き For Each スコープの外部で使用できます。

```xml
<set-variable variableName="var1" value="var1"/>
<set-variable variableName="var2" value="var2"/>
<foreach collection="#[['apple', 'banana', 'orange']]">
    <choice>
        <when expression="#[payload == 'apple']">
            <set-variable variableName="var2" value="newValue"/>
            <set-variable variableName="var3" value="appleVal"/>
        </when>
        <when expression="#[payload == 'banana']">
            <set-variable variableName="var3" value="#[vars.var3 ++ ' bananaVal']"/>
            <!-- var3 will now have value 'appleVal bananaVal'-->
        </when>
        <otherwise>
            <set-variable variableName="var3" value="otherVal"/>
            <set-variable variableName="var4" value="val4"/>
        </otherwise>
    </choice>
</foreach>
```

集約後、変数は次のようになります。

```json
{var1: "var1", var2: "newValue", var3: "otherVal", var4: "val4"}
```

## [](#エラー処理)エラー処理

コレクション内のいずれかの要素で例外がスローされると、For Each スコープはそのコレクションの処理を停止し、エラーハンドラーを呼び出します。

## [](#サンプルプロジェクト)サンプルプロジェクト

Anypoint Exchange にはいくつかのサンプルプロジェクトがあり、Anypoint Studio でそれらを開いて For Each スコープの使用方法について詳しく学ぶことができます。

- _Authenticating Salesforce using OAuth2 (OAuth2 を使用した Salesforce の認証)_
- _Import contacts into Microsoft Dynamics CRM (Microsoft Dynamics CRM への取引先責任者のインポート)_
- _Importing a CSV file into mongoDB (mongoDB への CSV ファイルのインポート)_
- _Importing an Email Attachment using the IMAP Connector (IMAP Connector を使用したメールの添付ファイルのインポート)_
- _Importing Email Attachments using the POP3 Connector (POP3 Connector を使用したメールの添付ファイルのインポート)_
- _Querying a Database and Attaching Results to an Email (データベースへのクエリ実行とメールへの結果の添付)_

Anypoint Studio でサンプルプロジェクトをダウンロードして開くには、左上隅にある Exchange アイコンをクリックします。次に、開いたウィンドウで、Anypoint Exchange にログインし、プロジェクトの名前を検索します。

## [](#xml-リファレンス)XML リファレンス

For Each スコープの開始と終了には ​`<foreach>`​ タグを使用します。このスコープの影響を受けるコンポーネントは、​`<foreach>`​ タグの子要素として定義されます。

### [](#設定可能な変数)設定可能な変数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 20%;">
<col style="width: 45%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">Default (デフォルト)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>collection</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>payload</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java コレクション、オブジェクト配列、マップ、または DOM ノードを返す式。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>counterVariableName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>counter</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復処理を行うメッセージ数を保存する変数の名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>batchSize</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コレクションを指定されたサイズのサブコレクションに分割します。たとえば、コレクションに 200 個の要素があり、バッチサイズを 50 に設定すると、50 個の要素から成る 4 つのバッチを処理します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>rootMessageVariableName</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>rootMessage</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">親メッセージを保存する変数の名前。親は、分割されていない完全なメッセージです。</p></td>
</tr>
</tbody>
</table>

## [](#for-each-スコープと-parallel-for-each-スコープの違い)For Each スコープと Parallel For Each スコープの違い

For Each と Parallel For Each のどちらも定義済みコレクションを分割し、スコープ内のコンポーネントがコレクションの各要素を処理します。どちらの場合も、同じ初期コンテキストで各ルートが実行されます。これらの 2 つのスコープの違いは、次のとおりです。

- For Each は順次処理で、Parallel For Each は並列処理です。 この違いは​_エラー処理_​に影響します。
    
    処理の違いのため、For Each の実行はエラーの発生時に中断されてエラーハンドラーが呼び出されますが、Parallel For Each は ​`MULE:COMPOSITE_ROUTE`​ エラー種別でエラーハンドラーを呼び出す前にすべてのルートを処理します。
- For Each はペイロードを変更しませんが、Parallel For Each は各反復の出力メッセージのコレクションを出力します。

[「並列 For Each スコープ」](https://docs.mulesoft.com/jp/mule-runtime/4.4/parallel-foreach-scope)​を参照してください。

## [](#関連情報)関連情報

- [Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-event)
- [Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.4/about-mule-message)