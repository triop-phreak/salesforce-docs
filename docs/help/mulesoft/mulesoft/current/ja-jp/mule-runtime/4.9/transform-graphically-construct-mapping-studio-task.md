---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8fd82e8c26e9016451024e4a665012057f0e9e8f456599ec547eea6fdd719f3
title: グラフィカルなマッピングの構築 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/transform-graphically-construct-mapping-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/transform-graphically-construct-mapping-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6558782356b0ea6412808d5673bf11a2b7643f70198e7fba3f74946002ae9be
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# グラフィカルなマッピングの構築 (Anypoint Studio)

Transform Message コンポーネントのグラフィカル UI を使用して、以下の作業を行うことができます。それぞれの作業を行うと、アクションを記述した行が DataWeave コードに追加されます。

## [](#項目のマッピング)項目のマッピング

入力構造の要素を出力構造上の別の要素までドラッグすると、それらの要素を連結するラインが作成されます。

![JSON の入構造と出力構造](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/using-dataweave-in-studio-8e6e0.png)

## [](#構造のマッピング)構造のマッピング

要素のリストまたは内部項目を含むハイレベル構造を出力の要素にドラッグします。マップされた構造を覆うように影付きの領域が作成されます。これらの構造で同じ名前を持つ項目も自動的にマップされます。

![ItemID や DeliveryMethod などの項目が表示されている項目のリスト](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/using-dataweave-in-studio-6b171.png)

## [](#固定値または関数の設定)固定値または関数の設定

1. 出力ツリー上の項目をダブルクリックします。これにより、その横に関数アイコン ​![関数アイコン](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/using-dataweave-in-studio-66cdc.png)​ が追加されます。
2. デフォルトの ​`null`​ 値を項目に割り当てるための新しい行が DataWeave コードに追加されます。この行はハイライトされています。値を好きなように変更してください。

次の値を追加できます。

- " "で囲んだ固定文字列値。
- 入力項目への参照。
- 関数を含む DataWeave ステートメント。

## [](#関連情報)関連情報

- [Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.9/transform-component-about)
- [ワークフロー: マッピングの作成](https://docs.mulesoft.com/jp/mule-runtime/4.9/transform-workflow-create-mapping-ui-studio)
- [DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.9/dataweave)