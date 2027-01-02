---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff4af5a4b4ed628c55aea6259a4eb224cd42ff5655089a5d5d1121708e315f00
title: Resource Monitoring Tool の使用開始
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2a3c4f892be1568dc0f5aff83b2fc0be7fc20b3170182ddec70c2b99f9d857d
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool の使用開始

この記事は、Tableau Resource Monitoring Tool の使用を開始するときに役立ちます。Resource Monitoring Tool をインストールする前に必要な準備についての他の記事へのリンク、アップグレードの手順や他の有用なリソースへのリンク記載されています。

当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

## インストール前

### Tableau Server との製品互換性

Resource Monitoring Tool をインストールすると、サポートされている Tableau Server のバージョンを監視することができます。

次の表は、Resource Monitoring Tool (RMT) に対応する Tableau Server のバージョンを示しています。

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr>
                            <th>RMT バージョン</th>
                            <th>OS サポート</th>
                            <th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> バージョン</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>2026.2.x</td>
                            <td>Windows、Linux</td>
                            <td>2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x、2026.2.x</td>
                        </tr>
                        <tr>
                            <td>2026.1.x</td>
                            <td>Windows、Linux</td>
                            <td>2024.1.x、2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x</td>
                        </tr>
                        <tr>
                            <td>2025.3.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x、2023.1.x、2023.3.x、2024.2.x、2025.1.x、2025.3.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2025.1.x、2025.2.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x、2023.1.x、2023.3.x、2024.2.x、2025.1.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2024.2.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x、2023.1.x、 2023.3.x、2024.2.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2023.3.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x、 2023.1.x、2023.3.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2023.1.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x、2023.1.x</p>
                            </td>
                        </tr>
                        <tr>
                            <td>2022.3.x</td>
                            <td>Windows、Linux</td>
                            <td>
                                <p>2022.3.x</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Resource Monitoring Tool サーバー(RMT サーバー) とエージェントの互換性

一般的に、互換性を確保するため、同じバージョンの RMT サーバーとエージェントをインストールすることが推奨されています。RMT サーバーのバージョンと互換性のないバージョンのエージェントを使用している場合、重大なインシデントがログに記録されます。詳細については、[「エージェントのインシデント」](https://help.tableau.com/current/server/ja-jp/rmt-incidents-agents-unlicensed.htm)を参照してください。

### 概念と用語

Resource Monitoring Tool に関するトピックで使用される概念と用語を理解します。詳細については、[概念](https://help.tableau.com/current/server/ja-jp/rmt-concepts.htm)を参照してください。

### セットアップ アーキテクチャ

Resource Monitoring Tool には、Resource Monitoring Tool サーバー (RMT サーバー) とエージェントという 2 つの主要なコンポーネントがあります。RMT サーバーは独自のマシンにインストールする必要があり、エージェントは Tableau Server クラスタの各ノードにインストールします。セットアップ アーキテクチャの詳細については、[Tableau Resource Monitoring Tool のインストール](https://help.tableau.com/current/server/ja-jp/rmt-admin-installation.htm)を参照してください。

Resource Monitoring Toolセットアップの概要。次の図に、3 ノード Tableau サーバー クラスタを示します。

![運用と開発/テストの両方におけるマスター サーバーと Tableau サーバー クラスターの関係を示す図。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-setup-architecture.png)

### Resource Monitoring Tool の最小ハードウェア要件と推奨事項

Resource Monitoring Tool は、Tableau Server のインストール時に収集されたモニタリング データの処理、集計、保存、および Web インターフェイスにすべて対応します。稼働環境において、Resource Monitoring Tool をインストールするマシンは最小ハードウェア推奨事項を満たすか上回る必要があります。詳細については、[Tableau Resource Monitoring Tool の最小ハードウェア要件と推奨事項](https://help.tableau.com/current/server/ja-jp/rmt-min-hardware-req.htm)を参照してください。

### Resource Monitoring Tool のインストール前チェックリスト

Resource Monitoring Tool をインストールする前に、これらのアクション項目を確認して必要な手順 ([インストール前チェックリスト - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/ja-jp/rmt-install-checklist.htm)) を完了しておきます。

## Resource Monitoring Tool のアップグレード

Resource Monitoring Tool のアップグレード方法については、[Resource Monitoring Tool のアップグレード](https://help.tableau.com/current/server/ja-jp/rmt-admin-upgrade.htm)を参照してください。

## トラブルシューティング

サポートに問い合わせる前に、よくある質問の回答を[Tableau Resource Monitoring Tool の問題のトラブルシューティング](https://help.tableau.com/current/server/ja-jp/rmt-faq.htm)で確認してください。

## このセクションの他の記事