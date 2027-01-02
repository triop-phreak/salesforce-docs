---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8481633961117f2387c20171a1cf355557e44e5244945fe65e26c5956e5db2f
title: ディスク要件
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/ja-jp/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae0767df2facfb99c79cf5c577599ada4a9ed55bcf1f2818085109635303224d
description: Understand disk space requirements for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# ディスク容量の要件

一般的に、Tableau Server で日常的な使用量を割り当てるための追加ディスク容量を推定するときには、抽出を Tableau Server にパブリッシュするかどうか、および Tableau Server へのパブリッシュを想定しているワークブック数を考慮に入れる必要があります。抽出の使用を想定している場合、Tableau では数百ギガバイト (GB) を開始容量とすることを推奨しています。抽出の使用を想定していない場合、使用量ニーズを満たすのに 50 GB 程度しか必要ないと考えられます。ドライブの空き領域アラートを設定する方法については、[「サーバー イベント通知の構成」](https://help.tableau.com/current/server/ja-jp/email.htm#drive-space)を参照してください。

Tableau Server on Linux については、[「ディスク容量の要件」](https://help.tableau.com/current/server-linux/ja-jp/requ_diskspace.htm)を参照してください。

Tableau Server では十分なディスク空き容量を確保することが重要です。Tableau Server のインストール中にノードのディスク空き容量が不足すると、Tableau Server または TSM Web UI にアクセスできないなど、パフォーマンスが不安定になる可能性があります。トラブルシューティングの手順については、[Tableau Server ノードのディスク使用量に関するトラブルシューティング](https://help.tableau.com/current/server/ja-jp/trouble_disk_space.htm)を参照してください。

ディスク空き容量の要件に影響を与える要因と、Tableau Server のインストール先として選択できる場所を以下に示します。

## ドライブのサイズとパーティションのタイプ

Tableau Server ドライブで使用されるパーティションのタイプが、Tableau Server のインストールに使用できる容量に影響を与える可能性があります。

- マスター ブート レコード (MBR) パーティションは、最大 2 テラバイト (2T) のパーティションとハード ドライブをサポートし、ブート ドライブで使用できます。
- GUID パーティション テーブル (GPT) パーティション分割は、最大 18 エクサバイトのパーティションとハード ドライブをサポートしますが、ブート ドライブでは使用できません。Tableau Server を追加のドライブにインストールする際はこれらのオプションを選択することをお勧めします。企業のディスク空き容量が大幅に拡大するため、経時的にスケールアップできるようになります。

## Tableau Server への抽出のパブリッシュ

Tableau Server にパブリッシュする抽出の数、および各抽出のサイズを考慮に入れます。いくつかの抽出を Tableau Server にパブリッシュし、使用されたディスク容量を確認することで、必要なサイズを調べることができます。このディスク容量を確認すると、今後 Tableau Server にパブリッシュする抽出の数や、既存の各抽出のサイズが増える程度を把握できます。

## 抽出の更新

抽出更新の際に一時ディレクトリで必要となる容量を考慮に入れます。一時ディレクトリは、更新時に抽出を保存する場所です。最終的な抽出ファイルのサイズに対して、最大 3 倍の容量が必要となる場合があります。

## 多数のワークブックの作成

ワークブックを使用している場合、Tableau Server にパブリッシュするワークブックの数を考慮に入れます。個々のワークブックが専有するディスク容量は少量の傾向があります。とはいえ、数千ものワークブックのパブリッシュを想定している場合には、これらのワークブックに対応できるよう追加のディスク容量を割り当てる必要があるかもしれません。

## ロギング

日々の管理とトラブルシューティングをサポートするため、Tableau Server は通常動作の一環としてログ ファイルを作成しています。ロギングの構成レベルによって異なりますが、Tableau Server コンピューターで必要なディスク容量に大きく影響する可能性があります。

## バックアップと復元のプロセス

バックアップの作成に必要な空きディスク領域は、Tableau Server リポジトリやファイル ストア サービス内のデータの量、tabadmincontroller サービスとの併置によって異なります。バックアップ中は、古い抽出をクリーンアップするためのバックグラウンド タスクが一時的に一時停止されます。つまり、バックアップの期間中は抽出を更新しても抽出ファイルがそのまま残るため、ディスク領域の使用率が増えます。バックアップに長い時間がかったり、組織で定期的に更新される抽出が多数使用されていたりする場合は、一時ディスク領域の使用率が大幅に増加します。これらの一時ファイルは、バックアップが完了すると削除されます。

次の表に、ノードがリポジトリ、ファイル ストア、コントローラー、またはそれらを組み合わせてホストするかどうかに基づいた、バックアップに必要なディスク領域を示します。マルチノードの Tableau Server 環境では、各ノードで必要なディスク空き容量を見積もる必要があります。

<table style="max-width: 100%;" class="simple-table">
                            <colgroup><col style="width: 110px;">
                            <col style="width: 110px;">
                            <col style="width: 107px;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>リポジトリ</th>
                                    <th>ファイル ストア</th>
                                    <th>コントローラー</th>
                                    <th>必要なディスク領域</th>
                                </tr>
                                <tr>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>&nbsp;</td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <p>リポジトリ データ x 3 + 250 MB</p>
                                        <p>リポジトリ データのサイズは、<code>&lt;data directory&gt;/pgsql/data/base</code> ディレクトリのサイズを確認することで見積もることができます。</p>
                                        <p>リポジトリ データの正確なサイズを取得するには、バックアップ ファイルを開き、workgroup.pg_dump ファイルのサイズを使用します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>&nbsp;</td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>&nbsp;</td>
                                    <td>
                                        <p>ファイル ストア データ x 1.5</p>
                                        <p>ファイル ストア データ (抽出、フローなど) の推量を取得するには、<code>&lt;data directory&gt;/dataengine</code> ディレクトリのサイズを確認します。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>&nbsp;</td>
                                    <td>&nbsp;</td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>リポジトリ データ x 3 + 250 MB + ファイル ストア データ x 2.5</td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>&nbsp;</td>
                                    <td>リポジトリ データ x 3 + 250 MB + ファイル ストア データ x 1.5</td>
                                </tr>
                                <tr>
                                    <td>&nbsp;</td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>リポジトリ データ x 3 + 250 MB + ファイル ストア データ x 1.5</td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>&nbsp;</td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>リポジトリ データ x 3 + 250 MB + ファイル ストア データ x 2.5</td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td style="text-align: center;">
                                        <img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt="成功を示すチェックマーク アイコン。">
                                    </td>
                                    <td>リポジトリ データ x 3 + 250 MB + ファイル ストア データ x 1.5</td>
                                </tr>
                            </tbody>
                        </table>

#### 復元のディスク空き容量の要件

データベースの復元プロセスを正常に実行するには、十分なディスク空き容量が必要です。

Tableau Server を復元するには:

- コントローラー ノードでは、バックアップ アーカイブのサイズ以上の空き領域が必要です。
- リポジトリ ノードでは、バックアップ アーカイブ内にリポジトリ データのサイズの少なくとも 3 倍 + 250 MB + pgsql データ ディレクトリに相当する空き領域が必要です。
- ファイル ストア ノードでは、バックアップ アーカイブ内にある dataengine フォルダーのサイズの少なくとも 2 倍の空き領域が必要です。

## サイトのエクスポートとインポート

サイトのエクスポートとインポートには、バックアップと復元のプロセスと同様に、十分なディスク空き容量が必要です。少なくとも、エクスポートされるファイル用に十分な空き容量が必要です。サイトのエクスポートとインポートを行うときに必要なディスク容量のガイドラインとして、バックアップと復元の要件を使用できます。

このファイルは TSM の `basefilepath.site_export.exports` 変数に定義されているディレクトリに生成されます。詳細については、「[tsm sites export](https://help.tableau.com/current/server/ja-jp/cli_sites_tsm.htm#TSMExport)」を参照してください。

ファイル パスとその変更方法の詳細については、「[tsm ファイル パス](https://help.tableau.com/current/server/ja-jp/cli_default_filepaths_tsm.htm)」を参照してください。