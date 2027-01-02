---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d820eb05d8c09f758f02d7a8342edec0c1b1de803bd83dfe839ec72782345f88
title: オンプレミスでの Mule Runtime Engine の実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/mule-standalone.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/mule-standalone
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84873750081c498429cde9e0a4f275c1d71b352adf37507421573333d6c4950b
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# オンプレミスでの Mule Runtime Engine の実行

アプリケーションをオンプレミスでデプロイする場合は、Mule インスタンスを完全に制御できるため、​[オンプレミスデプロイメントモデル](https://docs.mulesoft.com/jp/mule-runtime/4.4/mule-deployment-model)​の特定の特性を活用できます。

自分の環境で Mule Runtime Engine をホストする場合は、最初に​[ハードウェアおよびソフトウェアのすべての要件を満たしていることを確認し](https://docs.mulesoft.com/jp/mule-runtime/4.4/hardware-and-software-requirements)​、​[Mule をダウンロードしてインストールしてください](https://docs.mulesoft.com/jp/mule-runtime/4.4/runtime-installation-task)​。

以下のシナリオでは、Mule をインストールする必要はありません。

- 開発およびテストに Anypoint Studio (Mule が含まれる) を使用する場合
- CloudHub または Anypoint Runtime Fabric にアプリケーションをデプロイする場合。

Mule のインストールが完了したら、​[Enterprise ライセンスをインストール](https://docs.mulesoft.com/jp/mule-runtime/4.4/installing-an-enterprise-license)​して Mule Runtime Engine のすべての機能を有効化します。

[Mule Runtime Engine を起動および停止して](https://docs.mulesoft.com/jp/mule-runtime/4.4/starting-and-stopping-mule-esb)​ Mule アプリケーションをデプロイする方法を説明します。

Mule アプリケーションを本番環境に昇格する準備ができたら、​[「Mule インストールの強化」](https://docs.mulesoft.com/jp/mule-runtime/4.4/hardening-your-mule-installation)​の手順を実行してください。

Runtime Manager を使用してオンプレミスの Mule インスタンスを管理する場合は、​[Runtime Manager エージェントを使用して登録してください](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​。

可用性、フォールトトレランス、パフォーマンスの特性を強化するための​[クラスターランタイムインスタンスの選択](https://docs.mulesoft.com/jp/mule-runtime/4.4/choosing-the-right-clustering-topology)​方法を学習します。