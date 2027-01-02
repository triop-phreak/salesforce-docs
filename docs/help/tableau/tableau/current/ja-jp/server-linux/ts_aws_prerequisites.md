---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3102ab820885fb70f79b06128853e211d632d3e5ca04779ad6c56c00235189f4
title: 作業開始前に必要なもの
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8900940a3876263f4ea87dc7918f11f53b34aef1817ce151703d64f624927b77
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

AWS 上に Tableau Server を展開する前に、以下を揃えてください。

- AWS アカウント。
- Amazon EC2 のキー ペア。
    
    詳細については、AWS Web サイトで Linux インスタンス向け Amazon EC2 ユーザー ガイドの[「Amazon EC2 のキーペア」](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)を参照してください。
- Tableau Server ライセンス。
    
    - Tableau Server をスタンドアロンで展開する場合は、[営業部門](https://www.tableau.com/ja-jp/about/contact#contact_sales)に連絡してプロダクト キーを入手する必要があります。
    - クラスタ ベースの展開では、ユーザー ベースのライセンス (Tableau Server の全認証ユーザーをカバーする)、コア ベースのライセンス (最小 16 コア)、または Tableau Server サブスクリプション ライセンスが必要になります。プロダクト キーを取得するには、[営業担当者にご連絡ください](https://www.tableau.com/ja-jp/about/contact#contact_sales)。
    
    Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm)を参照してください。
- (オプション) Amazon Route 53 により管理されたドメイン。
- (オプション) Tableau Server を展開する地域の AWS 証明書マネージャーにより管理された SSL 証明書。
- Amazon EC2 インスタンス上のストレージ (汎用 SSD (gp2) を推奨)。
- (オプション) ELB または Amazon Route53 を使用しない場合は、Elastic IP アドレス。