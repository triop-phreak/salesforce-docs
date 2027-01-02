---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bd2b6014485b5c501ab93c01701368ac810332c3b3d58d0de162a40b52d46fe
title: グラフィカルなマッピングの構築 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/transform-graphically-construct-mapping-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-graphically-construct-mapping-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d812df0481998f347118e4746bf6e243f67d9b81fc1e5c9954ac1f7d1fabfcad
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# グラフィカルなマッピングの構築 (Anypoint Studio)

Transform Message コンポーネントのグラフィカル UI を使用して、以下の作業を行うことができます。それぞれの作業を行うと、アクションを記述した行が DataWeave コードに追加されます。

## [](#項目のマッピング)項目のマッピング

入力構造の要素を出力構造上の別の要素までドラッグすると、それらの要素を連結するラインが作成されます。

![using dataweave in studio 8e6e0](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/using-dataweave-in-studio-8e6e0.png)

## [](#構造のマッピング)構造のマッピング

要素のリストまたは内部項目を含むハイレベル構造を出力の要素にドラッグします。マップされた構造を覆うように影付きの領域が作成されます。これらの構造で同じ名前を持つ項目も自動的にマップされます。

![using dataweave in studio 6b171](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/using-dataweave-in-studio-6b171.png)

## [](#固定値または関数の設定)固定値または関数の設定

1. 出力ツリー上の項目をダブルクリックします。関数アイコン ​![using dataweave in studio 66cdc](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/using-dataweave-in-studio-66cdc.png)​ が隣に表示されます。
2. デフォルトの ​`null`​ 値を項目に割り当てるための新しい行が DataWeave コードに追加されます。この行はハイライトされています。値を好きなように変更してください。

次の値を追加できます。

- " "で囲んだ固定文字列値。
- 入力項目への参照。
- 関数を含む DataWeave ステートメント。

## [](#関連情報)関連情報

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-component-about)

[ワークフロー: マッピングの作成](https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-workflow-create-mapping-ui-studio)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)