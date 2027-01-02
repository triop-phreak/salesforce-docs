---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f64d09f41d793a4efb3528f5cb2daf51ba71e50b714744c9e191e3fb912b99e
title: 個別メッセージの追跡
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/activity-message-tracking.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/activity-message-tracking
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 389e54fecd505862ff3ddf19a190c45b208c48a7dd7c9ec41b3498131df4c158
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# 個別メッセージの追跡

Anypoint Partner Manager のメッセージビューは、トランスミッション内の個別トランザクションを可視化します。メッセージビューを使用して、パートナーと仕入れ先の間でエクスチェンジされるメッセージを監視し、メッセージペイロードを表示して、個別のメッセージがどのように処理されてルーティングされるかを確認します。

メッセージビューには、トランザクションごとに 1 つのレコードが表示されます。たとえば、受信トランスミッションに 30 件のトランザクションが含まれていれば、メッセージビューには対応する 30 件のレコードが表示されます。

メッセージレコードには以下の情報が含まれます。

- ビジネスキーとメッセージ種別定義に含まれる他のカスタム属性
- 変換前と変換後のペイロード

次の場合には、Partner Manager はメッセージビューレコードを作成しません。

- インバウンドトランザクションが検証中に失敗し、トランザクションが完全に拒否された。
- インバウンドトランザクションが AS2 セキュリティの問題で失敗した。
- 異なる形式のソースペイロードの変換中にアウトバウンドトランザクションが失敗した。
- X12 または EDIFACT データの書き込み中にアウトバウンドトランザクションが失敗した。

個別のメッセージではなくトランスミッションを追跡する方法は、​[「トランスミッションの追跡」](https://docs.mulesoft.com/jp/partner-manager/latest/activity-tracking)​を参照してください。

## [](#メッセージを特定する)メッセージを特定する

メッセージを選択してその詳細を表示し、コンテンツを表示およびダウンロードします。

1. サイドバーで ​**\[Activity (アクティビティ)\]**​ を選択します。
2. デフォルト (​**\[Messages (メッセージ)\]**​) のままにします。
3. メッセージを検索します。
4. 必要に応じて、次の条件で検索結果を絞り込みます。
    
    - パートナー名
    - メッセージの方向
    - メッセージが送信された日付範囲
        
        最大で 1 週間分のメッセージを取得できます。
    - メッセージ処理状況 (​`Received`​ など)
    - 肯定応答の状況 (​`Overdue`​ など)
    - パートナーメッセージ種別 (​`X12 - 850`​ など)
    - ホストメッセージ種別 (​`JSON host-purchase-order`​ など)
    - メッセージ属性 (メッセージに関連付けられているメッセージ種別がカスタム属性を持つ場合)
    - メッセージの値
    - トランスミッション ID またはメッセージ ID
    
    Partner Manager は、検索条件と一致するメッセージのリストを、メッセージ受信日、メッセージ状況、メッセージ種別、パートナードキュメント ID、ビジネスキー、肯定応答状況などの関連情報と一緒に返します。
5. メッセージをクリックして、メッセージの追加情報を確認し、メッセージフローを表示します。

## [](#インバウンドメッセージの追加詳細の表示)インバウンドメッセージの追加詳細の表示

インバウンドメッセージの追加詳細には、次の情報が含まれます。

- メッセージ ID
- トランスミッション ID
- メッセージフロー名
- 機能肯定応答名 (存在する場合)
- メッセージ送信元に関する情報 (メッセージが送信元から受信された日時、パートナーメッセージ種別、エンドポイント名、ファイル名、対象プロトコルなど)
- メッセージに関連付けられた識別子と制御番号
- メッセージ送信先に関する情報 (メッセージが配信された日時、ホストメッセージ種別、送信先エンドポイント、プロトコル、送信先ファイル名など)

インバウンドメッセージに関する追加の情報を表示およびダウンロードするには、次のいずれかのアクションを実行します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージが含まれるトランスミッションを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Transmission Id (トランスミッション ID)]</strong>​ 項目内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信元 ([Receive from Partner (パートナーから受信)]) エンドポイントに関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Source (送信元)]</strong>​ セクションで、​<strong>[Source endpoint (送信元エンドポイント)]</strong>​ 項目内のリンクをクリックします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信先 ([Target at Host (ホストの送信先)]) エンドポイントに関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Target (送信先)]</strong>​ セクションで、​<strong>[Target endpoint (送信先エンドポイント)]</strong>​ 項目内のリンクをクリックします。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーから受信したペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Source (送信元)]</strong>​ セクションで、​<strong>[Source file (ソースファイル)]</strong>​ 項目内のリンクをクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">バックエンドに送信されたペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Target (送信先)]</strong>​ セクションで、​<strong>[Target file (送信先ファイル)]</strong>​ 項目内のリンクをクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">インバウンド AS2 トランスミッションに対してパートナーに送信された MDN メッセージを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックして、​<strong>[Transmission Flow (トランスミッションフロー)]</strong>​ セクションにアクセスします。</p>
</li>
<li>
<p><strong>[Sent MDN (送信済み MDN)]</strong>​ 項目で、​<strong>[View MDN (MDN を表示)]</strong>​ をクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに送信された EDIFACT CONTRL メッセージまたは X12 997 肯定応答メッセージを表示およびダウンロードする (存在する場合)。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックして、​<strong>[Transmission Flow (トランスミッションフロー)]</strong>​ セクションにアクセスします。</p>
</li>
<li>
<p><strong>[Processed message through message flows (メッセージフローを介して処理されたメッセージ)]</strong>​ セクションで ​<strong>[View Control (制御メッセージを表示)]</strong>​ または ​<strong>[View 997 (997 メッセージを表示)]</strong>​ をクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">送信済みメッセージのメッセージフローダイアグラムを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Processed message through message flows (メッセージフローを介して処理されたメッセージ)]</strong>​ 項目内のリンクをクリックします。
 <br>
