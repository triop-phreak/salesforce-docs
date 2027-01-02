---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ece7679a335fe1786b2a24eed4ba3eeb035a0981f5f65370b7c5ab7feb8ef059
title: マッピングのグラフィカルな作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/graphically-construct-mapping-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/graphically-construct-mapping-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 372170930711bf82b38be2d7e5b75cfe95db0482288e19bf480007e31623b214
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# マッピングのグラフィカルな作成

Transform Message コンポーネントのグラフィカル UI を使用して、以下の作業を行うことができます。それぞれの作業を行うと、アクションを記述した行が DataWeave コードに追加されます。

## [](#項目のマッピング)項目のマッピング

入力構造の要素を出力構造上の別の要素までドラッグすると、それらの要素を連結するラインが作成されます。

![using dataweave in studio 8e6e0](/mulesoft/current/ja-jp/studio/7.x/_images/using-dataweave-in-studio-8e6e0.png)

## [](#構造のマッピング)構造のマッピング

要素のリストまたは内部項目を含むハイレベル構造を出力の要素にドラッグします。マップされた構造を覆うように影付きの領域が作成されます。これらの構造で同じ名前を持つ項目も自動的にマップされます。

![using dataweave in studio 6b171](/mulesoft/current/ja-jp/studio/7.x/_images/using-dataweave-in-studio-6b171.png)

## [](#固定値または関数の設定)固定値または関数の設定

1. 出力ツリー上の項目をダブルクリックします。関数アイコン ![using dataweave in studio 66cdc](/mulesoft/current/ja-jp/studio/7.x/_images/using-dataweave-in-studio-66cdc.png) が隣に表示されます。
2. デフォルトの ​`null`​ 値を項目に割り当てるための新しい行が DataWeave コードに追加されます。この行はハイライトされています。値を好きなように変更してください。
    
    ![クリック](/mulesoft/current/ja-jp/studio/7.x/_images/dw-click.png)
    
    次の値を追加できます。
    
    - " " で囲んだ固定文字列値。
    - 入力項目への参照。
    - 関数を含む DataWeave ステートメント。

## [](#関連情報)関連情報

- [Transform Message コンポーネント](https://docs.mulesoft.com/jp/studio/7.x/transform-message-component-concept-studio)
- [ワークフロー: マッピングの作成](https://docs.mulesoft.com/jp/studio/7.x/workflow-create-mapping-ui-studio)
- [DataWeave 言語](https://docs.mulesoft.com/mule-runtime/latest/dataweave)