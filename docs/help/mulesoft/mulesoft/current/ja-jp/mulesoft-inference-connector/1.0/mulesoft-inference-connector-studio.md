---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18e72cd4a84240acf0360964f407191705aba762144310c9408d70e8c1e559c3
title: Anypoint Studio を使用した MuleSoft Inference Connector 1.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 234bdab45da836fd95812eff249b3402cd52fdd119edf80c013f55247726e15a
description: MuleSoft Documentation Site
products:
  - MuleSoft Inference Connector
release: "1.0"
latest: true
---
# Anypoint Studio を使用した MuleSoft Inference Connector 1.0 の設定

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#create-mule-project)Mule プロジェクトを作成する

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

MuleSoft Inference Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ で、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`mulesoft inference`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[MuleSoft Inference Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\] 次のソースのいずれかを MuleSoft Inference Connector で使用するように設定できます。

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。

MuleSoft Inference Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ で ​**\[MuleSoft Inference Connector\]**​ を選択し、追加する操作を選択します。
2. その操作を Studio キャンバスのソースの横にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象の推論プロバイダーにアクセスするために必要な認証ログイン情報を指定する必要があります。

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

MuleSoft Inference Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作のプロパティ画面で、\[Add (追加)\] (​**+**​) アイコンをクリックして、グローバル要素設定項目にアクセスします。
3. 次の設定から選択します。
    
    - 画像生成設定
    - モデレーション設定
    - テキスト生成設定
    - 視覚設定
4. 推論種別に応じて項目に入力します。
5. **\[OK\]**​ をクリックします。

## [](#configure-other-fields)その他のコネクタ項目の設定

コネクタのグローバル要素を設定したら、他の必須項目を設定します。必須項目は、使用するコネクタ操作によって異なります。

各操作種別の詳細な設定情報は、​[「MuleSoft Inference - 追加設定情報」](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-additional-config)​を参照してください。

## [](#view-app-log)アプリケーションログの表示

Unresolved include directive in modules/ROOT/pages/mulesoft-inference-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [MuleSoft Inference Connector リファレンス](https://docs.mulesoft.com/jp/mulesoft-inference-connector/1.0/mulesoft-inference-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)