<br>
メッセージフロー図セクションを展開して、受信 ([Receive from Partner (パートナーから受信)]) エンドポイント、送信元メッセージ、DataWeave マップ、送信先メッセージ種別、送信先 ([Target at Host (ホストの送信先)]) エンドポイントに関する情報などの追加情報を参照します。</p></td>
</tr>
</tbody>
</table>

## [](#アウトバウンドメッセージの詳細の表示)アウトバウンドメッセージの詳細の表示

アウトバウンドメッセージの詳細には、次の情報が含まれます。

- バックエンドからファイルが受信された日時
- 機能肯定応答 (存在する場合)
- 送信済みファイルの名前
- メッセージ送信元に関する情報 (送信元メッセージメッセージ種別、送信元エンドポイント名、送信元プロトコルなど)
- メッセージに関連付けられた識別子と制御番号
- メッセージ送信先に関する情報 (パートナーメッセージ種別、メッセージがパートナーに送信された日時、送信先ファイル名、送信先エンドポイント名など)

アウトバウンドメッセージに関する追加の情報を表示およびダウンロードするには、次のいずれかのアクションを実行します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに送信されたペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックします。</p>
</li>
<li>
<p><strong>[File (ファイル)]</strong>​ 項目内のリンクをクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Source (送信元)]</strong>​ セクションで、​<strong>[Source endpoint (送信元エンドポイント)]</strong>​ 項目内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">バックエンドから受信したペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Source (送信元)]</strong>​ セクションで、​<strong>[Source file (ソースファイル)]</strong>​ 項目内のリンクをクリックします。</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">送信 ([Send to Partner (パートナーに送信)]) エンドポイントに関する情報を表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Target (送信先)]</strong>​ セクションで、​<strong>[Target endpoint (送信先エンドポイント)]</strong>​ 項目内のリンクをクリックします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーに送信されたペイロードを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Target (送信先)]</strong>​ セクションで、​<strong>[Target file (送信先ファイル)]</strong>​ 項目内のリンクをクリックします。</p>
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
<p><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックして、メッセージフロー図にアクセスします。</p>
</li>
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
<p><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックして、メッセージフロー図にアクセスします。</p>
</li>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスミッションから変換した DataWeave マップを表示およびダウンロードする。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="olist arabic">
<ol class="arabic">
<li>
<p><strong>[Summary (概要)]</strong>​ セクションで、​<strong>[Transmission details (トランスミッション詳細)]</strong>​ 項目内のリンクをクリックして、メッセージフロー図にアクセスします。</p>
</li>
<li>
<p><strong>[Map (マップ)]</strong>​ セクションをクリックして展開します。</p>
</li>
<li>
<p>このセクションのリンクをクリックします。</p>
</li>
<li>
<p><strong>[Download (ダウンロード)]</strong>​ をクリックします。</p>
</li>
</ol>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [インバウンドメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/inbound-message-flows)
- [アウトバウンドメッセージフロー](https://docs.mulesoft.com/jp/partner-manager/latest/outbound-message-flows)
- [EDI 肯定応答の調整](https://docs.mulesoft.com/jp/partner-manager/latest/edi-ack-reconciliation)
- [Anypoint Partner Manager のトラブルシューティング](https://docs.mulesoft.com/jp/partner-manager/latest/troubleshooting)