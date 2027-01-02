---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4ba16a14291182e039322adebb8e6b4fbfda1ff66d9deec082f02a8a8af9dc4
title: Coordinates
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-variable-handling-coordinates.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-variable-handling-coordinates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98ecad8d9353f1aff401ee12bff253f0dc3391d404499b2df8597df96de26b89
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Coordinates

_Coordinates_​ アクションステップを使用して、​_ワークフロー_​で ​_Coordinates (座標)_​ 型の​_変数_​を指定したり、既存の座標を変更したりできます。

この​_アクションステップ_​で使用する X および Y 座標は、定数値として個別に定義したり、座標ペアとして ​_Coordinates (座標)_​ 型の別の変数にリンクしたりできます。​_Coordinates_​ アクションステップを使用して、X 座標と Y 座標の両方へのオフセットを定義することもできます。X オフセットと Y オフセットが X 座標と Y 座標にそれぞれ追加されます。座標にオフセットを適用した最終的な結果は ​_Coordinates_​ アクションステップからの出力変数として提供されます。

## [](#プロパティ)プロパティ

**Common (共通)**

- **Coordinate as point (点としての座標)**​ (デフォルト: 0.0) X 座標と Y 座標。
- **X Offset (X オフセット)**​ (デフォルト: 0) この値では、X 座標に追加する X 値 (水平方向) を指定します。
- **Y Offset (Y オフセット)**\*​ (デフォルト: この値では、X 座標に追加する X 値 (水平方向) を指定します。

## [](#インバウンド変数)インバウンド変数

**Coordinate (座標)**​ (デフォルト: 0.0) X 座標と Y 座標。

**X Offset (X オフセット)**​ (デフォルト: 0) この値では、X 座標に追加する X 値 (水平方向) を指定します。

**Y Offset (Y オフセット)**\*​ (デフォルト: この値では、X 座標に追加する X 値 (水平方向) を指定します。

## [](#アウトバウンド変数)アウトバウンド変数

**Modified Coordinate (修正座標)**​ ​_ワークフロー_​の実行時に (X 座標 + X オフセット) と (Y 座標 + Y オフセット) から計算された座標ペア。