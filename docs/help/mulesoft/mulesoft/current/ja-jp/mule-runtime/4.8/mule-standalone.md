---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ee606f26f2317493b870587a6a5e4a4d9b5c0d62c4d75f13d7a13294267e2ff
title: オンプレミスでの Mule Runtime Engine の実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/mule-standalone.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/mule-standalone
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ddc0f7b0dc606eb735110c7ad83122b5a5694e7a9dca8d25d08c1ab92196d9c6
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# オンプレミスでの Mule Runtime Engine の実行

アプリケーションをオンプレミスでデプロイする場合は、Mule インスタンスを完全に制御できるため、​[オンプレミスデプロイメントモデル](https://docs.mulesoft.com/jp/mule-runtime/4.8/mule-deployment-model)​の特定の特性を活用できます。

自分の環境で Mule Runtime Engine をホストする場合は、最初に​[ハードウェアおよびソフトウェアのすべての要件を満たしていることを確認し](https://docs.mulesoft.com/jp/mule-runtime/4.8/hardware-and-software-requirements)​、​[Mule をダウンロードしてインストールしてください](https://docs.mulesoft.com/jp/mule-runtime/4.8/runtime-installation-task)​。

以下のシナリオでは、Mule をインストールする必要はありません。

- 開発およびテストに Anypoint Studio (Mule が含まれる) を使用する場合
- CloudHub または Anypoint Runtime Fabric にアプリケーションをデプロイする場合。

Mule のインストールが完了したら、​[Enterprise ライセンスをインストール](https://docs.mulesoft.com/jp/mule-runtime/4.8/installing-an-enterprise-license)​して Mule Runtime Engine のすべての機能を有効化します。

[Mule Runtime Engine を起動および停止して](https://docs.mulesoft.com/jp/mule-runtime/4.8/starting-and-stopping-mule-esb)​ Mule アプリケーションをデプロイする方法を説明します。

Mule アプリケーションを本番環境に昇格する準備ができたら、​[「Mule インストールの強化」](https://docs.mulesoft.com/jp/mule-runtime/4.8/hardening-your-mule-installation)​の手順を実行してください。

Runtime Manager を使用してオンプレミスの Mule インスタンスを管理する場合は、​[Runtime Manager エージェントを使用して登録してください](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​。

可用性、フォールトトレランス、パフォーマンスの特性を強化するための​[クラスターランタイムインスタンスの選択](https://docs.mulesoft.com/jp/mule-runtime/4.8/choosing-the-right-clustering-topology)​方法を学習します。