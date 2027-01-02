---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce252def0806241d8261b6bab32fd5c2927124aebbefc08e3e314a590bcf3734
title: グラフィカルなマッピングの構築 (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/transform-graphically-construct-mapping-design-center-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/transform-graphically-construct-mapping-design-center-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 469fe617e2dc732deeb6846818a60749030940d46b09a9db277f237b6b4b358e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# グラフィカルなマッピングの構築 (Design Center)

Transform コンポーネントのグラフィカル UI を使用して、以下の作業を行うことができます。各作業では、それぞれのアクションを記述した DataWeave ソースコードが生成されます。

## [](#項目のマッピング)項目のマッピング

入力構造の要素を出力構造上の別の要素までドラッグすると、2 つの要素を連結するラインが作成されます。

![to transform data c2fc6](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/to-transform-data-c2fc6.png)

![to transform data afe5b](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/to-transform-data-afe5b.png)

## [](#マッピングの削除)マッピングの削除

1. 対応する入力要素を選択します。
    
    ゴミ箱のアイコン ​![graphically construct mapping design center task 2457b](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/graphically-construct-mapping-design-center-task-2457b.png)​ が接続上に表示されます。
2. ゴミ箱のアイコンをクリックします。

## [](#固定値または関数の設定)固定値または関数の設定

1. 出力ツリーで (子を持たない) 項目をダブルクリックします。関数アイコン ​![graphically construct mapping design center task 8a822](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/graphically-construct-mapping-design-center-task-8a822.png)​ が隣に表示されます。
2. デフォルト値の ​`null`​ が入ったボックスが表示されます。​`null`​ を好きなように変更します。例:
    
    - " "で囲んだ固定テキスト値。
    - 入力項目への参照。
    - DataWeave 関数を含むステートメント。

これは、各項目が別の項目を直接参照したり、他の項目への参照が関与する関数の結果が項目に表示されたりするスプレッドシートと似ています。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">関数を削除するには、隣に表示されているゴミ箱のアイコンをクリックします。</td></tr></tbody></table>

## [](#関連情報)関連情報

[DataWeave 関数リファレンス](https://docs.mulesoft.com/dataweave/latest/dw-functions)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.6/dataweave)