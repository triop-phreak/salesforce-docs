---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae768fd6dfb7b7d9ae5eaeaaf4c80e7f971ce7202f0164819dfc0166ef928f11
title: Private Cloud Edition の機能
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/private-cloud-edition-features.md
canonical_url: https://docs.mulesoft.com/jp/access-management/private-cloud-edition-features
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d427d8289c79fb1c2b1650d6787c4563fc73f6bc9c215bf54d004cc09db6c389
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# Private Cloud Edition の機能

## [](#概要)概要

このセクションでは、Anypoint Platform Private Cloud Edition で使用可能なアクセス管理機能について説明します。

Anypoint Platform Private Cloud Edition を実行しているユーザーは次の操作を実行できます。

1. [LDAP](https://docs.mulesoft.com/jp/access-management/external-identity#configure-ldap)​ を使用して​[ユーザー管理](https://docs.mulesoft.com/jp/access-management/external-identity#user-management)​を設定する。
2. Anypoint Platform Private Cloud Edition インストールから API Manager アラートを送信するように ​[SMTP サーバー](#smtp)​を設定する
3. Anypoint Platform の SSL 暗号化を処理するために​[証明書および非公開キー](#Security)​を設定する
4. Anypoint Platform ログインメッセージにカスタマイズした​[免責事項](#Disclaimer)​を追加する

## [](#smtp)SMTP

Anypoint Platform Private Cloud Edition では、​**API Manager**​ と ​**Runtime Manager**​ の両方のメールアラートを配信するために独自の SMTP メールサーバーをセットアップする必要があります。\[Access Management (アクセス管理)\] メニューの \[SMTP\] セクションで、セットアップしたサーバーを参照できます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このサービスで、SMTP サーバーが自動で作成されることはありません。環境内の既存の SMTP サーバーの設定を使用して設定することを目的としています。</p>
</div>
</td>
</tr>
</tbody></table>

左のナビゲーションバーで、​**\[SMTP\]**​ オプションをクリックして SMTP サーバーの詳細を設定します。

![on premises features 2c60a](/mulesoft/current/ja-jp/access-management/_images/on-premises-features-2c60a.png)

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
<p>SMTP サーバーのホスト名</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>​<code>smtp.gmail.com</code>​</p>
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
<p>​<code>587</code>​</p>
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
<p>​<code>mulesoft.onprem.smtp@gmail.com</code>​</p>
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
<p>​<code>examplepassphrase</code>​</p>
</div></div></td>
</tr>
</tbody>
</table>

設定を行った後で、下の ​**\[Save (保存)\]**​ ボタンをクリックします。

## [](#dns-または-ip)DNS または IP

Anypoint Platform のインスタンスをローカルネットワークに公開するために使用する DNS または IP を指定する必要があります。これは、Mule Runtime が通信できるようにするために必要です。

1. **\[Access Management (アクセス管理)\]**​ を入力します。
2. \[\*DNS/IP\] タブを選択します。
3. **\[Platform DNS/IP (プラットフォームの DNS/IP)\]**​ 項目にプラットフォームをホストするアドレスを入力します。
4. **\[Save (保存)\]**​ をクリックします。

![on premises features 2f348](/mulesoft/current/ja-jp/access-management/_images/on-premises-features-2f348.png)

## [](#セキュリティ)セキュリティ

独自の証明書を使用するように Anypoint Platform を設定できます。  
さらに、キーエクスチェンジ方法として暗号化と DH グループを選択できます。

左のナビゲーションバーで、​**\[Security (セキュリティ)\]**​ リンクをクリックします。

![on prem features 5f98d](/mulesoft/current/ja-jp/access-management/_images/on-prem-features-5f98d.png)

1. **\[Certificate (証明書)\]**​ 項目で、​**\[Browse (参照)\]**​ ボタンをクリックしてハードドライブ内で証明書を検索します。
2. **\[Key (キー)\]**​ 項目で、​**\[Browse (参照)\]**​ ボタンをクリックして指定した証明書の非公開キーを検索します。
3. \[Save (保存)\] ボタンをクリックします。
4. 必要に応じて、デフォルト設定を無視することを選択し、独自の暗号化および Diffie-Hellman グループファイルを選択することもできます。
    
    ![on premises features 3120e](/mulesoft/current/ja-jp/access-management/_images/on-premises-features-3120e.png)
5. `Use default ciphers and DH Group`​ マークのチェックを外します。
    
    1. 使用する暗号化 (例: `ECDHE-RSA-AES128-SHA256`​) を定義します。
    2. DH グループをアップロードします。

## [](#免責事項)免責事項

**\[Disclaimer (免責事項)\]**​ セクションをクリックして、ユーザーが Anypoint Platform のログインページにアクセスしたときに表示される免責事項メッセージをセットアップできます。

![on prem features d22af](/mulesoft/current/ja-jp/access-management/_images/on-prem-features-d22af.png)

カスタム HTML メッセージをセットアップすることもできます。