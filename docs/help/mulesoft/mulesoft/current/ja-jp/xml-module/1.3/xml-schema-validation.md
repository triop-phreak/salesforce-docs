---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fc1afea5b82523aa0c8c92cc786a3fa443b3419ec4bc1d28eebeb185038c219d
title: XML Module を使用した XSD スキーマに対するドキュメントの検証
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/xml-module/1.3/xml-schema-validation.md
canonical_url: https://docs.mulesoft.com/jp/xml-module/1.3/xml-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f293ab533f12cdaf335d7712211884b44bddf2d3a2af56c6fb34037ab309990
description: MuleSoft Documentation Site
products:
  - XML Module
release: "1.3"
latest: false
---
# XML Module を使用した XSD スキーマに対するドキュメントの検証

XML Module の ​**Validate schema**​ 操作は、入力コンテンツが指定した XSD スキーマに準拠していることを検証します。操作では、カンマ (​`,`​) を区切り文字として使用して多数のスキーマを参照できます。 デフォルトではこの操作はメッセージペイロードレベルで入力ドキュメントを検索しますが、独自の入力を指定することもできます。 Validation Module の ​**All**​ スコープ内で ​**Validate schema**​ 操作を使用できます。

## [](#studio-で-validation-schema-操作を設定する)Studio で Validation Schema 操作を設定する

次の例では、スクリプトが含まれる XML スキーマを検証します。

1. Studio で、​**Validate schema**​ 操作をフローにドラッグします。 **\[Schemas (スキーマ)\]**​ 項目で、カンマを使用してファイル名を区切ってスキーマファイルを追加します (例: `schema1.xsd, schema2.xsd`​)。
2. **\[Flow Reference\]**​ コンポーネントを ​**\[Validate schema\]**​ 操作の右にドラッグします。
3. **\[Flow name (ファイル名)\]**​ を ​`processValidDocument`​ に設定します。

![「Schemas (スキーマ)」 項目で、スキーマ名ファイルを追加します。](/mulesoft/current/ja-jp/xml-module/1.3/_images/xml-validate-schema-1.png)

**設定 XML**​ エディターでは、​`<xml-module:validate-schema>`​ 設定は次のように記述されます。

```xml
<flow name="process">
    <xml-module:validate-schema schemas="schema1.xsd, schema2.xsd" />
    <flow-ref name="processValidDocument" />
</flow>
```

次の例では、独自の入力を行って ​**Validate schema**​ 操作を設定します。

1. Studio で、​**File Read**​ 操作をフローにドラッグします。
2. 設定画面で、​**\[File Path (ファイルパス)\]**​ を ​`document.xml`​ に設定します。
3. **\[Advanced (詳細)\]**​ タブで、​**\[Target Variable (対象変数)\]**​ を ​`xmlDoc`​ に設定します。
4. XML Module の ​**\[Validate schema\]**​ 操作を ​**\[Read\]**​ 操作の右にドラッグします。
5. **\[Schemas (スキーマ)\]**​ 項目で、スキーマを追加し、カンマを使用してそれらの名前を区切ります (例: `schema1.xsd, schema2.xsd`​)。
6. **\[Content (コンテンツ)\]**​ 項目を検証する XML コンテンツに設定します (例: `#[vars.xmlDoc]`​)。
7. **\[Flow Reference\]**​ コンポーネントを ​**\[Validate schema\]**​ 操作の右にドラッグします。
8. **\[Flow name (ファイル名)\]**​ を ​`processValidDocument`​ に設定します。

![「Content (コンテンツ)」 項目で、検証する XML コンテンツファイルを追加します。](/mulesoft/current/ja-jp/xml-module/1.3/_images/xml-validate-schema-2.png)

**設定 XML**​ エディターでは、​`<xml-module:validate-schema>`​ および ​`<xml-module:content>`​ 設定は次のように記述されます。

```xml
<flow name="process">
    <file:read path="document.xml" target="xmlDoc" />
    <xml-module:validate-schema schemas="schema1.xsd, schema2.xsd">
        <xml-module:content>#[vars.xmlDoc]</xml-module:content>
    </xml:module:validate-schema>
    <flow-ref name="processValidDocument" />
</flow>
```

## [](#検証エラーを管理する)検証エラーを管理する

