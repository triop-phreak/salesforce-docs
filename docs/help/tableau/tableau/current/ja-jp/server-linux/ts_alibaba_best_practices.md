---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c1d2619eb6066626692fb8b7ed5d5f4ae01a660c8e86c436bb7c34336a3e3c1
title: Tableau Server を Alibaba Cloud にインストールするためのベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae34be3496b07e55b19d13b5f1f8dd1b0fb3b1aa53a770a6138c4036e5c40d55
description: This feature is retired.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server を Alibaba Cloud にインストールするためのベスト プラクティス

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
- [「Alibaba Cloud の要件」](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_prerequisites.htm)で Tableau Server について確認してください。
- Tableau Server の[セキュリティ強化チェックリスト](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm)を参照します。
- クラウドを初めて利用する場合は、[Alibaba Cloud 無料トライアル](https://www.alibabacloud.com/campaign/free-trial)を使用してクラウドでの作業に慣れてから Tableau Server を Alibaba Cloud に展開します。
- Alibaba Cloud の[ネットワーク トポロジ](https://www.alibabacloud.com/help/doc-detail/34217.htm)とその構築方法に関する情報を参照して理解します。

## コストを低く保つ

Alibaba Cloud はクラウドベースのサービスを従量課金制で提供しています。コストは実行するサービスとその使用時間によって決まります。インスタンスのタイプとサイズの組み合わせによってコストは変化します。サービス価格の詳細については、[Alibaba Cloud の料金](https://www.alibabacloud.com/pricing)を参照してください。毎月の合計コストは [Alibaba Cloud の料金計算ツール](https://www.alibabacloud.com/pricing-calculator#/)を使用して見積もることができます。

使用コストを継続的に監視して管理するのに役立つよう、Alibaba Cloud の課金アラートを設定し、Alibaba Cloud の月間コストが事前に定義した支出しきい値に達したときにメールを送信することができます。

1. Alibaba Cloud コンソールで \[Billing Management (課金管理)\] をクリックします。
2. \[Account Overview (アカウントの概要)\] ページの \[Monthly Spending Alert (毎月の支出アラート)\] の横の \[Setting (設定)\] をクリックします。
3. \[Monthly Spending Alert (毎月の支出アラート)\] ダイアログ ボックスで毎月の支出アラートをオンにし、支出のしきい値を入力して、支出が設定したしきい値に到達するときに通知するメール受信者を設定します。
4. \[保存\] をクリックします。

支出の追跡方法の詳細については、Alibaba Web サイトの[「How to see the instance spending」](https://www.alibabacloud.com/help/doc-detail/106929.htm)を参照してください。