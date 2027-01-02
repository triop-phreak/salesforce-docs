---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cec1dd72c67e7859e1cdea5485f49e9af0b9f9604699ccdf75896a7302525c7c
title: Transform Message コンポーネントへの出力の追加 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/transform-add-another-output-transform-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-add-another-output-transform-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7ea645842b83743cc3e41028846b279ec361926903d54dc16a7d5ac404333b7
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# Transform Message コンポーネントへの出力の追加 (Anypoint Studio)

単一の Transform Message コンポーネントにより、出力 Mule イベントの各部分 (ペイロード、変数、属性) を定義することができます。それぞれの異なる出力部分は、​`<ee:transform>`​ XML 要素内の個別の対象 XML 要素に、DataWeave コードの別のブロックとして定義する必要があります。Anypoint Studio 7 でこれを行うには、\[Transform (変換)\] ペインの個別のタブで DataWeave コードを作成します。たとえば、1 つのタブでペイロードを定義し、別のタブで属性を定義すると、これらはどちらも同じ出力 Mule イベントの一部となります。

新しい出力対象を追加する手順は次の通りです。

1. **\[Add new target (新規対象の追加)\]**​ をクリックします。
    
    ![using dataweave in studio 34a3e](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/using-dataweave-in-studio-34a3e.png)
2. この新しい DataWeave 変換の結果を出力 Mule メッセージのどこに配置するかを指定します。新しい変数やプロパティを作成する場合は、名前を指定する必要があります。
    
    ![ソースコードを選択するオプションが含まれる \[Selection dialog (選択ダイアログ)\] の出力](_images/dw-new-variable.png)

複数の出力の実行順序が変わることがあります。各変換が実行順序や他の出力の影響を受けないようにしてください。

## [](#transform-message-コンポーネントを設定-xml-ファイルで定義する方法)Transform Message コンポーネントを設定 XML ファイルで定義する方法

ペイロードは、​`<ee:message>`​ 要素の子要素である ​`<ee:message>`​ 要素で定義します。

```xml
<ee:transform doc:name="Set Transactions XML" doc:id="5c58d889-896d-495a-b2f6-fe1613ae8044" >
  <ee:message >
    <ee:set-payload ><![CDATA[%dw 2.0
                              output application/xml
                              ...]]>
```

属性は、​`<ee:message>`​ 要素の子要素である ​`<ee:message>`​ 要素でまとめて定義します。

```xml
<ee:transform doc:name="Set Transactions XML">
  <ee:message >
    <ee:set-payload ><![CDATA[%dw 2.0
                              output application/xml
                              ...]]>
    </ee:set-payload/>

    <ee:set-attributes>
    <![CDATA[%dw 2.0
             output application/java
             ---
            { }]]>
    </ee:set-attributes>
  </ee:message>
  ...
</ee:transform>
```

各変数は、​`<ee:variables>`​ 親要素の子要素である ​`<ee:variable>`​ 要素で定義します。​`<ee:variables>`​ 要素は ​`<ee:transform>`​ 要素の直接の子であるため、​`<ee:message>`​ 要素には含まれません。この XML 構造は、変数とメッセージが親イベントオブジェクトと一緒に保持されることを表しています。

Transform Message コンポーネント内で定義される変数対象の例を次に示します。

```xml
<ee:transform doc:name="Set accounts var" doc:id="15e226ab-8204-4d84-ab4b-f4fcdd088656">
  <ee:message>
  ...
  </ee:message>
  <ee:variables>
    <ee:set-variable variableName="accounts">
      <![CDATA[%dw 2.0
               output application/json
               ---
               ...]]>
    </ee:variable>
  </ee:variables>
</ee:transform>
```

## [](#関連情報)関連情報

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-component-about)

[変換の出力対象の変更](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-change-target-output-transformation-studio-task)

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-message)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)