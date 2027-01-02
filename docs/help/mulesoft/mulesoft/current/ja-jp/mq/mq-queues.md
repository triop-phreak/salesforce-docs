---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7bffc48a72cb5f9e6aefee42ab6e7ad553b7bc996dfeb23703db724c2cbe0e0c
title: キューの設定と使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-queues.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-queues
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2f16a736cd3c749148db58e3cffcbcafe31f6f6a0ec438abdc0340cce6e74d72
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# キューの設定と使用

_キュー_​はメッセージの一時ストレージ領域です。Anypoint Platform では、キュー、FIFO キュー、デッドレターキューを作成できます。Anypoint Studio でキューとの間でメッセージを送受信することもできます。

Anypoint MQ を使用して、2 種類のキューを作成できます。

- 標準キュー
    
    これらのキューでは特定のメッセージ順序は保証されません。メッセージをすばやく配信する必要があるアプリケーションでは、標準キューが最適です。
    
    Anypoint MQ では、標準キューごとに最大 120,000 個のインフライトメッセージがサポートされます。
    
    標準キューでは、「少なくとも 1 回 (at least once)」のメッセージ配信の信頼性があります。 高度に分散されたアーキテクチャにより、Anypoint MQ はメッセージを複数回配信することがあります。
- FIFO (先入れ先出し) キュー
    
    これらのキューではメッセージが順番に到着します。メッセージの厳密な順序と、正確に 1 回 (exactly once) の配信を必要とし、メッセージの配信速度があまり重要でないアプリケーションでは FIFO キューが最適です。「​[FIFO キュー](#fifoqueues)​」を参照してください。
    
    Anypoint MQ では、FIFO キューのメッセージグループごとに最大 10 個のインフライトメッセージがサポートされます。 Anypoint MQ では、FIFO キュー内のメッセージグループ数は制限されません。
    
    FIFO キューでは、「正確に 1 回 (exactly once)」のメッセージ配信の信頼性があります。 Anypoint MQ は、各メッセージを 1 つのコンシューマーにのみ配信します。

標準キューまたは FIFO キュー種別をデッドレターキュー (DLQ) として割り当てることができます。「​[デッドレターキュー](#デッドレターキュー)​」を参照してください。

標準キューは、​[_メッセージエクスチェンジ_](https://docs.mulesoft.com/jp/mq/mq-exchanges)​にバインドできます。これにより、メッセージを複数のキューに送信できます。

**\[Destinations (宛先)\]**​ ページでは、キューを種別で絞り込むことができます。

![\[Destinations (宛先)\] ページでの絞り込み](_images/mq-filters.png)

## [](#始める前に)始める前に

Anypoint MQ を使用する前に、環境を作成してユーザーに Anypoint MQ アクセス権限を付与する必要があります。 [環境およびアクセス権限の設定](https://docs.mulesoft.com/jp/mq/mq-access-management)を参照してください。

## [](#キューの作成)キューの作成

標準キューまたは FIFO キューを作成する手順は、次のとおりです。

1. Anypoint Platform にログインし、ナビゲーションメニューで ​**\[MQ\]**​ をクリックします。
2. **\[Destinations (宛先)\]**​ をクリックします。
3. **\[Add (追加)\]**​ アイコンをクリックして、メニューを表示します。
    
    ![\[追加\] アイコン](_images/mq-blue-create.png)
4. **\[Queue (キュー)\]**​ または ​**\[FIFO Queue (FIFO キュー)\]**​ を選択します。
    
    **\[Exchange (エクスチェンジ)\]**​ については、​[「メッセージエクスチェンジの設定」](https://docs.mulesoft.com/jp/mq/mq-exchanges)​を参照してください。
5. **\[Create Queue (キューを作成)\]**​ または ​**\[Create FIFO Queue (FIFO キューを作成)\]**​ の項目を入力します。
    
    ![\[Create Queue (キューを作成)\] ポップアップダイアログボックス](_images/mq-create-queues.png)
    
    - **ID**​: キュー名を指定します。
        
        キュー名には最大 127 文字の英数字 (a-z, A-Z、0-9) と句読点 (. -) 文字を含めることができます。スペースやその他の文字を含めることはできません。
    - **Message TTL (メッセージ TTL)**​ (存続期間): 未処理のメッセージが削除される前に保持される時間を指定します。
        
        メッセージの最大 TTL は 2 週間です。
        
        キューのメッセージ TTL を変更すると、新しい TTL 値がキュー内のすべてのメッセージとキューに追加されるすべての新しいメッセージに適用されます。
    - **Default Acknowledgment Timeout (デフォルトの肯定応答タイムアウト)**​: サーバー障害が発生してメッセージが肯定応答されない場合にメッセージをキューに戻すまでの待機期間を指定します。
        
        メッセージをロックすると、ロックされている間、他のアプリケーションはメッセージを使用できなくなりますが、他のメッセージの読み取りがブロックされることはありません。
        
        最大肯定応答タイムアウトは 12 時間です。
    - **Assign Default Delivery Delay (デフォルトの配信遅延を割り当て)**​: キューに送信されるメッセージの配信遅延期間を指定します。
        
        メッセージの最小配信遅延は 0 秒です。最大は 15 分です。メッセージの送信時にデフォルトの配信遅延を上書きできます。​[「遅延キュー」](https://docs.mulesoft.com/jp/mq/#delay_queues)​を参照してください。
    - **Encryption (暗号化)**​: キュー内のすべてのメッセージを暗号化します。
        
        [「暗号化されたキュー」](https://docs.mulesoft.com/jp/mq/#encrypt_queue)​を参照してください。
    - **Assign a Dead Letter Queue (デッドレターキューの割り当て)**​:DLQ を割り当てます。
        
        DLQ は、配信不能メッセージの送信先としてすでに作成されているキューです。「​[デッドレターキュー](#デッドレターキュー)​」を参照してください。
6. **\[Create Queue (キューを作成)\]**​ をクリックします。
    
    Anypoint MQ では、​**\[Destinations (宛先)\]**​ ページにキューが作成されます。
    
    ![新しいキューの種別、ID、詳細の表示ラベルが表示されている \[Destinations (宛先)\] ページ](_images/mq-queue-details.png)
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>キュー種別では、キューの詳細ペインを表示します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>キュー ID では、​<strong>[Queue Settings (キュー設定)]</strong>​ ページを表示します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>キューの詳細の表示ラベルでは、​<strong>[Queue Settings (キュー設定)]</strong>​ ページを表示します。</td></tr></tbody></table>

## [](#send-message-to-queue)キューへのメッセージの送信

メッセージのコンテンツには、テキスト、CSV (カンマ区切り値)、または JSON を使用できます。 メッセージの最大サイズは 10 MB です。

ペイロードにテキスト以外の形式 (CSV、HTML、JSON、XML など) が含まれる場合、Anypoint MQ では送信前にその形式が文字列に変換されるため、ペイロードサイズが増加します。 この変換により、ペイロードが最大ペイロードサイズの 10 MB を超えて、​`Payload too large`​ エラーが発生する場合があります。

キューにテキストメッセージを送信する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー ID をクリックします。
3. **\[Message Sender (メッセージ送信者)\]**​ ナビゲーションメニューをクリックします。
    
    ![\[Message Sender (メッセージ送信者)\] ナビゲーションメニュー](_images/mq-message-sender-page.png)
    
    - **Type (型)**​: **\[Text (テキスト)\]**​、​**\[CSV\]**​、​**\[JSON\]**​。
        
        [「CSV メッセージをキューに送信する」](#send-a-csv-message-to-a-queue)​および​[「JSON メッセージをキューに送信する」](#send-a-json-message-to-a-queue)​も参照してください。
    - **Payload (ペイロード)**​: `Hello Mules!`​ などのメッセージペイロードテキストが含まれます。
    - **Delivery Delay (配信遅延)**​ (標準キューのみ): メッセージ配信の遅延時間を示します (省略可能)。
        
        標準キューで ​**\[Assign Default Delivery Delay (デフォルトの配信遅延を割り当て)\]**​ を指定している場合、デフォルトの配信遅延が表示されます。このメッセージのその値を上書きしたり、配信遅延のないキューのメッセージの配信遅延を設定したりできます。
        
        FIFO キューの個々のメッセージでは、遅延配信はサポートされません。
        
        [「メッセージの遅延配信」](https://docs.mulesoft.com/jp/mq/#delay_messages)​を参照してください。
    - **Message Group ID (メッセージグループ ID)**​ (FIFO キューのみ): メッセージが属するグループを指定します。
        
        アプリケーションのメッセージ順序を保持するには、メッセージを送信する各アプリケーションのメッセージグループを作成できます。
        
        ![\[Message Sender (メッセージ送信者)\] ページの FIFO キューの \[Message Group ID (メッセージグループ ID)\] 項目](_images/mq-fifo-msg-groups.png)
        
        メッセージグループ ID には最大 128 文字の英数字 (a-z、A-Z、0-9) および句読点 (! " # $ % & ' ( ) \* + , - . / : ; < = > ? @ \[ \] \\ ^ \_ \` { } \\| ~) を含めることができます。
        
        「​[FIFO キューとメッセージグループ](#fifo-queues-msg-groups)​」を参照してください。
    - **Add User Properties (ユーザープロパティを追加)**​: メッセージと共に送信するユーザープロパティを設定します。
        
        **\[Add User Properties (ユーザープロパティを追加)\]**​ を切り替えて、送信するプロパティの名前と値のペアを指定し、​**\[Add Property (プロパティを追加)\]**​ をクリックします。
        
        ![\[Message Sender (メッセージ送信者)\] ページの \[Add User Properties (ユーザープロパティを追加)\] 切り替え](_images/mq-tutorial-message-sender-user-props.png)
        
        **\[Message Sender (メッセージ送信者)\]**​ ページには、追加された文字列プロパティが青で表示され、数値プロパティがグレーで表示されます。
4. **\[Send (送信)\]**​ をクリックします。

## [](#キュー内のメッセージ数を表示する)キュー内のメッセージ数を表示する

メッセージがキューに到着したことを確認するには、\[Destinations (宛先)\] ページからキュー内のメッセージ数を確認します。

キュー内のメッセージ数を確認する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー種別をクリックすると、キュー内のメッセージ数を含めその詳細が表示されます。
    
    ![詳細ペインのキュー内のメッセージ数](/mulesoft/current/ja-jp/mq/_images/mq-msgs-in-queue.png)

## [](#キューからのメッセージの取得)キューからのメッセージの取得

到着したメッセージを確認するには、キューからメッセージを取得します。

キューからメッセージを取得する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー ID をクリックします。
3. **\[Message Browser (メッセージブラウザー)\]**​ ナビゲーションメニューをクリックします。
    
    ![\[Message Browser (メッセージブラウザー)\] ナビゲーションメニュー](_images/mq-tutorial-get-messages.png)
4. 取得するメッセージの数 (1 ～ 500) とポーリングする時間 (1 ～ 3600 秒) を指定します。
    
    指定された数値は、取得するメッセージの最小数になります。
    
    FIFO キューでは、取得できるメッセージ数がメッセージブラウザー UI によって 10 件に制限されます。
5. FIFO キューからメッセージを取得する場合、注意事項を確認するチェックボックスをオンにします。注意事項には、ブラウザーでメッセージを表示すると、キューの他のコンシューマーがキュー内のメッセージにアクセスできなくなる可能性があることが示されています。
    
    ![FIFO キューからメッセージを取得する場合の同意チェックボックス](/mulesoft/current/ja-jp/mq/_images/mq-fifo-msg-browser.png)
6. **\[Get Messages (メッセージを取得)\]**​ をクリックします。
7. メッセージ行をクリックして、メッセージペイロードを詳細ペインに表示します。
    
    ![選択されたメッセージ行、詳細ペインのペイロード、\[Return Messages (メッセージを返す)\] アイコン、\[Delete (削除)\] アイコン、\[Full Screen (全画面)\] アイコン、詳細ペインを閉じるアイコン](_images/mq-msg-browser-payload-details.png)
    
    <table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td>メッセージを選択します。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>詳細ペインのメッセージペイロード。</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><strong>[Return Messages (メッセージを戻す)]</strong>​ アイコンでは、すべてのメッセージをキューに戻します (たとえば、他のアプリケーションでこのメッセージを読み取ることができます)。
<div class="paragraph">
<p>メッセージをキューに戻すことは、否定応答操作 (NACK) です。メッセージは変更されません。ただし、キューの作成時に設定した TTL の値によって、Anypoint MQ でメッセージが削除されるまでメッセージを使用できる期間が決まります。</p>
</div>
<div class="paragraph">
<p><strong>[Message Browser (メッセージブラウザー)]</strong>​ ページを離れると、メッセージはキューに自動的に戻ります。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td><strong>[Delete (削除)]</strong>​ アイコン。
<div class="paragraph">
<p>メッセージを削除することは、肯定応答操作 (ACK) です。ACK メッセージが Anypoint MQ でどのように処理されるのかについては、​<a href="https://docs.mulesoft.com/jp/anypoint-mq-connector/latest/anypoint-mq-ack" class="xref page">「ACK 操作と NACK 操作」</a>​を参照してください。</p>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="5"></i><b>5</b></td>
<td><strong>[Full Screen (全画面)]</strong>​ アイコンでは、個別のウィンドウにメッセージペイロードを表示します。</td>
</tr>
<tr>
<td><i class="conum" data-value="6"></i><b>6</b></td>
<td><strong>[Close (閉じる)]</strong>​ アイコンでは、詳細ペインを閉じます。
<div class="paragraph">
<p>メッセージを削除したときに [Message Browser (メッセージブラウザー)] に ​<code>Message cannot be deleted</code>​ が表示される場合は、メッセージ存続期間 (TTL) の期限が切れています。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
1 MB を超えるペイロードは [Message Browser (メッセージブラウザー)] には表示されません。
このペイロードは Anypoint Broker API で取得できます。
<a href="https://docs.mulesoft.com/jp/mq/mq-apis#retrieve-message-api" class="xref page">「メッセージの取得」</a>​を参照してください。
</td>
</tr>
</tbody></table>
</div>
<div class="paragraph">
<p><strong>[Message Sender (メッセージ送信者)]</strong>​ で、または Anypoint MQ Connector の Publish 操作の一部として設定されたユーザープロパティは、メッセージの詳細ペインに表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/mq/_images/mq-msg-browser-user-props.png" alt="[Message Browser (メッセージブラウザー)] 詳細ペインの [User Properties (ユーザープロパティ)]">
</div>
</div></td>
</tr>
</tbody></table>

## [](#csv-メッセージをキューに送信する)CSV メッセージをキューに送信する

キューに CSV メッセージを送信する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー ID をクリックします。
3. **\[Message Sender (メッセージ送信者)\]**​ ナビゲーションメニューをクリックします。
    
    ![\[Message Sender (メッセージ送信者)\] ページ](_images/mq-message-sender-csv.png)
4. **\[Type (種別)\]**​ を ​**\[CSV\]**​ に設定します。
5. **\[Payload (ペイロード)\]**​ 項目に次のテキストを入力します。
    
    "dog",
    "fish",
    "parrot"
    
    **\[Delivery Delay (配信遅延)\]**​ (標準キューのみ) や ​**\[Message Group ID (メッセージグループ ID)\]**​ (FIFO キューのみ) については、​[\[キューへのメッセージの送信\]](#キューへのメッセージの送信)​を参照してください。
6. **\[Send (送信)\]**​ をクリックします。
7. **\[Message Browser (メッセージブラウザー)\]**​、​**\[Get Messages (メッセージを取得)\]**​ の順にクリックします。
8. メッセージ行をクリックして、メッセージペイロードを詳細ペインに表示します。
    
    ![CSV ペイロード、\[Full Screen (全画面)\] アイコン、詳細ペインを閉じるアイコン](_images/mq-msg-browser-payload-details-csv.png)
    
    <table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><strong>[Full Screen (全画面)]</strong>​ アイコンでは、個別のウィンドウにメッセージペイロードを表示します。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><strong>[Close (閉じる)]</strong>​ アイコンでは、詳細ペインを閉じます。
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
1 MB を超えるペイロードは [Message Browser (メッセージブラウザー)] には表示されません。
このペイロードは Anypoint Broker API で取得できます。
<a href="https://docs.mulesoft.com/jp/mq/mq-apis#retrieve-message-api" class="xref page">「メッセージの取得」</a>​を参照してください。
</td>
</tr>
</tbody></table>
</div></td>
</tr>
</tbody></table>

## [](#json-メッセージをキューに送信する)JSON メッセージをキューに送信する

キューに JSON メッセージを送信する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー ID をクリックします。
3. **\[Message Sender (メッセージ送信者)\]**​ ナビゲーションメニューをクリックします。
    
    ![\[Message Sender (メッセージ送信者)\] ページ](_images/mq-message-sender-json.png)
4. **\[Type (種別)\]**​ を ​**\[JSON\]**​ に設定します。
5. **\[Payload (ペイロード)\]**​ 項目に次のテキストを入力します。
    
    ```json
    {
      "animal that walks": "dog",
      "animal that swims": "fish",
      "animal that flies": "parrot"
    }
    ```
    
    **\[Delivery Delay (配信遅延)\]**​ (標準キューのみ) や ​**\[Message Group ID (メッセージグループ ID)\]**​ (FIFO キューのみ) については、​[\[キューへのメッセージの送信\]](#キューへのメッセージの送信)​を参照してください。
6. **\[Send (送信)\]**​ をクリックします。
7. **\[Message Browser (メッセージブラウザー)\]**​、​**\[Get Messages (メッセージを取得)\]**​ の順にクリックします。
8. メッセージ行をクリックして、メッセージペイロードを詳細ペインに表示します。
    
    ![JSON ペイロード、\[Full Screen (全画面)\] アイコン、詳細ペインを閉じるアイコン](_images/mq-msg-browser-payload-details-json.png)
    
    <table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><strong>[Full Screen (全画面)]</strong>​ アイコンでは、個別のウィンドウにメッセージペイロードを表示します。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><strong>[Close (閉じる)]</strong>​ アイコンでは、詳細ペインを閉じます。
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
1 MB を超えるペイロードは [Message Browser (メッセージブラウザー)] には表示されません。
このペイロードは Anypoint Broker API で取得できます。
<a href="https://docs.mulesoft.com/jp/mq/mq-apis#retrieve-message-api" class="xref page">「メッセージの取得」</a>​を参照してください。
</td>
</tr>
</tbody></table>
</div></td>
</tr>
</tbody></table>

## [](#キューからのメッセージのパージ)キューからのメッセージのパージ

キュー内のすべてのメッセージをパージする手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー種別をクリックしてその詳細を表示します。
3. 詳細ペインで ​**\[Purge Messages (メッセージをパージ)\]**​ アイコンをクリックします。
    
    ![\[Purge Messages (メッセージをパージ)\] アイコン](_images/mq-purge-msgs-icon.png)
4. **\[Purge Messages (メッセージをパージ)\]**​ 確認ボックスで、チェックボックスをオンにして ​**\[Delete Messages (メッセージを削除)\]**​ をクリックし、キュー内のすべてのメッセージをパージすることを確認します。
    
    ![キューからメッセージをパージする場合の同意チェックボックス](/mulesoft/current/ja-jp/mq/_images/mq-purge-msgs-confirm.png)

## [](#キューの設定を変更する)キューの設定を変更する

既存のキューの設定を変更すると、新しいメッセージにのみ影響します。 新しい値は、すでにキューにあるメッセージには適用されません。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー ID をクリックして、​**\[Queue Settings (キュー設定)\]**​ ページを表示します。
    
    ![\[Queue Settings (キュー設定)\] ページ](_images/mq-queue-settings.png)
3. キュー設定を変更し、​**\[Save Changes (変更を保存)\]**​ をクリックします。

## [](#キューを削除する)キューを削除する

必要なくなったキューは削除できます。削除されたキューのインフライトメッセージは失われます。削除されたキューは復元できません。

キューを削除する手順は、次のとおりです。

1. **\[Anypoint Platform\]**​ > ​**\[MQ\]**​ > ​**\[Destinations (宛先)\]**​ を選択します。
2. キュー種別をクリックしてその詳細を表示します。
3. 詳細ペインで ​**\[Delete (削除)\]**​ アイコンをクリックします。
    
    ![\[削除\] アイコン](_images/mq-delete-queue-icon.png)
4. **\[Delete Queue (キューを削除)\]**​ 確認ボックスで、チェックボックスをオンにして ​**\[Delete Queue (キューを削除)\]**​ をクリックし、キューを削除することを確認します。
    
    ![キューを削除する場合の同意チェックボックス](/mulesoft/current/ja-jp/mq/_images/mq-delete-queue-confirm.png)
    
    キューの削除またはパージにかかる時間は約 1 分です。この間、影響を受けるキューの状況は更新できません。

## [](#fifoqueues)FIFO キュー

メッセージの順序を厳密に保持および適用する必要があるアプリケーションの場合、Anypoint MQ は先入れ先出し (FIFO) 処理を提供し、メッセージの順序付けができるようにします。FIFO キューを使用した場合、Anypoint MQ は、キューに入れられたメッセージの順序と同じ順序でメッセージを取得します。

利点

FIFO キュー:

- FIFO キュー内のすべてのメッセージの配信遅延がサポートされます。
    
    FIFO キューの配信遅延設定を変更すると、Anypoint MQ により変更がキュー内のすべてのメッセージに遡って適用されます。
    
    Anypoint MQ では、FIFO キュー内の個々のメッセージの遅延配信はサポートされません。
- 複数の ​[メッセージグループ](#fifo-queues-msg-groups)​がサポートされます。
- 暗号化が提供されます。
    
    FIFO キューを暗号化しても、コンシュームされるメッセージの順序やコンテンツには影響しません。
- デッドレターキュー (DLQ) を割り当てることができます。 ただし、この場合、Anypoint MQ ではメッセージの厳密な順序を保証できません。
    
    FIFO キューでの DLQ の使用についての詳細は、​[デッドレターキューおよび FIFO キュー](#fifo-and-dlq)​ を参照してください。

制限事項

- FIFO キューは 300 TPS (トランザクション/秒) に制限されます。
    
    ただし、API を使用して読み書き操作ごとに 10 個のメッセージ (最大) を一括処理した場合、FIFO キューは最大 3,000 TPS をサポートできます。
    
    失敗した要求は TPS に含まれます。
- FIFO キューをメッセージエクスチェンジにバインドすることはできません。
- 一部の設定では、Subscriber 操作で IMMEDIATE 肯定応答モードを使用していると、FIFO キューでメッセージが順序どおりに処理されません。
- FIFO キューで ​`prefetch`​ モードを使用する前に、​[「FIFO Queues and Prefetch Mode (FIFO キューと Prefetch モード)」](https://docs.mulesoft.com/jp/anypoint-mq-connector/latest/anypoint-mq-listener#fifo-and-prefetch)​を参照してください。

FIFO キューを作成するには、​[キューの作成](#キューの作成)​を参照してください。キューが FIFO なのか、標準 (FIFO 以外) なのかを判断するには、その詳細を確認します。

Anypoint MQ および FIFO キューが使用できるリージョンについては、​[「Anypoint MQ FAQ」](https://docs.mulesoft.com/jp/mq/mq-faq#regions)​を参照してください。

Admin API を使用した FIFO キューの作成については、​[「Create a FIFO Queue Using the Admin API (Admin API を使用した FIFO キューの作成)」](https://docs.mulesoft.com/jp/mq/mq-apis#fifo-queue-api)​を参照してください。

### [](#fifo-queues-msg-groups)FIFO キューとメッセージグループ

メッセージグループを使用すると、複数のコンシューマーが FIFO キュー内のメッセージにアクセスできます。 一度に 1 つのコンシューマーのみがメッセージグループのメッセージにアクセスできます。 コンシューマーがメッセージグループにアクセスしている場合、他のコンシューマーは FIFO キュー内の他のメッセージグループを使用できるため、FIFO キューがブロックされる可能性が低くなります。

Anypoint MQ では、FIFO キュー内のメッセージグループ数は制限されません。

FIFO キューは、メッセージグループのメッセージを追加された順序で 1 つずつ処理します。 キューに複数のメッセージグループ ID がある場合は、同じメッセージグループ ID を持つメッセージをできる限り多く返します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">FIFO キューでは、メッセージグループ ID でメッセージを取得することはできません。</td></tr></tbody></table>

メッセージグループ ID に関連付けられていないメッセージは、デフォルトのメッセージグループに割り当てられます。順序付けられたメッセージの 1 つのグループが必要な場合、FIFO キューに送信されるメッセージに同じメッセージグループ ID を指定します。

メッセージグループ内ではメッセージの順序が維持されますが、異なるメッセージグループ間では維持されません。 複数のアプリケーションが同じメッセージグループ ID に関連付けられているメッセージを FIFO キューに送信すると、メッセージは到着した順序で保存されます。 アプリケーションのメッセージ順序を保持するには、各アプリケーションが特定のメッセージグループ ID を使用してメッセージを送信するようにします。

#### [](#メッセージグループ内のメッセージを順番に処理)メッセージグループ内のメッセージを順番に処理

メッセージグループ内のメッセージが肯定応答されない場合、そのメッセージはキューに戻され、Anypoint MQ はグループ内の次のメッセージの処理を続行します。 グループ内のメッセージが前のメッセージに依存している場合、この動作は望ましくない可能性があります。

FIFO キューがメッセージを順番に処理するようにする手順は、次のとおりです。

1. フローの ​`maxConcurrency`​ の値を ​`1`​ に設定します。これにより、フローは要求を個別に処理します。
2. `subscriber-type`​ を ​`polling`​ に設定します。これにより、メッセージのコンシュームが制御されます。
3. `fetchSize`​ の値を ​`1`​ に設定します。これにより、1 つのメッセージのみがバッファされるようになります。

```xml
...
<flow name="myFlow" doc:id="doc_ID" maxConcurrency="1">
  <anypoint-mq:subscriber doc:name="Subscriber" doc:id="doc_ID" config-ref="Anypoint_MQ_Config" destination="myQueue">
    <anypoint-mq:subscriber-type >
      <anypoint-mq:polling fetchSize="1" >
...
```

#### [](#メッセージグループを使用してメッセージを並行処理)メッセージグループを使用してメッセージを並行処理

Anypoint MQ では、メッセージグループ内のメッセージの相対的な順序を維持しながら、さまざまなメッセージグループのメッセージが自動的に並行処理されます。

メッセージグループ内のメッセージを並行処理し、グループ内のメッセージの順序を維持するには、アプリケーション内で複数の Subscriber フローを設定し、各フローの ​`maxConcurrency`​ の値を ​`1`​ に設定します。

#### [](#メッセージグループ-id-をメッセージに割り当てる)メッセージグループ ID をメッセージに割り当てる

メッセージグループ ID をメッセージに割り当てる手順は、次のとおりです。

1. [メッセージをキューに送信します](#キューへのメッセージの送信)​。
2. **\[Message Sender (メッセージ送信者)\]**​ ページで、メッセージが属するメッセージグループを指定します。
    
    ![\[Message Sender (メッセージ送信者)\] ページの FIFO キューの \[Message Group ID (メッセージグループ ID)\] 項目](_images/mq-fifo-msg-groups.png)

#### [](#メッセージが属するメッセージグループを特定する)メッセージが属するメッセージグループを特定する

メッセージが属するメッセージグループを確認する手順は、次のとおりです。

1. [キューからメッセージを取得します](#キューからのメッセージの取得)​。
2. **\[Message Browser (メッセージブラウザー)\]**​ ページで、メッセージの詳細ペインを確認します。
    
    ![メッセージの詳細ペインの \[Message Group ID (メッセージグループ ID)\] の値](_images/mq-fifo-msg-group-id.png)

### [](#fifo-の正確に-1-回の配信)FIFO の正確に 1 回の配信

メッセージを正確に 1 回処理する必要があるアプリケーションの場合 (トランザクション型のユースケースで使用するアプリケーションなど)、FIFO キューを使用すると、メッセージを正確に 1 回だけ配信できます。

FIFO キューでは、メッセージの重複を排除できます。同じメッセージ ID が含まれる FIFO キューに複数のメッセージを送信した場合、最初に到着したメッセージが有効なメッセージとして保持されます。以降のメッセージが 5 分の重複排除間隔内に到着した場合は重複とみなされ、破棄されます。たとえば、キューに ID が ​`12345`​ のメッセージが到着したら、それから 5 分間、FIFO キューは ID が ​`12345`​ のメッセージをすべて破棄します。

正確に 1 回だけ配信する必要があるアプリケーションを Anypoint Studio で構築する場合、次のいずれかの操作を実行できます。

- Anypoint MQ Connector のパブリッシャー設定でメッセージ ID を設定する。
- Anypoint MQ でキューに送信されるメッセージごとに一意のメッセージ ID を自動生成できるようにする (デフォルト)。

## [](#デッドレターキュー)デッドレターキュー

Anypoint MQ では、配信されないメッセージがデッドレターキュー (DLQ) と呼ばれるキューに送信されます。その後、DLQ に送信されたメッセージを分析し、そのメッセージが配信されなかった理由を特定できます。

DLQ は、未配信のメッセージのみを受信するという点を除き、基本的に他のキューと同じです。キューの作成時に存続期間 (TTL) の値、暗号化、配信遅延を指定できます。

少なくとも 2 つのキューを設定する必要があり、そのいずれかを DLQ として割り当てる必要があります。両方のキューで次の要件を満たしている必要があります。

- 同じ種別 (標準または FIFO) である
- 同じ地理的​[リージョン](https://docs.mulesoft.com/jp/mq/mq-faq#regions)​に存在する
- 同じ環境に存在し、同じ Anypoint Platform アカウントによって所有されている。

### [](#fifo-and-dlq)デッドレターキューおよび FIFO キュー

DLQ も FIFO キューであれば、DLQ を FIFO キューに割り当てることができます。

ただし、FIFO キューで DLQ を使用する場合、Anypoint MQ では、メッセージグループ内のメッセージが順序どおりに処理されることを保証できません。 メッセージが DLQ に送信されると、メッセージは FIFO キューに存在しなくなります。 Anypoint MQ では後続のメッセージが処理され、メッセージの順序は保持されません。

このため、アプリケーションでメッセージの順序を厳密に保持および適用する必要がある場合、DLQ を FIFO キューに割り当てないでください。

### [](#encryption-暗号化)Encryption (暗号化)

DLQ に送信される配信不能メッセージは、DLQ の暗号化設定に関係なく、ソースキューに設定された暗号化を使用します。クライアントによって DLQ に直接送信されるメッセージは、DLQ の暗号化設定を使用します。組織のポリシーとしてすべてのメッセージを暗号化する場合、すべてのキューの暗号化を設定する必要があります。

### [](#請求と最大配信数)請求と最大配信数

DLQ に送信されたメッセージが、別のキューからの配信不能なメッセージの場合、そのメッセージは、請求可能な API 要求に課金されません。 ただし、クライアントが DLQ にメッセージを直接送信した場合、そのメッセージは課金されます。

キューにデッドレターキューが割り当てられている場合、次のようになります。

- Anypoint MQ ​**メッセージブラウザー**​を使用してソースキューのメッセージを表示することは、最大配信数に含まれます。
- メッセージを表示してキューに戻すことは NACK 操作として認識され、失敗した配信の試みとみなされます。
- **メッセージブラウザー**​でメッセージを削除すると、そのメッセージは最大配信数に含まれませんが、メッセージは失われます。

### [](#dlq-へのメッセージの送信方法)DLQ へのメッセージの送信方法

次のフローチャートは、メッセージが DLQ にどのように送信されるかを示しています。

![フローチャート](/mulesoft/current/ja-jp/mq/_images/mq-dlq-flowchart.png)

### [](#キューへの-dlq-の割り当て)キューへの DLQ の割り当て

種別、リージョン、環境が同じであれば、任意のキューを別のキューの DLQ として割り当てることができます。

- FIFO DLQ へのメッセージは FIFO キューから送信される必要があります。
- 標準 DLQ へのメッセージは標準キューから送信される必要があります。
    
    「​[FIFO キュー](#fifoqueues)​」を参照してください。

DLQ をキューに割り当てる手順は、次のとおりです。

1. [キューを作成します](#キューの作成)​。
2. **\[Assign a Dead Letter Queue (デッドレターキューの割り当て)\]**​ を ​**\[On (オン)\]**​ に切り替えます。
    
    次の追加項目が表示されます。
    
    ![\[Create Queue (キューを作成)\] ページの DLQ 項目](_images/mq-create-q-dlq.png)
    
    - **Dead Letter Queue Name (デッドレターキュー名)**​
        
        以前に作成したキューの名前をドロップダウンリストから選択します。
    - **\[Delivery attempts before reroute (再転送前の配信の試行回数)\]**​
        
        メッセージを設定済みの DLQ に再転送するまで Anypoint MQ でキュー内のメッセージの配信を何回試行するかを必要に応じて指定します。 指定しない場合、デフォルト値の 10 回になります。 この範囲は 1 ～ 1000 です。
        
        <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このプロパティは、Anypoint MQ Connector の ​<strong>[Redelivery (再配信)]</strong>​ タブの ​<strong>[Max Redelivery Count (最大差異配信数)]</strong>​ には関連しません。
<code>maxRedeliveryCount</code>​ は、メッセージがフローに配信できなかった場合に、​<code>MULE:REDELIVERY_EXHAUSTED</code>​ 例外を生成してフローが受信データを処理しないようにするまでの再配信の最大試行回数を指定します。
メッセージを DLQ に移動することによってアプリケーションが例外を処理するように設定できます。</p>
</div>
<div class="paragraph">
<p><code>maxRedeliveryCount</code>​ の詳細は、<a href="https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy" class="xref page">Configure a Redelivery Policy</a>を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#dlq-からのメッセージの回復)DLQ からのメッセージの回復

REST API を使用してキューからメッセージを取得し、そのメッセージを新しいキューに書き込んで、DLQ からメッセージを回復できます。​[「Anypoint MQ Admin API」](https://docs.mulesoft.com/jp/mq/mq-apis#mqadminapi)​を参照してください。

### [](#キューが-dlq-かどうかの判断)キューが DLQ かどうかの判断

キューが DLQ かどうかを判断するには、その詳細を確認します。

![詳細ペインの DLQ の状況](/mulesoft/current/ja-jp/mq/_images/mq-queue-view-dlq.png)

各キューの詳細は、Get Queue REST エンドポイントを使用して REST 管理 API により参照することもできます。

```json
{
 "encrypted": false,
 "type": "queue",
 "queueId": "my-dlq-1",
 "deadLetterSources": [
   "my-queue-4",
   "my-dls-1"
 ],
 "defaultTtl": 2000000,
 "defaultLockTtl": 2000000
}
```

DLQ が設定されている場合、返されるエンティティに ​`deadLetterSources`​ 項目が含まれます。

詳細は、​[「Anypoint MQ Admin API」](https://docs.mulesoft.com/jp/mq/mq-apis#mqadminapi)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint MQ FAQ](https://docs.mulesoft.com/jp/mq/mq-faq)
- [メッセージエクスチェンジの設定](https://docs.mulesoft.com/jp/mq/mq-exchanges)
- [Anypoint MQ Connector](https://docs.mulesoft.com/jp/mq/mq-connectors)