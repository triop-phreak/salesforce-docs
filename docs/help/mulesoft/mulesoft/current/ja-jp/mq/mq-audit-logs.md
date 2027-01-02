---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a68952cd2c3b45cfceae775bf1db4502608346596239078dea3c76b3df867016
title: Anypoint MQ 監査ログ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mq/mq-audit-logs.md
canonical_url: https://docs.mulesoft.com/jp/mq/mq-audit-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04c1f56616eb7e1e66076937bde97c9c76ea69b9df6425362ac0a9b15d59554b
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
# Anypoint MQ 監査ログ

Anypoint Platform の監査ログサービスでは、キュー、エクスチェンジ、およびクライアントアプリケーションに対する Anypoint MQ アクションを記録します。

**組織のシステム管理者**​ロールまたは​**監査ログ閲覧者**​ロールがあると、\[Access Management (アクセス管理)\] の ​**\[Audit Log (監査ログ)\]**​ ページから、または監査ログ REST API を使用して、自分のビジネスグループに関連する監査ログにアクセスできます。

たとえば、監査ログを使用して次の情報を確認できます。

- ユーザーのすべての Anypoint MQ アクション
- オブジェクト (キューやエクスチェンジなど) に対するすべての Anypoint MQ アクション

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>監査ログサービスでは、次のアクションは監査可能なアクションとして記録されません。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>メッセージの送信、受信、参照</p>
</li>
<li>
<p>失敗した Anypoint MQ 操作</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

## [](#anypoint-mq-監査ログへのアクセス)Anypoint MQ 監査ログへのアクセス

Anypoint MQ 監査ログにアクセスする手順は、次のとおりです。

1. Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメイン画面で ​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. **\[Access Management (アクセス管理)\]**​ ナビゲーションメニューから、​**\[Audit Logs (監査ログ)\]**​ を選択します。
4. 検索条件を選択し、​**\[Apply filters (検索条件を適用)\]**​ をクリックします。
    
    製品
    
    **Anypoint MQ**
    
    型
    
    **Binding**​、​**Client**​、​**Exchange**​、​**Queue**
    
    アクション
    
    - バインド: **\[Create binding (バインドを作成)\]**​、​**\[Delete binding (バインドを削除)\]**
    - クライアント: **\[Create client (クライアントを作成)\]**​、​**\[Delete client (クライアントを削除)\]**​、​**\[Regenerate client (クライアントを再生成)\]**
    - エクスチェンジ: **\[Create exchange (エクスチェンジを作成)\]**​、​**\[Delete exchange (エクスチェンジを削除)\]**​、​**\[Modify exchange (エクスチェンジを変更)\]**
    - キュー: **\[Create queue (キューを作成)\]**​、​**\[Delete queue (キューを削除)\]**​、​**\[Modify queue (キューを変更)\]**​、​**\[Purge queue (キューをパージ)\]**
    
    環境、オブジェクト名、またはユーザーで検索することもできます。
    
    **\[Audit logs (監査ログ)\]**​ ページにログが表示されます:
    
    ![「Audit logs (監査ログ)」 ページの検索条件、「Apply filters (検索条件を適用)」 ボタン、現在適用されている検索条件、「Download payload (ペイロードをダウンロード)」 アイコン](/mulesoft/current/ja-jp/mq/_images/mq-access-mgmt-audit-logs.png)

### [](#ペイロード)ペイロード

_ペイロード_​とは、アクションが実行されたときに適用される Anypoint MQ 設定をリストした JSON 形式のテキストファイルです。

**\[Audit Log (監査ログ)\]**​ ページでアクションごとに ​**\[Download payload (ペイロードをダウンロード)\]**​ アイコン (​![「Download payload (ペイロードをダウンロード)」 アイコン](/mulesoft/current/ja-jp/mq/_images/icon-download-payload.png)​) をクリックして、ペイロードファイル (​`payload.txt`​) をダウンロードします。

次の例は、キューを作成した後の ​`payload.txt`​ のコンテンツの形式設定済みバージョンを示しています。

```json
{
    "organizationId":"<organizationID>",
    "environmentId":"<enviromentID",
    "objectName":"testQ",
    "userName":"myUserName",
    "objectId":"testQ",
    "regionId":"us-east-1",
    "defaultTtlMillis":604800000,
    "defaultLockTtlMillis":180000,
    "encrypted":true,
    "deadLetterQueueId":"myDLQ",
    "maxDeliveries":10,
    "fifo":false
}
```

`payload.txt`​ の可能な項目は次のとおりです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>organizationId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在の Anypoint Platform アカウントの組織 ID</p>
</div>
<div class="paragraph">
<p>組織 ID を使用して Anypoint MQ REST API にアクセスできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>environmentId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在の Anypoint Platform アカウントの環境 ID</p>
</div>
<div class="paragraph">
<p>環境 ID を使用して Anypoint MQ REST API にアクセスできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>objectName</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キュー、エクスチェンジ、またはクライアントアプリケーションの名前</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>userName</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform アカウントのユーザー名</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>objectId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キュー、エクスチェンジ、またはクライアントアプリケーションの名前</p>
</div>
<div class="paragraph">
<p><code>objectID</code>​ は ​<code>objectName</code>​ と同じ値です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>regionId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint MQ 接続を処理するリージョンの場所</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>defaultTtlMillis</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトの存続期間 (ミリ秒)</p>
</div>
<div class="paragraph">
<p>この値では、削除するまで未処理のメッセージを保持する期間を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>defaultLockTtlMillis</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成したキューまたはエクスチェンジのデフォルトのロック存続期間 (ミリ秒)</p>
</div>
<div class="paragraph">
<p>この値では、メッセージがキューに戻されるまで他のアプリケーションで使用できなくなる期間 (ミリ秒) を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>encrypted</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キューまたはメッセージエクスチェンジが暗号化されているかどうか</p>
</div>
<div class="paragraph">
<p>保管時の暗号化用に Anypoint MQ キューを設定する場合、ペイロードはサーバー側で AES-256 GCM アルゴリズムを使用して暗号化されます。</p>
</div>
<div class="paragraph">
<p>Anypoint MQ では、メッセージ本文のみが暗号化されます。
Anypoint MQ では、エクスチェンジとキューに送信されたメッセージの ​<code>headers</code>​ や ​<code>properties</code>​ は暗号化されません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>deadLetterQueueId</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在のオブジェクトが関連付けられているデッドレターキューの名前</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>maxDeliveries</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージをデッドレターキューに再転送するまで Anypoint MQ でキュー内のメッセージの配信を試行する回数</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>fifo</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>キューが FIFO キューか (​<code>true</code>​)、否か (​<code>false</code>​)</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
この項目は、FIFO キューを作成した時点で ​<code>true</code>​ に設定されます。
それ以降、FIFO キューに対して変更を加えると、​<code>fifo</code>​ 項目が ​<code>null</code>​ に設定されます。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [監査ログ](https://docs.mulesoft.com/jp/access-management/audit-logging)
- [FIFO キュー](https://docs.mulesoft.com/jp/mq/mq-queues#fifoqueues)
- [Anypoint MQ の REST API](https://docs.mulesoft.com/jp/mq/mq-apis)
- [監査ログクエリ API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/audit-log-query-api/)