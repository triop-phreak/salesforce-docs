---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86c1ff0aa2f6f7c0c8728b788dcb56e85f31ba3a908f73bce3a1ad4c55d13860
title: Microsoft Azure トポロジ上の Tableau Server
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e378fdcc336b4902bfdd464e17a570790c219e9bb1f59dd8b1d5e859c405b3d
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Microsoft Azure トポロジ上の Tableau Server

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server を Microsoft Azure に展開する場合、Microsoft Azure 仮想マシン (VM) では Tableau Desktop と Tableau Server の統合のレベルと深さを選択できます。Tableau Desktop およびデータ ソースからデータを抽出する機能を活用し、データと Tableau Server 間のブリッジとして機能させることができます。ユーザーのニーズに基づき、または Microsoft Azure 内に大量のデータが既にある場合、Microsoft Azure サービス全体を Tableau Server と共に活用するかもしれません。以下の図は、Tableau Desktop と Tableau Server のデータ ソース統合を示しています。

![Tableau Desktop とクラウドベースの仮想マシンを介して生データからユーザー アクセスまでのデータ変換プロセスを示す図。](/tableau/next/ja-jp/server-linux/ja-jp/Img/tableau_cloud_topology.png)

以下の図では、すべてのデータが Microsoft Azure でホストされています。構造化の有無にかかわらず、安全かつスケーラブルな方法で管理されているデータを分析できます。Microsoft Azure にあるデータのみを活用する、または Microsoft Azure 外にある管理されていないデータを活用するほか、その両方を組み合わせることもできます。このような柔軟性があり、どちらのタイプのデータも同等にサポートされていることから、組織におけるオンプレミス データからクラウドへの移行をサポートする能力が大きく強化されています。

![Azure のデータを使用して、データの収集、保存、分析、視覚化のプロセスを示す図。](/tableau/next/ja-jp/server-linux/ja-jp/Img/tableau_azure_data_sources.png)