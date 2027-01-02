---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 875a63d492e99bd8aa204ee1213ae96fc8aea5cc16432aa2a74e02a01dfafe18
title: 作業開始前に必要なもの
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cb3ecbff7d984471f7979eabdb2cb22cfad795d905519e610bf13457574f9e9
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# 作業開始前に必要なもの

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Microsoft Azure 上に Tableau Server を展開する前に、以下を揃えてください。

- Microsoft Azure サブスクリプション。サブスクリプションがない場合は、 [Microsoft Azure Free Trial](https://azure.microsoft.com/ja-jp/pricing/free-trial/) Web サイトで無料トライアル版に登録できます。
- Tableau Server ライセンス。
    
    - Tableau Server をスタンドアロンで展開する場合は、[営業部門](https://www.tableau.com/ja-jp/about/contact#contact_sales)に連絡してプロダクト キーを入手する必要があります。
    - クラスタ ベースの展開では、ユーザー ベースのライセンス (Tableau Server の全認証ユーザーをカバーする)、コア ベースのライセンス (最小 16 コア)、または Tableau Server サブスクリプション ライセンスが必要になります。プロダクト キーを取得するには、[営業担当者にご連絡ください](https://www.tableau.com/ja-jp/about/contact#contact_sales)。
    
    Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)を参照してください。
- Microsoft Remote Desktop がお使いのコンピューターにインストールされている場合。Remote Desktop を使用して Tableau Server をホストしている VM にサインインできます。Remote Desktop は Windows ベースのオペレーティング システムに事前にインストール済です。Mac をお使いの場合、Remote Desktop を[Microsoft Download Center](https://www.microsoft.com/ja-jp/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab) からのクライアントとしてインストールできます。Linux を実行しているコンピューターから接続している場合は、[rdesktop](http://www.rdesktop.org/) を使用して Microsoft Windows を実行している Azure VM に接続します。詳細については、Microsoft Azure Web サイトにある[「Windows を実行している Azure 仮想マシンへの接続とログオン方法」](https://docs.microsoft.com/ja-jp/azure/virtual-machines/windows/connect-logon)を参照してください。
- Tableau Server インストーラー。[「Tableau Server トライアル版ダウンロード」](http://www.tableau.com/ja-jp/products/server/download) ページからインストーラーをダウンロードできます。