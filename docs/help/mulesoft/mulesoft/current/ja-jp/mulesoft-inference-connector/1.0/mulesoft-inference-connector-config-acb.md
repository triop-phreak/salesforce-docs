---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db6b75c8dbf758147d7d2d1292d8e1bd9e17e388be20f7ac2b7e5c706747a012
title: Anypoint Code Builder を使用した Configure MuleSoft Inference Connector 1.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-config-acb.md
canonical_url: https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-config-acb
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6167722f3db86d3cfa4ae4d932922b529fc2285801c912c59f39c5e536ff4b4b
description: MuleSoft Documentation Site
products:
  - MuleSoft Inference Connector
release: "1.0"
latest: true
---
# Anypoint Code Builder を使用した Configure MuleSoft Inference Connector 1.0 の設定

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#create-new-integration-project)新しいインテグレーションプロジェクトを作成する

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#add-components-to-project)プロジェクトにコンポーネントを追加する

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#configure-http-trigger)フローのトリガーを設定する

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-config-acb.adoc - include::connectors::partial$configure-acb-connectors-partial.adoc\[\]

## [](#add-connector-to-project)インテグレーションプロジェクトにコネクタを追加する

1. \[Explorer\] ビューで、目的のプロジェクトの設定 XML ファイル (​`my-project-name.xml`​ など) を開きます。
2. キャンバス UI が自動的に開かない場合は、アクティビティバーの ​![Show Mule graphical mode (Mule グラフィカルモードを表示)](anypoint-code-builder::icon-tree-view.png)​ (​**Show Mule graphical mode (Mule グラフィカルモードを表示)**​) アイコンをクリックしてキャンバス UI を開きます。
3. キャンバス UI から他のコンポーネントを追加した方法と同じ方法でコネクタを追加します。
    
    1. キャンバス UI で ​!["\[Add component (コンポーネントを追加)](anypoint-code-builder::icon-plus.png) アイコン",15,15\]​ (​**\[Add component (コンポーネントを追加)\]**​) アイコンをクリックします。
    2. **\[Add Component (コンポーネントを追加)\]**​ パネルで ​**\[Connectors (コネクタ)\]**​ をクリックします。
4. !["\[Search in Exchange (Exchange 内を検索)](anypoint-code-builder::icon-search-exchange.png) アイコン",15,15\]​ (​**\[Search in Exchange (Exchange 内を検索)\]**​) 切り替えをクリックします。
    
    !["\[Search in Exchange (Exchange 内を検索)](anypoint-code-builder::int-connector-search-exchange.png) 切り替え"\]
5. 検索ボックスに「​`mulesoft inference`​」と入力します。
6. コネクタを選択してプロジェクトに追加します。

コネクタをインテグレーションプロジェクトに追加しても、Anypoint Code Builder ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#add-global-config)グローバル設定を追加する

1. 設定 XML で、​`<flow/>`​ 要素の前にカーソルを置いて​`「ms-inference」`​と入力します。
    
    カーソルが ​`<flow/>`​ 要素の内側にないことを確認します。
2. スニペットを選択します。次に、使用可能な設定に基づくいくつかの例 (OpenAI を使用) を示します。
    
    ```xml
    <ms-inference:text-generation-config name="OpenAITextGen" doc:name="MuleSoft Inference Text generation config" doc:id="1ef66d01-d3ec-442a-bf61-99919d73f97e" >
    <ms-inference:openai-connection apiKey="${openai.apiKey}" openAIModelName="${openai.llmModel}" timeout="60000" />
    </ms-inference:text-generation-config>
    ```
    
    ```xml
    <ms-inference:moderation-config name="OpenAIModeration" doc:name="MuleSoft Inference Moderation config" doc:id="8bd9c1fe-3176-4319-9d91-090e4e6da3cc" >
        <ms-inference:openai-moderation-connection apiKey="${openai.apiKey}" openAIModelName="${openai.moderation}"/>
    </ms-inference:moderation-config>
    ```
    
    ```xml
    <ms-inference:image-generation-config name="OpenAIImageGen" doc:name="MuleSoft Inference Image generation config" doc:id="aba51427-1dd3-4915-a411-8fe6543ee6ac" >
        <ms-inference:openai-image-connection apiKey="${openai.apiKey}" openAIModelName="${openai.imageGenModel}" />
    </ms-inference:image-generation-config>
    ```
    
    ```xml
    <ms-inference:vision-config name="OpenAIVision" doc:name="MuleSoft Inference Vision config" doc:id="797661b2-a4ac-493d-8550-45d05d03da17" >
        <ms-inference:openai-vision-connection apiKey="${openai.apiKey}" openAIModelName="${openai.visionModel}" />
    </ms-inference:vision-config>
    ```
3. 属性を追加して設定を完了します。

## [](#プロバイダー固有の設定)プロバイダー固有の設定

選択した推論プロバイダーによっては、追加の設定が必要になる場合があります。例:

```xml
<ms-inference:text-generation-config
    provider="OPENAI"
    modelName="gpt-4o"
    temperature="0.7"
    maxTokens="1000"
    timeout="60"
    name="OpenAIConfig">
</ms-inference:text-generation-config>
```

## [](#その他のコネクタ項目の設定)その他のコネクタ項目の設定

コネクタのグローバル要素を設定したら、他の必須項目を設定します。必須項目は、使用するコネクタアクションによって異なります。

MuleSoft Inference Connector アクションの設定についての詳細は、​[「MuleSoft Inference Connector - 追加設定情報」](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-additional-config)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft Inference Connector リファレンス](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-reference)
- [MuleSoft Inference - 追加設定情報](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-additional-config)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)