---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 71109a2bac9bdb1337415f3564bab281c5a3663d5307c3a7235b08ec0d073148
title: Anypoint Platform PCE での SMTP の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/access-management-SMTP.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-SMTP
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c829dec27af7513c73fd27dccdbec9dc15d04a71140774bda96a5dfcd372434a
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE での SMTP の設定

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) には SMTP サーバーが用意されていないため、API Manager と Runtime Manager で生成されるメールアラートを配信するために独自の SMTP メールサーバーをセットアップする必要があります。SMTP メールサーバーは、CPU、メモリ、ディスクのアラートなど、プラットフォームインフラストラクチャのアラートのメールメッセージも送信します。

\[Access Management (アクセス管理)\] パネルから Anypoint Platform PCE のローカルインストールをこのサーバーに誘導する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サポートされるのは認証ありの SMTP サーバーのみです (匿名の SMTP リレーサーバーはサポートされません)。<br>SMTPS はサポートされていません。</td></tr></tbody></table>

## [](#既存の-smtp-サーバーに接続する)既存の SMTP サーバーに接続する

1. Anypoint Platform から ​**\[Access Management (アクセス管理)\]**​ を選択します。
2. **\[SMTP\]**​ を選択します。
3. SMTP サーバーの次の情報を指定します。
    
    ![on premises features 2c60a](/mulesoft/current/ja-jp/private-cloud/3.2/_images/on-premises-features-2c60a.png)
    
    <table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. SMTP サーバーのパラメーター</caption>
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
<p>SMTP サーバーのホスト名</p>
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
<p>SMTP サーバーと通信するために使用されるポート</p>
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
<p>SMTP サーバーを認証するためのユーザー名</p>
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
<p>SMTP パスワード</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>examplepassphrase</code></p>
</div></div></td>
</tr>
</tbody>
</table>
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SMTP サーバーに匿名ログインを使用するには、​<strong>[Username (ユーザー名)]</strong>​ 項目と ​<strong>[Password (パスワード)]</strong>​ 項目を空のままにします。</td></tr></tbody></table>
4. 設定を入力したら、​**\[Save (保存)\]**​ を選択します。