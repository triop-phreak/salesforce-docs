---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d502c9c3dd92e6279343b5bece0ea9f9a8dc605e5cd09b2b886d485363abdefa
title: 属性または変数への変換出力 (Design Center)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/transform-to-change-target-output-design-center.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/transform-to-change-target-output-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3590b879c9ee15c551383db792fe8e85d1c6f5ab2f26afd62881fe2289c9545
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# 属性または変数への変換出力 (Design Center)

デフォルトでは、Transform コンポーネントは Mule イベントのメッセージペイロードに出力します。データは、作成する変数や属性に出力することもできます。

まず、Transform コンポーネントに入力データを送信する基本フローをセットアップする必要があります。

1. Transform コンポーネントの \[Mapping (マッピング)\] タブで、\[Output (出力)\] 列のタイトル (デフォルトは「Output Payload (出力ペイロード)」) をクリックします。
2. \[Add Transformation (変換の追加)\] を選択します。
3. 次のいずれかを選択します。
    
    - 属性
    - 変数
4. 変数の場合は名前を入力します。
5. 属性または変数のデータ型を作成または選択します。
6. 属性または変数に出力したいトランスフォーマー入力部分をマップします。
    
    次のようにトランスフォーマーの後にロガーを追加することで、マッピングをチェックできます。
    
    - 属性用のロガーメッセージ: `message.attributes`
    - 変数 ​`myVar`​ 用のロガーメッセージ: `vars.myVar`
        
        アプリケーションをデプロイすると、ログにロガーメッセージが出力されます。

## [](#出力変換を削除する)出力変換を削除する

1. \[Output (出力)\] 列のタイトルをクリックします。
2. 削除したい変換のゴミ箱アイコンをクリックします。

## [](#関連情報)関連情報

[Mule メッセージ構造](https://docs.mulesoft.com/jp/mule-runtime/4.6/about-mule-message)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.6/dataweave)