---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fc546ce47d1dea71db5c6ed894e863ada49728983a12476599d731921f5e52e
title: メッセージフロー設定の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/manage-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/manage-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4abfebc62abcd67691422a11c22c86fee00169d7db89d05816ddb8d1324adf1c
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフロー設定の変更

パートナーとの間のアクティブなメッセージフローでは、多くのメンテナンスは不要ですが、次のことを行う必要があることがあります。

- フロー識別子、エンドポイント、またはマップを変更する。
- Sandbox 環境から切り替えて本番環境のリソースを解放する。
- 無効になったフローを削除する (​[「メッセージフローの削除」](https://docs.mulesoft.com/jp/partner-manager/latest/delete-message-flows)​参照)。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">変更を行う前に、メッセージフローに対する影響を慎重に検討してください。</td></tr></tbody></table>

## [](#modify-inbound-flow)インバウンドメッセージフローの設定の変更

インバウンドメッセージフローの設定を変更する手順は次のとおりです。

1. サイドバーで、​**\[Message Flows (メッセージフロー)\]**​ を選択します。
2. **\[Message flows (メッセージフロー)\]**​ ページで、変更するメッセージフローを選択します。
3. 次のいずれかの設定を変更します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>設定</strong></th>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>追加情報</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Receive from &lt;partner&gt; (&lt;パートナー&gt; から受信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">異なるパートナーの識別子を選択します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">Partner Manager の識別子</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Receiving endpoint &lt;endpoint name&gt; (受信エンドポイント &lt;エンドポイント名&gt;)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる受信エンドポイントを選択します。</p>
</li>
<li>
<p>(AS2 エンドポイント) 異なる AS2 送信者を選択します。</p>
</li>
<li>
<p>(AS2 エンドポイント) エンドポイントに関連付けられている AS2 証明書を確認します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p>
</li>
<li>
<p><a href="#certificates.adoc" class="xref unresolved">証明書の設定</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source message (送信元メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる Receive from partners (パートナーから受信) メッセージ種別を選択します。</p>
</li>
<li>
<p>(EDIFACT または X12 メッセージ種別) 現在の検証設定を確認します。</p>
</li>
<li>
<p>(EDIFACT または X12 メッセージ種別) 997 機能肯定応答を送信するかどうかを指定し、肯定応答の送信先のエンドポイントを選択します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type" class="xref page">メッセージ種別の作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/edi-ack-reconciliation" class="xref page">EDI 肯定応答の調整</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Map (マップ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連付けられた変換マップを表示したり、他のソース属性をマップに追加したり、別のマップをインポートしたりします。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-maps" class="xref page">変換マップ</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/access-source-message-attributes" class="xref page">変換マップへの他のソース属性の追加</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target at &lt;host&gt; (&lt;ホスト&gt; の送信先)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる Target at Host (ホストの送信先) メッセージ種別を選択します。</p>
</li>
<li>
<p>異なる Target at Host (ホストの送信先) エンドポイントを選択します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type" class="xref page">メッセージ種別の作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>
4. フローの変更されたセクションの横に緑のチェックマークが表示されていることを確認し、​**\[Deploy (デプロイ)\]**​ をクリックして更新されたメッセージフローを Mule にデプロイします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">設定変更が Mule に同期されるまでに 5 分前後かかる場合があります。</td></tr></tbody></table>
5. 変更したメッセージフローをテストするには、​[「メッセージフローのデプロイとテスト」](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)​を参照してください。

メッセージフローのデプロイメントに成功したことを確認したら、​**\[Activity (アクティビティ)\]**​ ページから処理済みのメッセージを追跡できます。

## [](#modify-outbound-flow)アウトバウンドメッセージフローの設定の変更

アウトバウンドメッセージフローの設定を変更する手順は次のとおりです。

1. サイドバーで、​**\[Message Flows (メッセージフロー)\]**​ を選択します。
2. **\[Message flows (メッセージフロー)\]**​ ページで、​**\[<メッセージフロー名>\]**​ を選択します。
3. 次のいずれかの設定を変更します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>サブセクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>追加情報</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Source at &lt;host&gt; (&lt;ホスト&gt; の送信元)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる Source at Host (ホストの送信元) エンドポイントを選択します。</p>
</li>
<li>
<p>異なる Source at Host (ホストの送信元) メッセージ種別を選択します。</p>
</li>
<li>
<p>アウトバウンドルーティングで使用する異なる参照 ID を選択します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type" class="xref page">メッセージ種別の作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Map (マップ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連付けられた変換マップを表示したり、他のソース属性をマップに追加したり、別のマップをインポートしたりします。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-maps" class="xref page">変換マップ</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/access-source-message-attributes" class="xref page">変換マップへの他のソース属性の追加</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ種別</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる Send to Partners (パートナーに送信) メッセージ種別を選択します。</p>
</li>
<li>
<p>(EDIFACT または X12 メッセージ種別) 997 機能肯定応答を送信するかどうかを指定し、肯定応答の送信先のエンドポイントを選択します。</p>
</li>
<li>
<p>(EDIFACT または X12 メッセージ種別) 現在の検証設定を確認します。</p>
</li>
<li>
<p>異なるホストまたはパートナーの識別子を選択します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type" class="xref page">メッセージ種別の作成</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/edi-ack-reconciliation" class="xref page">EDI 肯定応答の調整</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-identifiers" class="xref page">送信者および受信者識別子</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send to &lt;partner&gt; (&lt;パートナー&gt; に送信)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>異なる [Send to Partners (パートナーに送信)] エンドポイントを選択します。</p>
</li>
<li>
<p>(AS2 エンドポイント) エンドポイントに関連付けられている AS2 を確認します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint" class="xref page">エンドポイントの作成</a></p>
</li>
<li>
<p><a href="#certificates.adoc" class="xref unresolved">証明書の設定</a></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>
4. フローの変更されたセクションの横に緑のチェックマークが表示されていることを確認し、​**\[Deploy (デプロイ)\]**​ をクリックして設定を Mule にデプロイします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">設定変更が Mule に同期されるまでに 5 分前後かかる場合があります。</td></tr></tbody></table>
5. 変更したメッセージフローをテストするには、​[「メッセージフローのデプロイとテスト」](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)​を参照してください。

メッセージフローのデプロイメントに成功したことを確認したら、​**\[Activity (アクティビティ)\]**​ ページから処理済みのメッセージを追跡できます。

## [](#関連情報)関連情報

- [メッセージフローのデプロイとアンデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [Anypoint Partner Manager のトラブルシューティング](https://docs.mulesoft.com/jp/partner-manager/latest/troubleshooting)