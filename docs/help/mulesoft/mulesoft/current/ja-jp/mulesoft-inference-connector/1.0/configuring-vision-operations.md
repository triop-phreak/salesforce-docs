---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cd68376b6dd80e3b011e13aa7885624d7b4635883947e7de9df9dadc12953108
title: 視覚操作の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mulesoft-inference-connector/1.0/configuring-vision-operations.md
canonical_url: https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/configuring-vision-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c52f93d9fa7eb659835ec74df3964a78031fb98264fe5cfe66157ee6daeff98
description: MuleSoft Documentation Site
products:
  - MuleSoft Inference Connector
release: "1.0"
latest: true
---
# 視覚操作の設定

**\[Image\] Read by (Url or Base64)**​ 操作を設定します。

## [](#image-read-by-url-or-base64-操作の設定)Image Read by (Url or Base64) 操作の設定

**\[Image\] Read by (Url or Base64)**​ 操作では、プロンプトに基づいて画像を読み取って解釈します。

**\[Image\] Read by (Url or Base64)**​ 操作を次のようなさまざまなシナリオで適用します。

- **画像分析**
    
    ビジネスレポート、プレゼンテーション、カスタマーサービスシナリオの画像を分析します。
- **コンテンツの生成**
    
    ブログ投稿、記事、ソーシャルメディアの画像について説明します。
- **ビジュアルインサイト**
    
    調査または設計プロジェクトの画像からインサイトを抽出します。

**\[Image\] Read by (Url or Base64)**​ 操作を設定する手順は、次のとおりです。

Unresolved include directive in modules/ROOT/pages/configuring-vision-operations.adoc - include::connectors::partial$t-configure-operations.adoc\[\] \* **Prompt (プロンプト)**

\+ 操作のプロンプトを入力します。 \* **Image (画像)**

\+ 読み取る画像ファイルの URL または Base64 文字列を入力します。

この操作の XML を次に示します。

```xml
<ms-inference:read-image
  doc:id="dfbd1a61-6e98-4b5b-b77a-bfe031e70d45"
  config-ref="OpenAIConfig"
  doc:name="Read image">
    <ms-inference:prompt>
      <![CDATA[Describe what you see in this image in detail]]>
    </ms-inference:prompt>
    <ms-inference:image-url>
      <![CDATA[https://example.com/image.png]]>
    </ms-inference:image-url>
</ms-inference:read-image>
```

### [](#出力設定)出力設定

この操作の応答には、メイン LLM 応答を含む JSON ペイロードが含まれます。応答の例を次に示します。

```json
{
    "payload": {
        "response": "The image depicts the Eiffel Tower in Paris during a snowy day. The tower is partially covered in snow, and the surrounding trees and ground are also blanketed in snow. There is a pathway leading towards the Eiffel Tower, with a lamppost and some fencing along the sides. The overall scene has a serene and picturesque winter atmosphere."
    }
}
```

この操作では、メイン JSON ペイロード内に含まれない属性も返されます。これには、トークン利用状況に関する情報が含まれます。次に例を示します。

```json
{
  "attributes": {
      "tokenUsage": {
          "inputCount": 267,
          "outputCount": 68,
          "totalCount": 335
      },
      "additionalAttributes": {
          "finish_reason": "stop",
          "model": "gpt-4o-mini",
          "id": "604ae573-8265-4dc0-b06e-457422f2fbd8"
      }
  }
}
```

- `tokenUsage`​: 属性として返されるトークン利用状況メタデータ
    
    - `inputCount`​: 入力の処理で使用されたトークン数
    - `outputCount`​: 出力の生成で使用されたトークン数
    - `totalCount`​: 入力と出力で使用されたトークンの合計数
- `additionalAttributes`​: LLM プロバイダーからの追加のメタデータ
    
    - `finish_reason`​: LLM 応答の完了理由
    - `model`​: 使用されたモデルの ID
    - `id`​: 要求の ID

## [](#関連情報)関連情報

- [MuleSoft Inference Connector の概要](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/)
- [MuleSoft Inference Connector リファレンス](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)