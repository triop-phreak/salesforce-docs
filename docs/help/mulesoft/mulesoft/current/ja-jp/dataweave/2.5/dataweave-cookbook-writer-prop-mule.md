---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d75becb273721ded8cbd051ee956b855e825f96a4160923384fcac74366d31ae
title: 動的ライタープロパティの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.5/dataweave-cookbook-writer-prop-mule.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook-writer-prop-mule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d20fe06adf9f89b23cfb1b1c6178e3f98fe8e993494dda102267e3b72602660
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.5"
latest: false
---
# 動的ライタープロパティの使用

以下の例の Mule フローでは、カンマ区切りの CSV データをパイプ区切り (​`|`​) の CSV データに変換します。スクリプトでリテラル値を設定する代わりに、この例では、フロー内のデータ処理コンポーネントを通過する Mule イベントの一部である ​[Mule 変数](https://docs.mulesoft.com/mule-runtime/latest/about-mule-variables)​からパイプ値を選択しています。例ではスクリプトの本文で DataWeave writer 関数を使用してカンマ区切りの入力をパイプ区切りの出力に変更します。

例の Scheduler コンポーネント (​`<scheduler/>`​) では、フローをトリガーするたびに Mule イベントを生成します。

Set Variable コンポーネント (​`<set-variable/>`​) では、値 ​`'|'`​ を含む ​`delimiter`​ という名前の Mule 変数を作成します。Studio では、値は単純な文字列 (​`value="'|'"`​) ではなく ​**fx**​ 式 (​`value="#['|']"`​) として作成されます。

Transform Message コンポーネント (​`<ee:transform-message/>`​) には、カンマ区切りの CSV 入力を読み取り、Mule 変数を使用してパイプ区切りの CSV 出力を書き込む DataWeave スクリプトが含まれます。

`payload`​ に設定された Logger コンポーネント (​`<logger/>`​) では、パイプ区切りの出力を INFO としてその ​`LoggerMessageProcessor`​ メッセージに書き込みます: `macaroni | rigatoni | ravioli | spaghetti`​。

Mule フロー:

```xml
<flow name="ex-use-mule-var-as-prop-config-val" >
  <scheduler doc:name="Scheduler" >
    <scheduling-strategy >
      <fixed-frequency frequency="45" timeUnit="SECONDS"/>
    </scheduling-strategy>
  </scheduler>
  <set-variable value="#['|']" doc:name="Set Variable" variableName="delimiter" />
  <ee:transform doc:name="Transform Message" >
    <ee:message>
      <ee:set-payload><![CDATA[%dw 2.0
var myVar = read("macaroni , rigatoni , ravioli , spaghetti", "application/csv" , {"header":false, separator:','})
output application/csv with binary
---
write(myVar, "application/csv", {"header":false, "separator":vars.delimiter})]]></ee:set-payload>
    </ee:message>
  </ee:transform>
  <logger level="INFO" doc:name="Logger" message="#[payload]"/>
</flow>
```

例のカンマ区切り入力を提供するため、Transform Message コンポーネントのスクリプトでは、​[read](https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-read)​ 関数を DataWeave 変数 (​`myVar`​) への値として使用します:

`var myVar = read("macaroni , rigatoni , ravioli , spaghetti", "application/csv" , {"header":false, separator:','})`

パイプ区切りの出力を書き込むため、スクリプト本文の DataWeave ​[write](https://docs.mulesoft.com/jp/dataweave/2.5/dw-core-functions-write)​ 関数では、カンマ区切りの入力をパイプ区切りの出力に変更します。Mule 変数 (​`delimiter`​) からパイプ値を選択するため、この関数ではライタープロパティ設定 ​`"separator":vars.delimiter`​ を引数として渡します:

`write(myVar, "application/csv", {"header":false, "separator":vars.delimiter})`

スクリプトでは DataWeave ​`output`​ ディレクティブ ​`output application/csv with binary`​ をスクリプトのヘッダーで使用しています。​`write`​ 関数で CSV 出力が返されたため、​`with binary`​ 設定 (​[Mule 4.3.0 で導入済み](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-formats#set_mime_types)​) を追加してバイナリライターを呼び出す必要があります。この設定がないと、DataWeave は CSV を再度書き込もうとするため、​`CSV Structure should be an Array<Object> or Object but got String, while writing CSV.`​ の問題が発生します。

Studio UI で Tranform Message コンポーネントの ​**\[Preview (プレビュー)\]**​ 画面からパイプ区切りのコンテンツを表示する場合は、そのサンプルデータを作成する必要があります。

1. Studio アプリケーションの ​**\[Message Flow (メッセージフロー)\]**​ 領域から \[Transform Message\] コンポーネントをダブルクリックします。
2. **\[Context (コンテキスト)\]**​ タブの ​**\[delimiter: _String_​\]**​ を右クリックします。これは、コンポーネントの設定 UI の左下にあります。
3. **\[Edit Sample Data (サンプルデータの編集)\]**​ を選択して、​**\[vars-delimiter\]**​ タブを開きます。
4. **vars-delimiter**​ のすべてのコンテンツを ​`delimiter`​ 値の次のサンプルデータで置き換えます: `"|"`​。区切り文字は引用符で囲む必要があります。

サンプルデータについての追加の指標は、​[「変換出力のプレビュー」](https://docs.mulesoft.com/mule-runtime/latest/transform-preview-transformation-output-studio-task)​を参照してください。

## [](#関連情報)関連情報

- [DataWeave 形式](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-formats)
- [コアコンポーネント](https://docs.mulesoft.com/mule-runtime/latest/about-components)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.5/dataweave-cookbook)