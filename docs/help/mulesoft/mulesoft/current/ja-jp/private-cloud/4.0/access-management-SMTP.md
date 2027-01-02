---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c6a76fd975c6ad26dc033f782fbc2636bb2eeca021411d578f3b2b512bf430e3
title: Anypoint Platform PCE での SMTP の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/access-management-SMTP.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/access-management-SMTP
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84a6e3c488fdae2c793c9f319221a18a297853bec85b95ff78ebd37895adfee5
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Anypoint Platform PCE での SMTP の設定

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) には SMTP サーバーが用意されていないため、Runtime Manager で生成されるメールアラートを配信するために独自の SMTP メールサーバーをセットアップする必要があります。SMTP メールサーバーは、CPU、メモリ、ディスクのアラートなど、プラットフォームインフラストラクチャのアラートのメールメッセージも送信します。

\[Access Management (アクセス管理)\] パネルから Anypoint Platform PCE のローカルインストールをこのサーバーに誘導する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サポートされるのは認証ありの SMTP サーバーのみです (匿名の SMTP リレーサーバーはサポートされません)。SMTPS はサポートされていません。</td></tr></tbody></table>

## [](#既存の-smtp-サーバーに接続する)既存の SMTP サーバーに接続する

1. Anypoint Platform から ​**\[Access Management (アクセス管理)\]**​ を選択します。
2. **\[SMTP\]**​ を選択します。
3. SMTP サーバーの次のパラメーター情報を指定します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 50%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMTP サーバーのホスト名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>smtp.gmail.com</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMTP サーバーと通信するために使用されるポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>587</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Username (ユーザー名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMTP サーバーを認証するためのユーザー名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mulesoft.onprem.smtp@gmail.com</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Password (パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SMTP パスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>examplepassphrase</code></p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SMTP サーバーに匿名ログインを使用するには、​<strong>[Username (ユーザー名)]</strong>​ 項目と ​<strong>[Password (パスワード)]</strong>​ 項目を空のままにします。</td></tr></tbody></table>

1. 設定を入力したら、​**\[Save (保存)\]**​ を選択します。

![アクセス管理 UI の \[SMTP\] 設定ウィンドウ](_images/on-premises-features-2c60a.png)

## [](#関連情報)関連情報

- [Anypoint Platform PCE の設定](https://docs.mulesoft.com/jp/private-cloud/4.0/config-workflow)