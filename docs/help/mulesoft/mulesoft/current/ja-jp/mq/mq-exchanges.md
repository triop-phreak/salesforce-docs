---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8cf5d170080ca218dd80e00c26acf92898cbea9f271a7b9ee540a1650d646f58
title: メッセージエクスチェンジを使用した複数のキューへのメッセージの送信
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-exchanges.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-exchanges
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b054a070294711f9ae6c34831c3956f9af9131ab5c6be0ac92e68cdffef57b21
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# メッセージエクスチェンジを使用した複数のキューへのメッセージの送信

複数の標準​[キュー](https://docs.mulesoft.com/jp/mq/mq-queues)​を​_メッセージエクスチェンジ_​にバインドすることで、メッセージをこれらのキューに同時に送信できます。

バインドに対する​_インテリジェントなメッセージルーティングルール_​を作成して、メッセージエクスチェンジにバインドされた特定のキューにメッセージを転送することもできます。 詳細は、[メッセージエクスチェンジに対するルールを設定することによるメッセージの転送](https://docs.mulesoft.com/jp/mq/mq-routing-rules)を参照してください。

メッセージエクスチェンジに送信するメッセージの最大サイズは 10 MB です。 メッセージエクスチェンジには、最大 450 件のキューをバインドできます。 メッセージルーティングルールが定義されたエクスチェンジには、最大 10 件のキューをバインドできます。 エクスチェンジに 10 件を超えるキューのバインドがある場合、インテリジェントなメッセージルーティングは使用できません。

メッセージエクスチェンジを作成する前に 1 つ以上のキューを作成します。 詳細は、​[「キューを作成する」](https://docs.mulesoft.com/jp/mq/mq-queues#create-a-queue)​を参照してください。

## [](#メッセージエクスチェンジを作成する)メッセージエクスチェンジを作成する

メッセージエクスチェンジを作成する手順は、次のとおりです。

1. Anypoint Platform にログインします。
2. ナビゲーションメニューまたは Anypoint Platform のメイン画面から ​**\[MQ\]**​ をクリックします。
3. **\[Destinations (宛先)\]**​ をクリックします。
4. **\[Add (追加)\]**​ アイコンをクリックして、メニューを表示します。
    
    ![\[追加\] アイコン](_images/mq-blue-create.png)
5. **\[Exchange (エクスチェンジ)\]**​ を選択します。
    
    **\[Queue (キュー)\]**​ または ​**\[FIFO Queue (FIFO キュー)\]**​ については、「[キューの設定と使用](https://docs.mulesoft.com/jp/mq/mq-queues)」を参照してください。
6. **\[Create Exchange (エクスチェンジの作成)\]**​ ページで、メッセージエクスチェンジに名前を付けます。
    
    メッセージエクスチェンジ名には最大 127 文字の英数字 (a-z, A-Z、0-9) と句読点 (. -) 文字を含めることができます。 スペースやその他の文字を含めることはできません。
7. チェックボックスをオンにして、キューをこのメッセージエクスチェンジにバインドします。
    
    ![キューをエクスチェンジにバインドするためのチェックボックス](/mulesoft/current/ja-jp/mq/_images/mq-exchange-bind-queues.png)
8. **\[Save Changes (変更を保存)\]**​ をクリックします。
9. **\[Destinations (宛先)\]**​ ページで、新しいエクスチェンジのメッセージエクスチェンジ種別をクリックして、詳細ペインにバインドされたキューを表示します。
    
    ![エクスチェンジ種別 (1) をクリックして、詳細ペインにバインドされたキュー (2) を表示します。](/mulesoft/current/ja-jp/mq/_images/mq-exchange-details-pane.png)

## [](#メッセージエクスチェンジへのキューのバインド)メッセージエクスチェンジへのキューのバインド

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">メッセージエクスチェンジには、最大 450 件のキューをバインドできます。 メッセージルーティングルールが定義されたエクスチェンジには、最大 10 件のキューをバインドできます。 エクスチェンジに 10 件を超えるキューのバインドがある場合、インテリジェントなメッセージルーティングは使用できません。</td></tr></tbody></table>

メッセージエクスチェンジにキューをバインドする手順は、次のとおりです。

1. **\[Anypoint Platform\] > \[MQ\]**​ のナビゲーションメニューで ​**\[Destinations (宛先)\]**​ をクリックします。
2. メッセージエクスチェンジ ID をクリックして、​**\[Exchange Settings (エクスチェンジ設定)\]**​ ページを表示します。
    
    ![(1) 複数選択のためのチェックボックスと、(2) \[Unbind (バインド解除)\] および (3) \[Bind (バインド)\] ボタン](_images/mq-bind-queue-to-exchange2.png)
3. 設定ページで、メッセージエクスチェンジにバインドするまたはメッセージエクスチェンジからバインド解除する単一キューごとに ​**\[Bind (バインド)\]**​ または ​**\[Unbind (バインド解除)\]**​ をクリックします。
    
    エクスチェンジにバインドするキューを複数選択するには、チェックボックスをオンにして、表示される ​**\[Bind Selected Queues (選択したキューをバインド)\]**​ ボタンをクリックします。
    
    ![\[Bind Selected Queues (選択したキューをバインド)\] ボタン](_images/mq-exchange-bind-selected-queues.png)

## [](#メッセージエクスチェンジへのメッセージの送信)メッセージエクスチェンジへのメッセージの送信

メッセージエクスチェンジへのメッセージの送信は、キューへのメッセージの送信と似ています。唯一の違いは、メッセージエクスチェンジにバインドされた任意のキューからメッセージを取得できることです。メッセージエクスチェンジに送信するメッセージの最大サイズは 10 MB です。

ペイロードにテキスト以外の形式 (CSV、HTML、JSON、XML など) が含まれる場合、Anypoint MQ では送信前にその形式が文字列に変換されるため、ペイロードサイズが増加します。 この変換により、ペイロードが最大ペイロードサイズの 10 MB を超えて、​`Payload too large`​ エラーが発生する場合があります。

メッセージエクスチェンジにメッセージを送信する手順は、次のとおりです。

1. **\[Anypoint Platform\] > \[MQ\]**​ のナビゲーションメニューで ​**\[Destinations (宛先)\]**​ をクリックします。
2. メッセージエクスチェンジ ID をクリックして、​**\[Exchange Settings (エクスチェンジ設定)\]**​ ページを表示します。
3. 設定ページのナビゲーションメニューで、​**\[Message Sender (メッセージ送信者)\]**​ をクリックします。
    
    ![エクスチェンジの \[Message Sender (メッセージ送信者)\] オプション](_images/mq-exchange-payload.png)
4. **\[Type (種別)\]**​ 項目の設定は ​**\[Text (テキスト)\]**​ のままにします。
5. **\[Payload (ペイロード)\]**​ 項目に「​`Hello Queues from myMessageExchange`​」などのテキストを入力します。
6. 必要に応じて、​**\[Add User Properties (ユーザープロパティを追加)\]**​ を切り替えて、送信するプロパティの名前と値のペアを指定し、​**\[Add Property (プロパティを追加)\]**​ をクリックします。
    
    ![\[Message Sender (メッセージ送信者)\] ページの \[Add User Properties (ユーザープロパティを追加)\] 切り替え](_images/mq-tutorial-message-sender-user-props.png)
7. **\[Send (送信)\]**​ をクリックします。
8. エクスチェンジにバインドされているキューの ​**\[View Messages (メッセージを表示)\]**​ をクリックし、メッセージブラウザーでキューを表示します。
    
    [「キューからのメッセージの取得」](https://docs.mulesoft.com/jp/mq/mq-queues#get-a-message-from-a-queue)​を参照してください。

メッセージの ​**\[Type (種別)\]**​ の値を変更することで、ペイロードの JSON コンテンツまたはカンマ区切り値 (CSV) を送信することもできます。​[「JSON メッセージをキューに送信する」](https://docs.mulesoft.com/jp/mq/mq-queues#send-a-json-message-to-a-queue)​および​[「CSV メッセージをキューに送信する」](https://docs.mulesoft.com/jp/mq/mq-queues#send-a-csv-message-to-a-queue)​を参照してください。

## [](#メッセージエクスチェンジを削除する)メッセージエクスチェンジを削除する

必要なくなったメッセージエクスチェンジは削除できます。削除されたエクスチェンジのキューのバインドはすべて失われます。クライアントは、エクスチェンジにパブリッシュまたはサブスクライブできなくなります。

メッセージエクスチェンジを削除する手順は、次のとおりです。

1. **\[Anypoint Platform\] > \[MQ\]**​ のナビゲーションメニューで ​**\[Destinations (宛先)\]**​ をクリックします。
2. **\[Destinations (宛先)\]**​ ページで、エクスチェンジのメッセージエクスチェンジ種別をクリックして、詳細ペインを表示します。
3. **\[Delete (削除)\]**​ アイコンをクリックします。
    
    ![エクスチェンジを削除するための詳細ペインの \[Delete (削除)\] アイコン](_images/mq-exchange-delete.png)
4. **\[Delete Exchange (エクスチェンジを削除)\]**​ ウィンドウで、チェックボックスをオンにして確定し、​**\[Delete Exchange (エクスチェンジを削除)\]**​ をクリックします。

## [](#関連情報)関連情報

- [キューの設定と使用](https://docs.mulesoft.com/jp/mq/mq-queues)
- [Anypoint MQ の概要](https://docs.mulesoft.com/jp/mq/)
- [FAQ: Anypoint MQ](https://docs.mulesoft.com/jp/mq/mq-faq)