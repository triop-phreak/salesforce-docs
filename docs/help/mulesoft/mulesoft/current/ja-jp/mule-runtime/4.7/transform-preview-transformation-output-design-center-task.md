---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e60b7c39e14ed4af134f79c2a19ba74495caea1cd437c939913328366dfba65f
title: 変換の出力のプレビュー (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/transform-preview-transformation-output-design-center-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-preview-transformation-output-design-center-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41620ef28aa6082a762b8e8197149add74c5f181484f3de199755504f47731ff
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# 変換の出力のプレビュー (Design Center)

Transform コンポーネントにサンプル入力データを供給することで、変換動作を確認できます。この機能を使用するにはアプリケーションを実行する必要はありません。サンプル入力や変換に変更を加えるたびに、出力がリアルタイムで更新されます。

1. \[Input (入力)\] ペインで、入力のいずれかの部分 (ペイロード、属性、または特定の変数) を選択します。
2. ウィンドウの一番下にあるサンプルデータ編集アイコン ​![preview transformation output design center 1a65a](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/preview-transformation-output-design-center-1a65a.png)​ を選択します。
3. \[Sample Data (サンプルデータ)\] タブが開き、情報が入力されます。
    
    - サンプルでデータ型を定義してある場合は、同じ値が使用されます。
    - スキーマでデータ型を定義してある場合、またはデータ型が自動的に定義されている場合は、​`????`​ がプレースホルダーとして表示されます。
        
        入力が POJO (Plain Old Java Object) 型である場合は、サンプルを DataWeave 形式で作成しなければなりません。これ自身は変換ではなく、データ構造の表現に過ぎません。

DataWeave 形式でのサンプルデータ:

\[
  {
      message @(id: "FSD-483"): "Hello World!",
      date: |2017-05-06|,
      items: {
          item1: 434,
          item2: "344222"
      }
  },
  {
      message @(id: "DSF-829"): "This is what DataWeave format looks like.",
      date: |2017-03-21|,
      items: {
          item1: 728,
          item2: "14422"
      }
  }
\]

1. プレースホルダーに実際の値を入力します。
    
    サンプルデータまたは変換を変更して、出力プレビューがどのように変化するかを確認してください。
    
    トランスフォーマーに複数の出力 (例: ペイロードと変数の両方) がある場合は、現在選択されている変換に対応する出力が ​**\[Preview (プレビュー)\]**​ ペインに表示されます。

出力が POJO (Plain Old Java Object) 型である場合は、プレビューは JSON 形式で表示されます。

1. 受信する可能性のあるすべての特殊文字や構造について変換をテストし、出力が予想どおりであることを確認します。

このペインで定義されるサンプルは、​**Transform**​ コンポーネントでのみ機能します。これらのサンプルは、アプリケーションの他のコンポーネントには影響しません。

## [](#関連情報)関連情報

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)