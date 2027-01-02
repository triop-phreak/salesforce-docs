---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7813e382090d0531fe75d5d36149442fe24af15bd9430ec94832e770b9bd7206
title: Mule アプリケーションの変数
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/about-mule-variables.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/about-mule-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0ed7ea2446ad64d6c5faf9c677ab73246e985ef1614f2366880131a8198cb6ac
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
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

- [Mule イベント](https://docs.mulesoft.com/jp/mule-runtime/4.8/about-mule-event)
- [Set Variable トランスフォーマー](https://docs.mulesoft.com/jp/mule-runtime/4.8/variable-transformer-reference)
- [Flow Reference コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.8/flowref-about)
- [対象変数を使用したデータの強化](https://docs.mulesoft.com/jp/mule-runtime/4.8/target-variables)
- [DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.8/dataweave)