---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 44098e159b31b59f8b6014d525a8b5eb1b6ae0217fc6bfc022f4695c74bfb9be
title: Einstein AI Connector 1.2 の RAG 操作の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/einstein-ai-connector/1.2/configuring-rag-operations.md
canonical_url: https://docs.mulesoft.com/jp/einstein-ai-connector/1.2/configuring-rag-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c6a7dd44845e58ad2351cd42cc57a6d266632f25afa6875b4926a23acb35b1b7
description: MuleSoft Documentation Site
products:
  - Einstein AI Connector
release: "1.2"
latest: true
---
# Einstein AI Connector 1.2 の RAG 操作の設定

Retrieval-Augmented Generation (RAG) とは、関連コンテンツを取得し、そのコンテンツを使用して追加のコンテキストで AI プロンプトを増強することで、AI が生成した出力を拡張する技術です。この追加情報で LLM をグラウンディングすることで、より正確で信頼性の高い応答を提供できます。

## [](#rag-adhoc-load-document-操作の設定)RAG Adhoc Load Document 操作の設定

**RAG adhoc load document**​ 操作では、メモリ内エンベディングストアからプレーンテキストプロンプトに基づいて情報を取得します。

**RAG adhoc load document**​ 操作を設定する手順は、次のとおりです。

Unresolved include directive in modules/ROOT/pages/configuring-rag-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Prompt (プロンプト)**

\+ LLM と応答先のエンベディングストアに送信するプロンプト。 \* **File Path (ファイルパス)**​

\+ エンベディングストアに取り込むドキュメントの完全なファイルパスを含めます。ファイルパスにアクセスできることを確認します。

\+ この項目では DataWeave 式を使用することもできます。次に例を示します。

\+ `mule.home "/apps/" app.name ++ "/customer-service.pdf"` . **\[Additional properties (追加プロパティ)\]**​ で、次の値を選択します。 \* **Embedding name (エンベディング名)**​

\+ \* **ファイルの種類**

\+ エンベディングストアに取り込むドキュメントの種別:

\+ ****Text (テキスト)**​** **PDF** ****CSV**** URL

\+ 取り込む Web コンテンツを参照する単一 URL。 \* **Option type (オプション種別)**

\+ ベクトルデータベースに取り込む前にドキュメントを分割する方法 \* **Model Name (モデル名)**

\+ LLM とやり取りする API モデルの名前。 \* **Probability (確度)**

\+ モデル API が正確性を維持する確度 \* **Locale (ロケール)**

\+ デフォルトロケール、入力ロケール、予想される出力ロケールなどを含むローカライズ情報

この操作の XML 設定を次に示します。

```xml
<ms-einstein-ai:rag-adhoc-load-document
  doc:name="Rag adhoc load document"
  doc:id="edaea124-a8aa-4d4a-8f85-0f32ee4c9858"
  config-ref="Einstein_AI"
  prompt="#[payload.prompt]"
  filePath="#[payload.filePath]"
  optionType="PARAGRAPH"
/>
```

## [](#関連情報)関連情報

- [Using Anypoint Code Builder to Configure a Connector](https://docs.mulesoft.com/connectors/introduction/intro-config-use-acb)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Einstein AI Connector の概要](https://docs.mulesoft.com/jp/einstein-ai-connector/1.2/)
- [Einstein AI Connector リファレンス](https://docs.mulesoft.com/jp/einstein-ai-connector/1.2/einstein-ai-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)