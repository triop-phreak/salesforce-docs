---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0341229a2154bc7d3a83d934657d08c839fe03e542a306478295806bb6e0dc73
title: サーバーのアップグレード - 最小ハードウェア推奨事項
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32499f947847d1b0cb477fccbe693fe7ea1539b5e7771ac20ab20f1faf24bee1
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# サーバーのアップグレード - 最小ハードウェア推奨事項

Tableau Server をアップグレードして稼働環境で使用するコンピューターは、ハードウェアが最低限の推奨事項を満たすか上回る必要があります。推奨事項は一般的なものです。Tableau Server インストールに必要な実際のシステム要件は、ユーザー数、抽出の数とサイズなど、多くの要因によって異なります。セットアップ プログラムにより、コンピューターが次の要件を満たしていないと判断された場合、警告が表示されますが、セットアップ プロセスは続行できます。ここに記載されている最小推奨事項は一般的なガイダンスとすることを目的としています。お使いの環境での推奨事項は異なる可能性があります。詳細については、「[推奨されるベースライン構成](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm)」トピックの「[ハードウェア推奨事項](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm#hardware-recommendations)」セクションを参照してください。

<table class="table--plain">
                    <colgroup><col>
                    <col style="width: 214px;">
                    <col>
                    <col>
                    <col>
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>インストールの種類</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>プロセッサー</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>CPU</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>RAM</i>
                                </p>
                            </th>
                            <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                <p><i>空きディスク領域</i>
                                </p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">
                                <p>シングル ノード</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>64 ビット (x86_64 チップセット)</li>
                                    <li>SSE4.2 および POPCNT 命令セットをサポートする必要があります</li>
                                    <li>ARM ベースのプロセッサーはサポートされていません</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>8 コア (16vCPU)、2.0 GHz 以上</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>バージョン 2022.3 以降:</p>
                                <ul>
                                    <li>128 GB</li>
                                </ul>
                                <p>バージョン 2021.4.0 から バージョン 2022.1.x:</p>
                                <ul>
                                    <li>64 GB</li>
                                </ul>
                                <p>バージョン 2021.3.x 以前:</p>
                                <ul>
                                    <li>32 GB</li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>50 GB</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Tableau Server インストールに Tableau Prep Conductor を追加する場合、2 番目のノードを追加し、これを Tableau Server Prep Conductor の実行専用にすることをお勧めします。このノードには最低 4 コア (8 vCPU)、RAM 16 GB が必要です。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">推奨されるスワップ メモリ: Windows の既定のページ ファイル設定。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p>マルチノードおよびエンタープライズ展開</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4">
                                <p colspan="4">技術的ガイダンスについては Tableau にお問い合わせください。</p>
                                <p>ノードは最小ハードウェア推奨事項を満たしているか、それを超える必要があります。ただし、次の場合は除きます。</p>
                                <ul>
                                    <li>
                                        <p>バックグラウンダーのインスタンスを最大 2 つ実行している専用バックグラウンダー ノード: 4 コアは許容可能。</p>
                                    </li>
                                    <li>
                                        <p>Tableau Prep Conductor の専用ノード: 最低 4 コア (8 vCPU)、RAM 16 GB。</p>
                                    </li>
                                    <li>
                                        <p>独立したゲートウェイの専用ノード: 最低 2 コア (4 vCPU)、8 GB の RAM、および 100 GB の空きディスク領域。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

**重要:**ディスク領域の要件は TSM を初期化するまでは確認できません。

- 空きディスク容量は、Tableau Server セットアップ プログラムの解凍後に計算されます。セットアップ プログラムでは約 1 GB の容量を使用します。抽出を使用するかどうかなどさまざまな要因に応じて、追加ディスク領域の割り当てが必要になる場合があります。
- **外部ファイル ストアに対するネットワーク接続ストレージ領域の要件:** [外部ファイル ストアを使用した Tableau Server](https://help.tableau.com/current/server/ja-jp/server_external_filestore_storage.htm) を構成する場合は、ネットワーク接続ストレージ専用のストレージ領域の容量を見積もる必要があります。
    
    ストレージ サイズの見積もり: パブリッシュと抽出更新に必要なストレージの容量を考慮する必要があります。さらに、トピック[オプション 2: リポジトリを個別にバックアップする](https://help.tableau.com/current/server/ja-jp/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)で説明されているように、リポジトリのバックアップを個別に実行するオプションを特に選択しない限り、リポジトリのバックアップ サイズも考慮する必要があります。
    
    - 抽出:
        - Tableau Server にパブリッシュする抽出の数、および各抽出のサイズを考慮に入れます。いくつかの抽出を Tableau Server にパブリッシュし、使用されたディスク容量を確認することで、必要なサイズを調べることができます。このディスク容量を確認すると、今後 Tableau Server にパブリッシュする抽出の数や、既存の各抽出のサイズが増える程度を把握できます。
        - 抽出更新の際に一時ディレクトリで必要となる容量を考慮に入れます。一時ディレクトリは、更新時に抽出を保存する場所です。最終的な抽出ファイルのサイズに対して、最大 3 倍の容量が必要となる場合があります。
    - リポジトリのバックアップ:
        - リポジトリ データのサイズは、`<data directory>/pgsql/data/base` ディレクトリのサイズを確認することで見積もることができます。
        - リポジトリ データの正確なサイズを取得するには、バックアップ ファイルを開き、`workgroup.pg_dump` ファイルのサイズを確認します。
- コア数は "物理" コアに基づいています。物理コアは実際のサーバー ハードウェアまたは仮想マシン (VM) 上のコアを表す場合があります。コア数のカウントの目的でのハイパー スレッドは無視されます。
- 表示されている RAM はシングルノード インストールでの最小限の推奨です。たとえば、アクティビティ、ユーザー数、バックグラウンド ジョブなどに応じて、RAM が増えるとインストールの機能が向上する場合があります。

推奨事項の全リストと最小要件を確認するには、[Tableau Server の最小ハードウェア要件と推奨事項](https://help.tableau.com/current/server/ja-jp/server_hardware_min.htm)を参照してください。Tableau がスケーラビリティのテストのために内部で使用するハードウェア仕様については、「[本番環境インストールに関するハードウェアの推奨事項](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm#Hardware)」を参照してください。

クラウドでの Tableau Server のハードウェア推奨事項については、以下を参照してください。

- [AWS インスタンスの種別とサイズを選択する](https://help.tableau.com/current/server/ja-jp/ts_aws_virtual_machine_selection.htm)
- [Google Compute Engine 仮想マシンの種別とサイズを選択する](https://help.tableau.com/current/server/ja-jp/ts_gcp_virtual_machine_selection.htm)
- [Microsoft Azure 仮想マシンの種類とサイズの選択](https://help.tableau.com/current/server/ja-jp/ts_azure_virtual_machine_selection.htm)

## コンピューター ハードウェアの決定

Tableau Server セットアップ プログラムは、コンピューターが保持できるコアの数を判断するため、オペレーティング システムにクエリを送ります。セットアップ プログラムがコンピューターで検出したハードウェア情報を表示するには、Tableau Server がインストールされているコンピューターの次のフォルダーにある `tabadmin.log` ファイルを開きます。

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

`tabadmin.log` ファイルで、次のような行を探します。これらのラインは、セットアップ プログラムで検出された物理コアと論理コアについての情報や、ライセンス発行に使用されるコアの数の判断に使用される情報を提供します。

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### お使いのコンピューター上のコアの数を手動で決定する

**注:** この手順は、Microsoft で非推奨になった WMIC を使用してコアの数を決定する古いプロセスに代わるものです。

サーバーが保持する物理コアの数を手動で決定するには、Powershell を使用できます。これはコンピューターが Tableau Server インストールの最小ハードウェア要件を満たしているかどうかわからない場合に便利です。

1. Powershell を開きます。
2. 次のコマンドを入力します。これにより、論理プロセッサーと物理コアが一覧表示されます。
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![コマンド プロンプト ウィンドウには、コンピューターの CPU のデバイス ID とコアの数が表示されています。](/tableau/current/ja-jp/server/ja-jp/Img/server_hardware_cores-powershell.jpg)
    
    上の例では、サーバーには合計 18 個の物理コアがあるため、結果として 36 個の論理コアとなります。

続けて、「[サーバーのアップグレード - 変更された内容の確認](https://help.tableau.com/current/server/ja-jp/server-upgrade-prepare-whats-changed.htm)」を行います。