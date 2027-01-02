---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ccf22192dba7fd3f76dc13e8ce01e9392ada076cd8699b14d97a1f5b381d4c6c
title: トランスミッションの追跡
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/activity-tracking.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/activity-tracking
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2b8d4291545b14ac0da686633d672f7314733d4adb0be076499106524d0b66a6
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# トランスミッションの追跡

Anypoint Partner Manager では、1 件のトランスミッションが複数のメッセージで構成されることがあります。トランスミッションビューを使用して、パートナー間で交換されるトランスミッションを監視し、トランスミッションのコンテンツを表示します。概要レベルでは、トランスミッションレコードには次の情報が含まれます。

- AS2、HTTP、SFTP、FTP などの設定済みプロトコルでパートナーから受信した、またはパートナーに送信したデータペイロード
- ペイロードが AS2 プロトコル機能肯定応答を介してパートナーと交換されている場合は MDN (Message Disposition Notification)

個別のメッセージを追跡する方法は、​[「個別メッセージの追跡」](https://docs.mulesoft.com/jp/partner-manager/latest/activity-message-tracking)​を参照してください。

## [](#トランスミッションの特定)トランスミッションの特定

トランスミッションを選択してその詳細を表示し、メッセージコンテンツを表示およびダウンロードします。

1. サイドバーで ​**\[Activity (アクティビティ)\]**​ を選択します。
2. **\[Transmissions (トランスミッション)\]**​ を選択します。
3. トランスミッションを検索します。
4. 必要に応じて、次の条件で検索結果を絞り込みます。
    
    - パートナー名
    - メッセージの方向
    - メッセージが送信された日付範囲
        
        最大で 1 週間分のメッセージを取得できます。
    - メッセージ処理状況 (​`Received`​ など)
    - 肯定応答の状況 (​`Overdue`​ など)
    - パートナーメッセージ種別 (​`X12 - 850`​ など)
    - ホストメッセージ種別 (​`JSON host-purchase-order`​ など)
    - トランスミッション ID
    - トランスミッションが返信かどうか
        
        Partner Manager は、検索条件と一致するトランスミッションのリストを、トランスミッション受信日、トランスミッションに含まれるメッセージ数、メッセージ種別、制御番号、肯定応答状況などの関連情報と一緒に返します。
5. 次のいずれかの操作を実行します。
    
    - トランスミッションをクリックして、トランスミッションの追加情報を確認し、メッセージフローを表示します。
    - **\[messages (メッセージ)\]**​ をクリックして、​[アクティビティメッセージ追跡](https://docs.mulesoft.com/jp/partner-manager/latest/activity-message-tracking)​で説明されているトランザクション内のメッセージに関する情報を表示します。

## [](#view-details)インバウンドトランスミッションの詳細の表示

インバウンドトランスミッションの追加詳細には、次の情報が含まれます。

- トランスミッションの状況 (緑のチェックマークは成功、赤の感嘆符は失敗)
- トランスミッション ID
- 送信済みファイルに関連付けられた制御番号 (存在する場合)
- メッセージ送信元に関する情報 (メッセージが受信された日時、受信 (Receive from Partners (パートナーから受信)) エンドポイントの名前とプロトコル、メッセージ種別 (​`mythial-po-ack`​ など))
- 送信されたファイルのメッセージ種別ごとの受信メッセージ数
- カスタムメッセージ属性 (存在する場合)

トランスミッションが返信の場合、詳細には元の (再実行された) トランスミッションへのリンクも含まれます。

このトランスミッションが再実行された場合、詳細には最新の返信の日時も含まれます。

インバウンドトランスミッションに関する追加の情報を表示およびダウンロードするには、次のいずれかのアクションを実行します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">手順</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージが返信の場合に元のトランスミッションを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Original Transmission Id (元のトランスミッション ID)]</strong>​ 項目内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスミッション内のメッセージを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[messages (メッセージ)]</strong>​ をクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーから受信したトランスミッションペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Received transmission (受信済みトランスミッション)]</strong>​ 項目で、​<strong>[View Payload (ペイロードを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じてラップ文字を指定し、​<strong>[Apply (適用)]</strong>​ をクリックします。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MDN メッセージが存在する場合、インバウンド AS2 トランスミッションに対してパートナーに送信された MDN メッセージを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Sent MDN (送信済み MDN)]</strong>​ 項目で、​<strong>[View MDN (MDN を表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じてラップ文字を指定し、​<strong>[Apply (適用)]</strong>​ をクリックします。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに送信された EDIFACT CONTRL メッセージまたは X12 997 肯定応答メッセージを表示およびダウンロードする (存在する場合)。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Processed message through message flows (メッセージフローを介して処理されたメッセージ)]</strong>​ 項目で、各メッセージ種別に対して ​<strong>[View CONTRL (制御メッセージを表示)]</strong>​ または ​<strong>[View 997 (997 メッセージを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じてラップ文字を指定し、​<strong>[Apply (適用)]</strong>​ をクリックします。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスミッションのメッセージフローダイアグラムを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Processed message through message flows (メッセージフローを介して処理されたメッセージ)]</strong>​ 項目内のリンクをクリックして、メッセージフロー図を表示します。
 <br>
<br>
メッセージフロー図からメッセージフローセクションを展開すると、メッセージフロー内の受信 ([Receive from Partners (パートナーから受信)]) エンドポイント、ソースメッセージ、DataWeave 変換マップ、送信先メッセージ種別、送信先エンドポイントに関する情報などの追加情報を参照できます。</p></td>
</tr>
</tbody>
</table>

## [](#アウトバウンドトランスミッションの詳細の表示)アウトバウンドトランスミッションの詳細の表示

アウトバウンドトランスミッションの詳細には、次の情報が含まれます。

- トランスミッションの状況 (緑のチェックマークは成功、赤の感嘆符は失敗)
- メッセージ ID
- トランスミッション ID
- ファイルが送信された日時
- 送信済みファイルに関連付けられた制御番号 (存在する場合)
- メッセージ種別 (​`mythical-po-ack-json: ORD-9892330`​ など)
- 送信 (\[Send to Partners (パートナーに送信)\]) エンドポイントの名前
- 送信済みファイルの名前
- トランスミッション内のメッセージ数

このトランスミッションが返信の場合、詳細には元の (再実行された) トランスミッションのトランスミッション ID も含まれます。

このトランスミッションが再実行された場合、詳細には最新の返信の日時も含まれます。

アウトバウンドトランスミッションに関する追加の情報を表示およびダウンロードするには、次のいずれかのアクションを実行します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">手順</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージが返信の場合に元のトランスミッションを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Original Transmission Id (元のトランスミッション ID)] 項目</strong>​内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信 ([Send to Partner (パートナーに送信)]) エンドポイントに関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[Endpoint (エンドポイント)]</strong>​ 項目内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスミッションペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[File (ファイル)]</strong>​ 項目内のリンクをクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バックエンドから受信したペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Source (送信元)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p><strong>[View Payload (ペイロードを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信元 ([Source at Host (ホストの送信元)]) エンドポイントに関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Source (送信元)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p><strong>[Received payload (受信済みペイロード)]</strong>​ セクション内のリンクをクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスミッションから変換した DataWeave マップを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Map (マップ)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p>このセクションのリンクをクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前、種別、識別子、制御番号など、メッセージ種別に関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージフローダイアグラムで ​<strong>[Message Type (メッセージ種別)]</strong>​ セクションを展開します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに送信されたペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Sent to (送信先)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p><strong>[Sent transmission (送信済みトランスミッション)]</strong>​ 項目で、​<strong>[View payload (ペイロードを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンド AS2 トランスミッションへの応答としてパートナーから受信した MDN を表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Sent to (送信先)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p><strong>[Received MDN (受信済み MDN)]</strong>​ 項目で、​<strong>[View payload (ペイロードを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーから受信した EDIFACT CONTRL または X12 997 肯定応答メッセージを表示する (存在する場合)。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Sent to (送信先)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p><strong>[Sent transmission (送信済みトランスミッション)]</strong>​ 項目で、​<strong>[View payload (ペイロードを表示)]</strong>​ をクリックします。</p>
</li>
<li>
<p>必要に応じて、ラップ文字を指定します。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在のトランスミッションが返信の場合に元のトランスミッションを表示する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p>メッセージフローダイアグラムで ​<strong>[Last replayed (最後の再実行)]</strong>​ セクションを展開します。</p>
</li>
<li>
<p>このセクションのリンクをクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [トランスミッションの再実行](https://docs.mulesoft.com/jp/partner-manager/latest/replay-transmissions)
- [インバウンドメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/inbound-message-flows)
- [アウトバウンドメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-flows)
- [EDI 肯定応答の調整](https://docs.mulesoft.com/jp/partner-manager/latest/edi-ack-reconciliation)
- [Anypoint Partner Manager のトラブルシューティング](https://docs.mulesoft.com/jp/partner-manager/latest/troubleshooting)