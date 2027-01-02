---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b564b44f5617c6e8bb5d40f69a97fcb1668c05dcfb50f3b6f247253bc3caee98
title: Anypoint Platform PCE の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/config-workflow.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/config-workflow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a185b8b87c8c3374c267590f8ccec097e0faee35165d79ea73755ac511de618c
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE の設定

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のインストールを完了したら、次のタスクを確認します。これらのタスクの多くは、アプリケーションを正常にデプロイして管理し、API を登録して各自のローカルネットワークで実行されている Anypoint Platform PCE 環境で API Exchange を使用できるようにする前に実行する必要があります。

- 省略可能: [Anypoint Platform PCE のインストール後のローカルユーザーの削除](https://docs.mulesoft.com/jp/private-cloud/3.2/install-disable-local-user)
- [Anypoint Platform PCE での外部 ID プロバイダーの設定](https://docs.mulesoft.com/jp/private-cloud/3.2/install-config-ldap-pce)
- [Anypoint Platform PCE での SMTP の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-SMTP)
- [Anypoint Platform PCE での DNS の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-dns)
- [Anypoint Platform PCE でのセキュリティの設定](https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-security)
- [Anypoint Platform PCE での免責事項の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-disclaimer)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このドキュメントの執筆時点では、一部の Docker コンテナはルートとして実行する必要があります。ルートとして実行されているプロセスは、クラスター外には機能を公開しません。 セキュリティを最大限に高めるため、外部トラフィックを処理するプロセスは、ルートとしては実行されません。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [サーバー、サーバーグループ、クラスターについて](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)
- [カスタムポリシーのアップロード](#api-manager::custom-policy-uploading-to-exchange.adoc)
- [Maven Facade API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-maven-facade-api-http/)