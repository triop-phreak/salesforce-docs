---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2d059090c7ec58c6db560069aeb3f8722f613b445b64d4548d4838ff7e7d567
title: 作業開始前に必要なもの
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30b550c8d0f128a4fed68b55902aed7c9e6cdbbf85b51d65389ae5837be5c0ae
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

AWS 上に Tableau Server を展開する前に、以下を揃えてください。

- AWS アカウント。
- Amazon EC2 のキー ペア。
    
    詳細については、AWS ウェブサイトで Windows インスタンス向け Amazon EC2 ユーザー ガイドの[「Amazon EC2 キーペアおよび Windows インスタンス」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html)を参照してください。
- Tableau Server ライセンス。
    
    - Tableau Server をスタンドアロンで展開する場合は、[営業部門](https://www.tableau.com/ja-jp/about/contact#contact_sales)に連絡してプロダクト キーを入手する必要があります。
    - クラスタ ベースの展開では、ユーザー ベースのライセンス (Tableau Server の全認証ユーザーをカバーする)、コア ベースのライセンス (最小 16 コア)、または Tableau Server サブスクリプション ライセンスが必要になります。プロダクト キーを取得するには、[営業担当者にご連絡ください](https://www.tableau.com/ja-jp/about/contact#contact_sales)。
    
    Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)を参照してください。
- (オプション) Amazon Route 53 により管理されたドメイン。
- (オプション) Tableau Server を展開する地域の AWS 証明書マネージャーにより管理された SSL 証明書。
- Amazon EC2 インスタンス上のストレージ (汎用 SSD (gp2) を推奨)。
- (オプション) ELB または Amazon Route53 を使用しない場合は、Elastic IP アドレス。