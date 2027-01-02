---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 88457dd1840b5f37da6bf10731263796e7408a581411a1d19cd6aa75a913846e
title: Set Transaction Id
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/set-transaction-id.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/set-transaction-id
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29e5d1ae8046f567e6e7a81d0c080b956b5a1e158e6ccba04e90dd7824c01ced
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Set Transaction Id

Set Transaction Id コンポーネントを使用すると、すべての追跡対象イベントの識別子を設定できるため、Anypoint Runtime Manager または CloudHub のどちらを使用しているかにかかわらず、実行時に追跡対象イベントを分析するときにトランザクションの有用な情報 (注文番号など) が表示されます。

トランザクション ID は DataWeave 式をサポートするため、ID を動的に作成し、イベントに関連する情報を ID に含めることができます。

## [](#customize-transaction-id)トランザクション ID のカスタマイズ

Anypoint Studio で、または設定 XML を編集して、次の手順に従ってトランザクション ID を設定します。

- Studio UI:
    
    1. **\[Set Transaction Id\]**​ コンポーネントをフローにドラッグします。
    2. **\[Set Transaction ID\]**​ 設定画面の ​**\[Transaction ID (トランザクション ID)\]**​ 項目で、ID 値を設定します。
        
        ![Mule フローのトランザクション ID を定義する設定](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/mruntime-custom-transaction-id.png)
- XML エディター:
    
    - `flow`​ 要素に子要素を追加します。
        
        ```xml
        <flow name="flow">
        ...
          <tracking:transaction id="#[payload.orderId]" />
        ...
        </flow>
        ```

## [](#set-transaction-id-リファレンス)Set Transaction ID リファレンス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transaction ID (トランザクション ID) (​<code>id</code>​)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>識別子の値を定義します。式またはリテラルにすることができます。デフォルトでは、コンポーネントには数値が割り当てられます。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [ビジネスイベント](https://docs.mulesoft.com/jp/mule-runtime/4.8/business-events)
- [デフォルトイベント追跡の設定](https://docs.mulesoft.com/jp/mule-runtime/4.8/business-events-in-components)