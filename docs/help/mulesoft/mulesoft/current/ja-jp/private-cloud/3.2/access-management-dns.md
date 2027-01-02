---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2983e16f17efcc54a3d81ecba1574575b578a1149ba51e500b30b27228433ff
title: Anypoint Platform PCE での DNS の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/access-management-dns.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e262e2c891e368f25c69fb0632aa8feed581ca25e8927b2c085c8c28e98437b
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE での DNS の設定

インストール前にこのステップを実行しなかった場合、Anypoint Platform Private Cloud Edition インストールをローカルネットワークに公開する DNS または IP アドレスを指定する必要があります。これは、Mule が Anypoint Platform と通信するために必要です。

1. Anypoint Platform から \[Access Management (アクセス管理)\] をクリックします。
2. **\[DNS/IP\]**​ タブを選択します。
3. **\[Platform DNS/IP (プラットフォームの DNS/IP)\]**​ 項目にプラットフォームをホストするアドレスを入力します。
4. **\[Save (保存)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">== DNS 更新を実行したことによって Mule インスタンスが Runtime Manager への接続に使用するエンドポイントが変更された場合、新しいエンドポイントに接続する前に Mule インスタンスを再起動する必要があります。 ==</td></tr></tbody></table>