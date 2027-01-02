---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8e7265a79f0d7a123378cf4429c4fdbccde2e6f1d8c83d00525984817479b11
title: グラフィカルなマッピングの構築 (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/transform-graphically-construct-mapping-design-center-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/transform-graphically-construct-mapping-design-center-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40ba33fedb9671626458277b17791443aa998b502580bd51fd97c8abaaf0a03e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# グラフィカルなマッピングの構築 (Design Center)

Transform コンポーネントのグラフィカル UI を使用して、以下の作業を行うことができます。各作業では、それぞれのアクションを記述した DataWeave ソースコードが生成されます。

## [](#項目のマッピング)項目のマッピング

入力構造の要素を出力構造上の別の要素までドラッグすると、2 つの要素を連結するラインが作成されます。

![to transform data c2fc6](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/to-transform-data-c2fc6.png)

![to transform data afe5b](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/to-transform-data-afe5b.png)

## [](#マッピングの削除)マッピングの削除

1. 対応する入力要素を選択します。
    
    接続にゴミ箱アイコン ​![削除アイコン](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/graphically-construct-mapping-design-center-task-2457b.png)​ が表示されます。
2. ゴミ箱のアイコンをクリックします。

## [](#固定値または関数の設定)固定値または関数の設定

1. 出力ツリーで (子を持たない) 項目をダブルクリックします。これにより、その横に関数アイコン ​![関数アイコン](/mulesoft/current/ja-jp/mule-runtime/4.7/_images/graphically-construct-mapping-design-center-task-8a822.png)​ が追加されます。
2. デフォルト値の ​`null`​ が入ったボックスが表示されます。​`null`​ を好きなように変更します。例:
    
    - " "で囲んだ固定テキスト値。
    - 入力項目への参照。
    - DataWeave 関数を含むステートメント。

これは、各項目が別の項目を直接参照したり、他の項目への参照が関与する関数の結果が項目に表示されたりするスプレッドシートと似ています。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">関数を削除するには、隣に表示されているゴミ箱のアイコンをクリックします。</td></tr></tbody></table>

## [](#関連情報)関連情報

[DataWeave 関数リファレンス](https://docs.mulesoft.com/dataweave/latest/dw-functions)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)