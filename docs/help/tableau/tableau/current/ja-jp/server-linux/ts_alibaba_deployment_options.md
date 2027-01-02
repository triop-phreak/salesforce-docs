---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e2c5969d7ab3b1769ca6e234b0180f9f82dc3d79e9b94fc051dd1c8df42972d
title: Alibaba Cloud 上での Tableau Server の展開オプション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e28cdbdbd011ea9534be9772eadb7e755cdb5d368fc43cf27331dd300ce17171
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Alibaba Cloud 上での Tableau Server の展開オプション

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Tableau Server は、Alibaba Cloud の Elastic Compute Service (ECS) インスタンスに展開できます。Alibaba Cloud での Tableau Server の展開は以下をサポートしています。

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server</th>
                            <th style="text-align: center;">Alibaba Cloud ECS の自己展開</th>
                        </tr>
                        <tr>
                            <td>本番環境で利用可能</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>インスタンスを置き換えずに Tableau をアップグレード</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Linux でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Windows でのインストール</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケール アップ</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>スケールアウト (ノードを追加)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>Active Directory をサポート</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                        <tr>
                            <td>持ち込みライセンス (BYOL)</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                            </td>
                        </tr>
                    </tbody>
                </table>

自己展開オプションの詳細については、以下をご覧ください。

- **Self-Deploy to Alibaba Cloud Elastic Compute Service (ECS) instance (Alibaba Cloud Elastic Compute Service (ECS) インスタンスに自己展開)** – 非常に柔軟性に優れ、Tableau Server をお使いの環境に合わせてカスタマイズできるオプションを提供します。
    
    Tableau Server を ECS インスタンスに自己展開する方法は、開発、テスト、および後に規模を大きくする可能性がありつつも小規模から始める本番環境にお勧めです。
    
    自己展開の詳細については、[「単体の Tableau Server を Alibaba Cloud に自己展開」](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_single_server.htm)を参照してください。分散環境への展開の詳細については、[「Tableau Server を分散環境の Alibaba Cloud で自己展開」](https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_multiple_server.htm)を参照してください。

Tableau Server ライセンス発行オプションの詳細については、[「ライセンス発行の概要」](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm)を参照してください。