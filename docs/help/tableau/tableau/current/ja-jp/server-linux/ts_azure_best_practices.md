---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3a4af263da18477a56374af5d8c5b8f523e6d23f2563cdb659783984dc05915
title: Tableau Server を Microsoft Azure にインストールするためのベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3214e0230e6563c7b936b81bd43a70f8f88f643e87b7ca9c22dfcf759efc6c76
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を Microsoft Azure にインストールするためのベスト プラクティス

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

次のベスト プラクティスにより、Tableau Server をより便利にクラウドにインストールできます。

- Tableau Server の[展開の計画](https://help.tableau.com/current/server-linux/ja-jp/plan.htm)セクションを参照してください。
- [「作業開始前に必要なもの」](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_prerequisites.htm)を参照してください。
- Tableau Server の[セキュリティ強化チェックリスト](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm)を参照します。
- クラウドを初めて利用する場合は、 [Azure 無料利用枠](https://azure.microsoft.com/en-us/free/)を使用してクラウドでの作業に慣れてから Tableau Server を Microsoft Azure に展開します。
- Microsoft Azure の[ネットワーク トポロジ](https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/)とその構築方法に関する情報を参照して理解します。

## コストを低く保つ

Microsoft Azure はクラウドベースのサービスを従量課金制で提供しています。コストは実行するサービスとその使用時間によって決まります。インスタンスのタイプとサイズの組み合わせによってコストは変化します。サービス価格の詳細については、[Azure の価格](https://azure.microsoft.com/en-au/pricing/calculator/)を参照してください。毎月の合計コストは [Microsoft Azure 料金計算ツール](https://azure.microsoft.com/en-au/pricing/calculator/)を使用して見積もることができます。[Microsoft Azure 総所有コスト (TCO) 計算ツール](http://tco.microsoft.com/)を使用してオンプレミスとクラウドを比較することもできます。

使用コストを継続的に監視して管理するのに役立つよう、Microsoft Azure の課金アラートを設定し、Microsoft Azure の月間コストが事前に定義した支出しきい値に達したときにアラートを受け取ることができます。詳細については、Microsoft Azure Web サイトの[「Microsoft Azure サブスクリプションの課金アラートまたはクレジット アラートの設定」](https://docs.microsoft.com/en-us/azure/billing/billing-set-up-alerts)を参照してください。