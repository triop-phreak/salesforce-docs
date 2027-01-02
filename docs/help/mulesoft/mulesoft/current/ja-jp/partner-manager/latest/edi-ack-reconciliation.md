---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94041cf61af32b6f30fb192557d0cd64084fa59bf78edafcd799c6388097e37a
title: EDI 肯定応答の調整
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/edi-ack-reconciliation.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/edi-ack-reconciliation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d5cf537c985eef41ed5f8aa038986edb01d1f2f0e0db21cbf128b4fa8fb9425
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# EDI 肯定応答の調整

パートナーがメッセージに対して肯定応答を返すと、Partner Manager はメッセージの肯定応答状況を自動的に更新します。通知を受け取るには、メッセージの作成時に肯定応答の設定を行う必要があります。

パートナーから機能肯定応答が返されることが想定される場合は、アウトバウンドメッセージフローの作成時に​[肯定応答設定を行う](https://docs.mulesoft.com/jp/partner-manager/latest/x12-send-settings)​必要があります。

組織がパートナーから機能肯定応答 (X12 997 または EDIFACT CONTRL) を受信すると、Partner Manager によって対応するアウトバウンドトランザクションの状況が次のいずれかに更新されます。

- `Accepted`
- `Accepted with errors`
- `Partially accepted`
- `Rejected`
- `Overdue`​ (指定されている時間内に組織が機能肯定応答を受信しない場合)

肯定応答の問題をトラブルシューティングする場合にオペレーションチームが実行できるアクションの例を挙げます。

- データ要素の欠落によって拒否されたトランザクションの場合は、バックエンドアプリケーションからトランザクションを再トリガーする
- 期限切れのトランザクションの場合は、アウトバウンドトランザクションの受信を確認するようにパートナーに依頼する

## [](#troubleshoot-rejected-acks)拒否された、または期限切れになった肯定応答のトラブルシューティング

X12 997 または EDIFACT CONTRL 拒否を受け取った、または機能肯定応答が期限切れになったアウトバウンドトランザクションをすべて確認することができます。

1. サイドバーで ​**\[Activity (アクティビティ)\]**​ を選択します。
2. 検索条件を使用して機能肯定応答を次の要素で絞り込みます。
    
    - **Type (型)**​  
        メッセージトランスミッションの種別:
        
        - **両方向**
        - **パートナーに送信**
        - **パートナーから受信**
    - **From Date (開始日)**​  
        この日付以降に送信または受信されたトランスミッションに絞り込みます。
    - **To Date (終了日)**​  
        この日付とそれ以前に送信または受信されたトランスミッションに絞り込みます。
    - **Ack Status (肯定応答状況)**​  
        肯定応答状況に基づいてトランスミッションを絞り込みます。
        
        - **All (すべて)**
        - **Overdue (期限切れ)**
        - **Rejected (拒否済み)**
3. 確認するトランザクションをクリックします。
4. トランザクション詳細ページの ​**\[Transmission (トランスミッション)\]**​ セクションで ​**\[Sent to <partner name> (<パートナー名> に送信)\]**​ セクションを展開します。
5. **\[Review (確認)\]**​ をクリックします。
    
    ![送受信されたすべてのメッセージを追跡するトランスミッションログ](/mulesoft/current/ja-jp/partner-manager/latest/_images/partner-manager-review-ack.png)
    
    X12 997 または EDIFACT CONTRL 拒否を確認すると、パートナーから受信した X12 997 または EDIFACT CONTRL ペイロードが表示されます。例 (X12 997 の場合):
    
    ![パートナーから受信した X12 997 ペイロード](/mulesoft/current/ja-jp/partner-manager/latest/_images/partner-manager-997-ack-review-payload.png)
6. トランザクションの肯定応答状況に対して実施したアクションを示す確認コメントを入力してから、​**\[Mark reviewed (確認済みとしてマーク)\]**​ をクリックします。
7. 必要に応じて、​**\[Download (ダウンロード)\]**​ をクリックして X12 ペイロードをダウンロードします。

期限切れまたは拒否トランザクションを確認済みとしてマークした後は、状況が ​`Overdue`​ または ​`Rejected`​ の肯定応答のトランザクションを検索しても、トランザクションの ​**\[Activity (アクティビティ)\]**​ ページには表示されなくなります。オペレーションチームが確認していないトランザクションのみが表示されます。

## [](#関連情報)関連情報

- [トランスミッションアクティビティの追跡](https://docs.mulesoft.com/jp/partner-manager/latest/activity-tracking)
- [Anypoint Partner Manager のトラブルシューティング](https://docs.mulesoft.com/jp/partner-manager/latest/troubleshooting)