---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46a576b17289037cf195be0ecd279922687a3a1079c07a3c0f847a104203ce35
title: AWS 上での Tableau Server 展開オプション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6121f1680fb685d0b5b2ee9b988f5837a994e71d7bcbb6944fccaa9e094f1201
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# AWS 上での Tableau Server 展開オプション

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

自前で用意した Amazon EC2 インスタンスに Tableau Server を自分で展開するか、「AWS 版 Tableau Server」クイック スタート内の AWS CloudFormation テンプレートを使って Tableau Server を展開するか、AWS Marketplace にある AWS CloudFormation テンプレートを使って Tableau Server を AWS 上に展開することができます。次の表は各オプションの違いを示しています。

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">AWS Self-Deployment</th>
                            <th style="text-align: center;">AWS Quick Start</th>
                            <th style="text-align: center;">AWS Marketplace</th>
                        </tr>
                        <tr>
                            <td>本番環境で利用可能</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/redx.png" alt="赤い X アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/redx.png" alt="赤い X アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>アップグレード可能</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Linux でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Windows でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケール アップ</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケールアウト (ノードを追加)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/redx.png" alt="赤い X アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Active Directory をサポート</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/redx.png" alt="赤い X アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/redx.png" alt="赤い X アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>持ち込みライセンス (BYOL)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>最新バージョンの Tableau をサポート</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

各展開オプションの詳細については、以下をご覧ください。

- **Amazon EC2 Instance に自己展開** – Tableau Server をご自身の環境に合わせてカスタマイズできるオプションが最も多く、柔軟性に優れています。システムをすぐに使用する場合は、代わりに「AWS 版 Tableau Server」クイック スタートや AWS Marketplace にある Tableau Server (BYOL) を使用してください。
    
    Tableau Server を Amazon EC2 インスタンスに自己展開する方法は、開発、テスト、および後にスケールアップやスケールアウトの可能性がありつつも小規模から始める本番環境にお勧めです。VM を置き換えずに Tableau Server をアップグレードできます。
    
    自己展開の詳細については、[「単体の Tableau Server を AWS に自己展開」](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_single_server.htm)を参照してください。分散環境への展開の詳細については、[「Tableau Server を AWS に分散環境で自己展開」](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_multiple_server.htm)を参照してください。
- **AWS Quick Start による Tableau Server** – AWS CloudFormation テンプレートを使用して、スタンドアロン型の Amazon EC2 インスタンス、あるいは Microsoft Windows Server、CentOS、Ubuntu Server を実行している複数のスタンドアロン型の Amazon EC2 インスタンスの単一クラスタに Tableau Server をインストールします。この展開戦略の場合、素早く環境を用意して全体のコストを抑えることができます。
    
    AWS Quick Start を使って Tableau Server を展開する方法は、開発、テスト、および後にスケールアウトの可能性がありつつも小規模から始める本番環境にお勧めです。プロダクト キーは、自分のライセンスを使用 (BYOL) するか、[営業部門に問い合わせて](https://www.tableau.com/ja-jp/about/contact#contact_sales)入手してください。VM を置き換えずに Tableau Server をアップグレードできます。Quick Start を使用して Tableau Server をインストールする方法の詳細については、[「AWS Quick Start による Tableau Server」](https://aws.amazon.com/quickstart/architecture/tableau-server/)を参照してください。
    
    AWS 版 Tableau Server のその他の特殊なクイック スタートについては、以下を参照してください。
    
    - [Cloud Analytics Modernization on AWS Quick start with Tableau Server Analystics with Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [AWS でのヘルスケアのための Tableau Server - クイックスタート: AWS での HIPAA ワークロード用ビジネスインテリジェンスのデプロイ](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **AWS Marketplace にある Tableau Server (BYOL)** – 数回クリックするだけで、AWS に Tableau Server (BYOL) の単一ノード インスタンスをインストールできます。このソリューションでは、起動時に Tableau Server を展開する AWS CloudFormation スクリプトが使用されているため、AWS クイック スタートが現在機能する方法により適合できるほか、統一されたカスタマー エクスペリエンスが保証されます。
    
    プロダクトキーについては、[営業部門](https://www.tableau.com/ja-jp/about/contact#contact_sales)に問い合わせて入手するか、Amazon EC2 インスタンス上で Tableau Server を稼働させた後に、Tableau Server ライセンスを購入し、関連するプロダクト キーをアクティブ化することができます。AWS Marketplace の詳細については、[AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5) を参照してください。AWS Marketplace にある Tableau Server には次のような制限があります。
    
    - 単一マシン、スケールアップ (垂直スケーリング) のみ。
    - Active Directory なし。ローカル認証のみ。Active Directory 認証が必要な場合は、[単体の Tableau Server を AWS に自己展開](https://help.tableau.com/current/server-linux/ja-jp/ts_aws_single_server.htm)を参照してください。
    - 最適な種類とサイズの特定の Amazon EC2 インスタンスに展開することができます。
    - Windows と Linux がサポートされます。
    - 最新バージョンの Tableau がサポートされます。
    - VM を置き換えずに Tableau Server がアップグレードされます。

Tableau Server 用のライセンス オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm)を参照してください。