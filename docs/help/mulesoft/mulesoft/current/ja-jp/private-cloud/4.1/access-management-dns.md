---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 26a6495e85e1b1ec54f7bcfb31dae7e26b9c16f979dc78bbddb80d4cca384bce
title: Anypoint Platform PCE での DNS の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.1/access-management-dns.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.1/access-management-dns
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58ad68d23b15a1c0c4917601debacd031dd02ec92f471f18bdc1cecd4564014b
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
# Anypoint Platform PCE での DNS の設定

Mule Runtime Engine (Mule) が Anypoint Platform と通信する場合、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) インストールをローカルネットワークに公開する DNS または IP アドレスを指定する必要があります。これを行うには、次の手順に従います。

1. Anypoint Platform から、​**\[Access Management (アクセス管理)\]**​ をクリックします。
2. **\[DNS/IP\]**​ をクリックします。
3. **\[Platform DNS/IP (プラットフォームの DNS/IP)\]**​ にプラットフォームをホストするアドレスを入力します。
4. **\[Save (保存)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DNS 更新を実行したことによって Mule インスタンスが Runtime Manager への接続に使用するエンドポイントが変更された場合、新しいエンドポイントに接続する前に Mule インスタンスを再起動する必要があります。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Anypoint Platform PCE の設定](https://docs.mulesoft.com/jp/private-cloud/4.1/config-workflow)