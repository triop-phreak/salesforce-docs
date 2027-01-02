---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7a5ae753b900791403969c828a0504a8e54a81bc4bf75ac07f33f64f6fc9c9d
title: Google Cloud Platform 上での Tableau Server の展開オプション
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9249a9781685e93c591113dceaa09f62f4e99191c1351d4fdfbfe31350b38663
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Google Cloud Platform 上での Tableau Server の展開オプション

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server は Google Compute Engine (GCE) 仮想マシン (VM) 上に展開できます。GCE 上での Tableau Server の展開は以下をサポートしています。

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">Google Compute Engine VM の自己展開</th>
                        </tr>
                        <tr>
                            <td>本番環境で利用可能</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>VM を置き換えずに Tableau をアップグレード</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Linux でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Windows でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケール アップ</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケールアウト (ノードを追加)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Active Directory をサポート</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>持ち込みライセンス (BYOL)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/v0.0/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

自己展開オプションの詳細については、以下をご覧ください。

- **Google Compute Engine VM に自己展開** – Tableau Server をご自身の環境に合わせてカスタマイズできるオプションが最も多く、柔軟性に優れています。
    
    Tableau Server を Google Compute Engine VM に自己展開する方法は、開発、テスト、および後に規模を大きくする可能性がありつつも小規模から始める本番環境にお勧めです。
    
    自己展開の詳細については、[「単体の Tableau Server を Google Cloud Platform に自己展開 (英語)」](https://help.tableau.com/v0.0/server-linux/ja-jp/ts_gcp_single_server.htm)を参照してください。分散環境への展開の詳細については、[「Tableau Server を Google Cloud Platform に分散環境で自己展開 (英語)」](https://help.tableau.com/v0.0/server-linux/ja-jp/ts_gcp_multiple_server.htm)を参照してください。

Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/v0.0/server-linux/ja-jp/license_server_overview.htm)を参照してください。