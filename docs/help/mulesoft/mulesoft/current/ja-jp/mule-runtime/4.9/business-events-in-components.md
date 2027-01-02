---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 814b38a47cf2e69a95ce842dcd4eef3d3fa370a87aa2f5ed9d0dfc4a1a30e200
title: デフォルトイベント追跡の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/business-events-in-components.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events-in-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4461ef6e2c1b681f63de46364fa4c743b78ed6ccd4f80829366de270b7ff98cc
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# デフォルトイベント追跡の設定

イベント追跡を行うと、Mule Runtime Engine で生成されるイベントを集約および保存するための処理やネットワークオーバーヘッドが必要になるため、デフォルトでは、イベント追跡は無効になっています。ただし、イベント追跡をサポートするコネクタまたはメッセージプロセッサーに対して、次の 2 つのいずれかのレベルでデフォルトイベント追跡を有効化し、設定することができます。

- フローレベル
- メッセージプロセッサー (コネクタまたはコンポーネント) レベル (フローレベルの設定よりも優先される)

イベント追跡を有効にしたら、特定の追跡対象イベントを識別するようにトランザクション ID をカスタマイズして、実行時にそのイベントを分析できるようにします。

## [](#フローレベルのイベント追跡)フローレベルのイベント追跡

イベント追跡をサポートするフローのすべての要素のデフォルトイベント追跡を有効にするには、​[Flow](https://docs.mulesoft.com/jp/mule-runtime/4.9/flow-component)​ コンポーネントでこのオプションを使用します。 特定のプロセッサーまたはコネクタの追跡を無効にして、フローレベルの設定を上書きできます。

フローのすべてのコンポーネントのデフォルトイベント追跡を有効にする手順は、次のとおりです。

1. フローコンポーネントを選択して、プロパティビューを開きます。
2. UI または XML を使用して、デフォルトビジネスイベントを有効にします。
    
    - UI では、​**\[Enable default events tracking (デフォルトイベント追跡を有効化)\]**​ をオンにします。
        
        ![イベント追跡を有効にするオプションが含まれる、JMS 処理のフロー設定インターフェース](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-business-event-flow.png)
    - XML では、属性 ​`tracking:enable-default-events="true"`​ を ​`flow`​ 要素に追加します。
        
        ```xml
        <flow name="testFlow" tracking:enable-default-events="true">
        ```
3. 設定を保存します。

## [](#メッセージプロセッサーレベルのイベント追跡)メッセージプロセッサーレベルのイベント追跡

イベント追跡をサポートする個々のコネクタおよび Mule コンポーネントでイベント追跡を有効にできます。

次の Mule コンポーネントでは、ビジネスイベントを有効にするための設定が提供されます。

- [Choice](https://docs.mulesoft.com/jp/mule-runtime/4.9/choice-router-concept)​ ルーター
- [Round Robin](https://docs.mulesoft.com/jp/mule-runtime/4.9/round-robin)​ ルーター
- [First Successful](https://docs.mulesoft.com/jp/mule-runtime/4.9/first-successful)​ ルーター

個々のコンポーネントのデフォルトイベント追跡を有効にする手順は、次のとおりです。

1. コネクタまたはコンポーネントのプロパティビューを開きます。
2. 次のいずれかのオプションを使用して、デフォルトビジネスイベントを有効にします。
    
    - UI では、​**\[Enable default events tracking (デフォルトイベント追跡を有効化)\]**​ をオンにします。
        
        ![Choice コンポーネント内のビジネスイベント追跡](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-business-event-component.png)
    - XML では、属性 ​`tracking:enable-default-events="true"`​ をコンポーネント要素の内側に追加します。
        
        ```xml
        <flow name="flow">
          ...
            <choice doc:name="Choice" tracking:enable-default-events="true"/>
          ...
        </flow>
        ```
3. 設定を保存します。

## [](#customize-transaction-id)トランザクション ID のカスタマイズ

Set Transaction Id コンポーネントを使用すると、すべての追跡対象イベントの識別子を設定できるため、Anypoint Runtime Manager または CloudHub のどちらを使用しているかにかかわらず、実行時に追跡対象イベントを分析するときにトランザクションの有用な情報 (注文番号など) が表示されます。

トランザクション ID は DataWeave 式をサポートするため、ID を動的に作成し、イベントに関連する情報を ID に含めることができます。

Anypoint Studio で、または設定 XML を編集して、次の手順に従ってトランザクション ID を設定します。

- Studio UI:
    
    1. **\[Set Transaction Id\]**​ コンポーネントをフローにドラッグします。
    2. **\[Set Transaction ID\]**​ 設定画面の ​**\[Transaction ID (トランザクション ID)\]**​ 項目で、ID 値を設定します。
        
        ![Mule フローのトランザクション ID を定義する設定](/mulesoft/current/ja-jp/mule-runtime/4.9/_images/mruntime-custom-transaction-id.png)
- XML エディター:
    
    - `flow`​ 要素に子要素を追加します。
        
        ```xml
        <flow name="flow">
        ...
          <tracking:transaction id="#[payload.orderId]" />
        ...
        </flow>
        ```

## [](#関連情報)関連情報

[ビジネスイベント](https://docs.mulesoft.com/jp/mule-runtime/4.9/business-events)