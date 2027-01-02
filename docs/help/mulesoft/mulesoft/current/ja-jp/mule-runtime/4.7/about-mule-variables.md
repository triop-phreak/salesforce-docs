---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 87eca4774ef72f35526d56f78d92f4712e3812432c0ee55f707c97a879649ce1
title: Mule アプリケーションの変数
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/about-mule-variables.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d75b1a9420524bf74b84d1c945f8b3dd219ef68ba554926421706815f155203
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# Mule アプリケーションの変数

変数は、Mule アプリケーションのフロー内で使用する各イベント値の保存に使用されます。保存されたデータは、オブジェクト、数値、文字列など、サポートされている任意のデータ型にすることができます。現在のメッセージ (​`message`​ キーワードを使用)、現在のメッセージペイロード (​`payload`​ キーワードを使用)、または現在のメッセージ属性のみ (​`attributes`​ キーワードを使用) を保存することもできます。値として DataWeave 式を使用することさえもできます。ただし、キーワード ​`vars`​ (​`vars.someOtherVar`​ など) は使用できません。

次の方法で変数を作成または更新できます。

- Set Variable コンポーネントを使用する。
- File Connector に対する Read 操作や Database Connector に対する Store 操作など、操作内から対象変数を使用する。
- DataWeave Transform コンポーネント (EE のみ) を使用する。
- Scripting コンポーネント (Scripting Module 内) を使用する。

削除することもできます。

- Remove Variable コンポーネントを使用する。

変数を作成したら、作成元の Mule フローのスコープ内でその変数にアクセスして使用できます。これには、Flow Ref コンポーネントを使用して結合されたフローも含まれます。

- `vars`​: 変数にアクセスするキーワード。たとえば、Mule コンポーネント (Logger など) の DataWeave 式、または操作の \[Input (入力)\] または \[Output (出力)\] パラメーターからアクセスします。変数の名前が ​`myVar`​ の場合、​`vars.myVar`​ のようにしてアクセスできます。

Mule イベント内の変数は、DataWeave スクリプトで定義された変数 (スクリプトのローカルでありその外部からはアクセスできない変数) とは異なります。

## [](#関連情報)関連情報

- [Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.7/about-mule-event)
- [Set Variable トランスフォーマー](https://docs.mulesoft.com/jp/mule-runtime/4.7/variable-transformer-reference)
- [Flow Reference コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.7/flowref-about)
- [対象変数を使用したデータの強化](https://docs.mulesoft.com/jp/mule-runtime/4.7/target-variables)
- [DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.7/dataweave)