検証に成功した場合はフローの次の操作に進みます。ただし、検証に失敗すると、​`XML-MODULE:SCHEMA_NOT_HONOURED`​ エラーが発生します。  
検証に失敗する理由は複数あるため、エラーの説明にはメッセージのリストが含まれます。各メッセージには、次のような構造の ​`SchemaViolation`​ オブジェクトが含まれます。

```yaml
{
  lineNumber: Number,
  columnNumber: Number,
  description: String
}
```

次の例では、​**Validate schema**​ 操作と Error Handler コンポーネントの ​`XML-MODULE:SCHEMA_NOT_HONOURED`​ エラーを設定します。

1. Studio で ​**Try**​ スコープコンポーネントをフローにドラッグします。
2. XML Module の ​**\[Validate schema\]**​ 操作を ​**\[Try\]**​ スコープコンポーネントにドラッグします。
3. **\[Schemas (スキーマ)\]**​ 項目で、スキーマを追加します (例: `schema.xsd`​)。
4. フローで、​**\[Error handling (エラー処理)\]**​ 矢印をクリックして、\[error-handling (エラー処理)\] セクションを展開します。
5. **\[On Error Propagate\]**​ コンポーネントを ​**\[Error handling (エラー処理)\]**​ セクションにドラッグします。
6. **\[Type (種別)\]**​ 項目をこの On-Error 戦略によって処理される Mule エラーに設定します (例: `XML-MODULE:SCHEMA_NOT_HONOURED`​)。
7. **\[Enable Notifications (通知を有効化)\]**​ および ​**\[Log Exception (例外を記録)\]**​ 項目をオフにします。
8. **\[For Each\]**​ スコープコンポーネントを ​**\[On Error Propagate\]**​ コンポーネントにドラッグして各 ​`errorMessage.payload`​ を反復処理します。
9. **\[Collection (コレクション)\]**​ 項目を、ペイロードを各部分に分割する式に設定します (例: `#[error.errorMessage.payload]`​)。
10. **\[Logger\]**​ コンポーネントを ​**\[For Each\]**​ スコープコンポーネントにドラッグして、XML Module エラーを記録します。
11. **\[Message (メッセージ)\]**​ 項目を、メッセージを記述する ​`SchemaViolation`​ オブジェクトが含まれる式に設定します (例: `#['At line: $(payload.lineNumber), column: $(payload.columnNumber) → $(payload.description)']`​)。
12. 変更を保存します。
13. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\] > \[Run As (別のユーザーとして実行)\] > \[Mule Application (Mule アプリケーション)\]**​ をクリックします。
14. コンソールビューに移動して、ロガーメッセージを読み取ります。
    
    ```none
    ERROR 2018-02-16 14:35:45,722 [[MuleRuntime].cpuIntensive.01: [SchemaValidationTestCase#extractErrorsUsingExpressions].extractErrorsFromException.CPU_INTENSIVE @411e886b] org.mule.runtime.core.internal.processor.LoggerMessageProcessor: At line: -1, column: -1 -> cvc-complex-type.2.4.a: Invalid content was found starting with element 'fail'. One of '{used}' is expected.
    ```
    
    ![XML Module で検証エラーを管理するフロー](/mulesoft/current/ja-jp/xml-module/1.3/_images/xml-validate-schema-3.png)

**設定 XML**​ エディターでは、​`<on-error-propagate type="XML-MODULE:SCHEMA_NOT_HONOURED">`​ 設定は次のように記述されます。

```xml
 <flow name="extractErrorsFromException">
    <try>
        <xml-module:validate-schema schemas="schema.xsd" />
        <error-handler>
            <on-error-propagate type="XML-MODULE:SCHEMA_NOT_HONOURED">
                <foreach collection="#[error.errorMessage.payload]">
                    <logger level="ERROR" message="#['At line: $(payload.lineNumber), column: $(payload.columnNumber) -> $(payload.description)']" />
                </foreach>
            </on-error-propagate>
        </error-handler>
    </try>
</flow>
```

## [](#関連情報)関連情報

- [XML Module の例](https://docs.mulesoft.com/jp/xml-module/1.3/xml-module-examples)
- [XML Module の概要](https://docs.mulesoft.com/jp/xml-module/1.3/)