---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd45c580569601fc15827262fbfeb0e0a88c3252123fd31613e24844570333a5
title: Runtime Manager での異なる環境の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/runtime-manager-switch-env.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-switch-env
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6de1ff1db22818285244a6f939ac5a1a6ddcb78e6fa3ede0827f5c8d36c311c7
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager での異なる環境の使用

Anypoint Platform では、デプロイメントを管理するために、本番、QA、開発など、さまざまな環境を作成して使用できます。使用するデプロイメントオプションには関係なく、アプリケーションは常に特定の環境にデプロイされます。

サーバーとアプリケーションは必ず特定の環境に関連付けられ、作成される環境内でのみ表示されます。各環境では異なる​[権限](https://docs.mulesoft.com/jp/access-management/managing-permissions)​のセットが必要なため、組織のさまざまなチーム間で役割を明確に分けることができます。

アプリケーションが Sandbox 環境でテストされ、本番への移行準備が整ったら、アプリケーションをアップロードし直さなくても、本番環境に直接昇格することができます。

## [](#runtime-manager-を使用した環境の切り替え)Runtime Manager を使用した環境の切り替え

組織に複数の環境がある場合、環境を切り替えることができます。Anypoint Platform の任意のアプリケーションから別の環境に切り替えることができます。

![managing deployed applications 0e10f](/mulesoft/current/ja-jp/runtime-manager/_images/managing-deployed-applications-0e10f.png)

1. Runtime Manager の左上隅の現在の環境をクリックします。
2. 切り替える先の環境を選択します。
3. **\[Switch (切り替え)\]**​ をクリックします。

## [](#関連情報)関連情報

- [環境](https://docs.mulesoft.com/jp/access-management/environments)
- [自分のサーバーへのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)
- [サーバー、サーバーグループ、クラスター](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)