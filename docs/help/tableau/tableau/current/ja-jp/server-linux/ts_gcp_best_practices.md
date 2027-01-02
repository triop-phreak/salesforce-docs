---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e33d466b52caa6ff88ef3a1cd83d77de0ff0daeabcbae5387f7da685d4fb859
title: Tableau Server を Google Cloud Platform にインストールするためのベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79115d8ce08b5a2fae7b03432ada3b71d1098aee8435b5bbd6137e6bf713ee7a
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を Google Cloud Platform にインストールするためのベスト プラクティス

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
- [「Google Cloud Platform の要件」](https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_prerequisites.htm)で Tableau Server について確認してください。
- Tableau Server の[セキュリティ強化チェックリスト](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm)を参照します。
- クラウドを初めて利用する場合は、 [Google Cloud Platform 無料利用枠](https://cloud.google.com/free/)を使用してクラウドでの作業に慣れてから Tableau Server を Google Cloud Platform に展開します。
- Google Cloud Platform の [エンタープライズ企業のベスト プラクティス](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations)をご覧ください。
- Google Cloud Platform の[ネットワーク トポロジ](https://cloud.google.com/vpc/docs/vpc)とその構築方法に関する情報を参照して理解します。

## コストを低く保つ

Google Cloud Platform はクラウドベースのサービスを従量課金制で提供しています。コストは実行するサービスとその使用時間によって決まります。インスタンスのタイプとサイズの組み合わせによってコストは変化します。サービス価格の詳細については、[Google Cloud Platform の料金](https://cloud.google.com/pricing/)を参照してください。毎月の合計コストは [Google Cloud Platform 料金計算ツール](https://cloud.google.com/products/calculator/)を使用して見積もることができます。[Google Cloud Platform TCO 計算ツール](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators)を使用してオンプレミスとクラウドを比較することもできます。

使用コストを継続的に監視して管理するのに役立つよう、Google Cloud Platform の課金アラートを設定し、Google Cloud Platform の月間コストが事前に定義した支出しきい値に達したときにアラートを受け取ることができます。詳細については、Google Web サイトの[「予算とアラートの設定」](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1)を参照してください。