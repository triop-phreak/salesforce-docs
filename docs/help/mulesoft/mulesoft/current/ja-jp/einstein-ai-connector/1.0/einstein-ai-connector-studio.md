---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ecadfea58fd6202eea73952d7ece680cf2899eaa38d07524a1e1d1939b36641
title: Anypoint Studio を使用した Einstein AI Connector 1.0 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/einstein-ai-connector/1.0/einstein-ai-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/einstein-ai-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2ec3f0e318aba936e0ca03bf66ac758945de4def903277477ea92ff8a4d5756
description: MuleSoft Documentation Site
products:
  - Einstein AI Connector
release: "1.0"
latest: false
---
# Anypoint Studio を使用した Einstein AI Connector 1.0 の設定

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#create-mule-project)Mule プロジェクトを作成する

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Einstein AI Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ で、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に​`「einstein ai」`​と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[Einstein AI Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
    
    **\[Mule Palette (Mule パレット)\]**​ にコネクタが表示されます。

!["\[Mule Palette (Mule パレット)](/mulesoft/current/ja-jp/einstein-ai-connector/1.0/_images/einstein-ai-palette-operations.png) で強調表示されている Einstein AI Connector とコネクタの操作のリスト"\]

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\] 次の入力元のいずれかを設定して、Einstein AI Connector で使用できます。

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。

Einstein AI Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ で ​**\[Einstein AI\]**​ を選択し、追加する操作を選択します。
2. その操作を Studio キャンバスのソースの横にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象のシステムにアクセスするために必要な認証ログイン情報を指定する必要があります。

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Einstein AI Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作のプロパティ画面で、\[Add (追加)\] (​**+**​) アイコンをクリックして、グローバル要素設定項目にアクセスします。
3. **\[Global Element Properties (グローバル要素プロパティ)\] > \[General (一般)\]**​ タブで、次の情報を入力します。
    
    - **Client Id (クライアント ID)**
        
        サービスプロバイダーに登録されている OAuth 公開クライアント ID。
    - **Client Secret (クライアントシークレット)**
        
        クライアント ID に対応する OAuth クライアントシークレット。
    - **Token URL (トークン URL)**
        
        サービスプロバイダーのトークンエンドポイント URL。
    - **Scopes (スコープ)**
        
        OAuth ダンス時に要求する OAuth スコープ。
4. **\[OK\]**​ をクリックします。

## [](#configure-other-fields)その他のコネクタ項目の設定

コネクタのグローバル要素を設定したら、他の必須項目を設定します。必須項目は、使用するコネクタ操作によって異なります。

## [](#view-app-log)アプリケーションログの表示

Unresolved include directive in modules/ROOT/pages/einstein-ai-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [Einstein AI Connector リファレンス](https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/einstein-ai-connector-reference)
- [Einstein AI - 追加設定情報](https://docs.mulesoft.com/jp/einstein-ai-connector/1.0/einstein-ai-additional-config)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)