---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4460396b6831fc975c65edc2457b2d10108cb76d59605c1356f73248585c5e5b
title: 作業開始前に必要なもの
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f58469d2c81f792056618a495260dc03a0c0350a0e628626bcdd01ff2222e264
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# 作業開始前に必要なもの

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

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
    
    Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm)を参照してください。
- Secure Shell (SSH) クライアントまたは Remote Desktop Protocol (RDP) クライアントがお使いのコンピューターにインストールされている場合。Microsoft Windows を実行しているコンピューターから接続している場合は、[PuTTY](http://www.putty.org/) などの SSH クライアント、または [xrdp](http://www.xrdp.org/) などのデスクトップ プロトコル (RDP) クライアントをインストールして、Linux を実行している Azure VM に接続する必要があります。詳細については、Microsoft Azure Web サイトの[「リモートデスクトップを使った Azure への Linux VM のインストールと設定」](https://docs.microsoft.com/ja-jp/azure/virtual-machines/linux/use-remote-desktop)を参照してください。
- Tableau Server インストーラー。[「Tableau Server トライアル版ダウンロード」](http://www.tableau.com/ja-jp/products/server/download) ページからインストーラーをダウンロードできます。