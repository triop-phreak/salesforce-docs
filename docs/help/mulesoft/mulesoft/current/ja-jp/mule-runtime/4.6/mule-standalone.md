---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: debcdbc0a20a058997f2f31d8d37b8af7ffdfad54eb62e4343d9d00d9b55bb1b
title: オンプレミスでの Mule Runtime Engine の実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/mule-standalone.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/mule-standalone
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bbac4a7c4c76f70341cc3b9cdb35e46ab063951afaea2efe9f156f1e9d6d729a
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# オンプレミスでの Mule Runtime Engine の実行

アプリケーションをオンプレミスでデプロイする場合は、Mule インスタンスを完全に制御できるため、​[オンプレミスデプロイメントモデル](https://docs.mulesoft.com/jp/mule-runtime/4.6/mule-deployment-model)​の特定の特性を活用できます。

自分の環境で Mule Runtime Engine をホストする場合は、最初に​[ハードウェアおよびソフトウェアのすべての要件を満たしていることを確認し](https://docs.mulesoft.com/jp/mule-runtime/4.6/hardware-and-software-requirements)​、​[Mule をダウンロードしてインストールしてください](https://docs.mulesoft.com/jp/mule-runtime/4.6/runtime-installation-task)​。

以下のシナリオでは、Mule をインストールする必要はありません。

- 開発およびテストに Anypoint Studio (Mule が含まれる) を使用する場合
- CloudHub または Anypoint Runtime Fabric にアプリケーションをデプロイする場合。

Mule のインストールが完了したら、​[Enterprise ライセンスをインストール](https://docs.mulesoft.com/jp/mule-runtime/4.6/installing-an-enterprise-license)​して Mule Runtime Engine のすべての機能を有効化します。

[Mule Runtime Engine を起動および停止して](https://docs.mulesoft.com/jp/mule-runtime/4.6/starting-and-stopping-mule-esb)​ Mule アプリケーションをデプロイする方法を説明します。

Mule アプリケーションを本番環境に昇格する準備ができたら、​[「Mule インストールの強化」](https://docs.mulesoft.com/jp/mule-runtime/4.6/hardening-your-mule-installation)​の手順を実行してください。

Runtime Manager を使用してオンプレミスの Mule インスタンスを管理する場合は、​[Runtime Manager エージェントを使用して登録してください](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​。

可用性、フォールトトレランス、パフォーマンスの特性を強化するための​[クラスターランタイムインスタンスの選択](https://docs.mulesoft.com/jp/mule-runtime/4.6/choosing-the-right-clustering-topology)​方法を学習します。