---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b1337f1c425b1485df291093fbbe5324ee87dc78d2fa2c464296d856045d6b03
title: Math Operations
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-variable-handling-math-operations.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-variable-handling-math-operations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b897a04bdf0492faff121495d88da436280eb53e78b3931b93b1be009e4724c1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Math Operations

このアクションステップを使用して、数学的計算を実行できます。固定値の数式を入力することも、マップされた変数を使用して値を追加することもできます。結果は、ワークフローの途中で再利用できます。

次の算術演算を使用できます。

- Addition (加算)
- Subtraction (減算)
- Multiplication (乗算)
- Division (区分)
- Absolute value (絶対値)
- Maximum value (最大値)
- Minimum value (最小値)
- Exponentiation (累乗)
- Round value (丸め値)

## [](#プロパティ)プロパティ

**Calculate Expression Result as (式の結果を次のように計算)**​ ここでは、結果を計算して整数 (integer (整数)) として表示するか、小数を含む数 (floating point (浮動小数点)/double-precision floating point (倍精度浮動小数点)) として表示するかを指定できます。

**Math Expression (数式)**​ 入力した数式はここに表示されます。

## [](#インバウンド変数)インバウンド変数

**Math Expression (数式)**​ ここには、固定値の数式 (たとえば、(42+84)/3 を入力することも、数学的演算の実行で使用する ​_\[Insert Available Variables (使用可能な変数を挿入)\]_​ を使用して変数を挿入することもできます (たとえば、{a}+{b})/{c})。

## [](#アウトバウンド変数)アウトバウンド変数

**ResultAsFloat**​ 結果は浮動小数点値として表示されます。

**ResultAsInt**​ 結果は整数 (integer (整数)) として表示されます。

## [](#ウィザード)ウィザード

_\[Math Expression (数式)\]_​ テキスト項目に数式を入力します。​_\[Insert Mathematical Operation (数学的演算を挿入)\]_​ をクリックすると、使用可能なすべての数学的演算が表示されたドロップダウンリストが開きます。

_\[Insert Available Variables (使用可能な変数を挿入)\]_​ には、\[Pin (固定)\] ボタンを使用して以前に追加されたすべての変数が表示されます。

最大 10 個の変数をマップできます。これらはウィザードに表示され、計算に使用するために選択できます。

_\[Test Values (テスト値)\]_​ 項目にテスト値を入力し、数式が有効かどうかをテストできます。続いて、​_\[Test (テスト)\]_​ ボタンをクリックします。数式が有効な場合は、結果が表示されます。無効な場合は、エラーメッセージが表示されます。マップされた変数の値は、ワークフローの本番実行まで重要ではありません。

結果を浮動小数点値として出力する場合は ​_\[Calculate Expression Result as Floating-Point Value (式の結果を浮動小数点値として計算)\]_​ を選択し、結果を整数として表示する場合は ​_\[Calculate Expression as Integer Value (式を整数値として計算)\]_​ を選択します。

暗黙の乗法は ​_\[Math Expression (数式)\]_​ に入力した場合も適用されるため、自分で括弧を付ける必要がある点にご注意ください。