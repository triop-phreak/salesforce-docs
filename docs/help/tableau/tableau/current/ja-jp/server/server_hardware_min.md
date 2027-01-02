---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0711f2e18943821b36373417db808b1739cfafe3bcabb46873177aef799e86c8
title: Tableau Server の最小ハードウェア要件と推奨事項
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 080005304a415aebcc94fc8936f497bdb5317e0b90a37c62ee2dd2e72db8aeb5
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の最小ハードウェア要件と推奨事項

次の最小ハードウェア要件は、物理ハードウェアおよび仮想マシン (VM) を含め、Tableau Server を実行中のすべてのコンピューターに適用されます。

- **インストールの最小要件**は、Tableau Server をインストールするために、コンピューターに装備されている必要がある最小限のハードウェアです。テストするだけの場合でも、これらの値を備えたサーバーで Tableau Server を実行することはお勧めしません。ライセンスされている使用中の機能によっては、パフォーマンスが低下し、実用的なエクスペリエンスが得られない場合があります。場合によっては、Tableau Server は少なくとも 20 GB のメモリがないと起動しないことがあります。
    
    プロトタイピングと概念実証 (PoC) テストには、Tableau Cloud を使用することをお勧めします。これにより、適切なサイズのハードウェアで Tableau Server を体験する機会が得られます。
- **本番環境の最小推奨事項**は最小インストール要件よりも厳格であり、ほとんどの本番ノードへのインストールに使用する必要がある最小ハードウェア構成を表しています。コンピューターが最小インストール要件を満たしているが、これらの推奨事項は満たさない場合、セットアップ プログラムによって警告されますが、インストールは続行できます。特定のタスクやバックグラウンダーなどのプロセス専用の特定のノードまたは Prep の場合は、この最小推奨事項を満たさないサーバーを使用できる場合があります。
    
    ここに記載されている最小推奨事項は一般的なガイダンスとすることを目的としています。お使いの環境での推奨事項は異なる可能性があります。詳細については、「[推奨されるベースライン構成](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm)」トピックの「[ハードウェア推奨事項](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm#hardware-recommendations)」セクションを参照してください。

また、Tableau Server は、データベースやアプリケーション サーバーなどのように、リソースを大量に消費するアプリケーションを実行している物理コンピューターや VM インスタンス、あるいは共有リソースを使用している VM インスタンスにはインストールしないでください。

**注:** コンピューターが最小ハードウェア要件を満たしていながらコア数が 8 未満、システム メモリが 16 GB に満たないコンピューターに Tableau Server をインストールする場合、すべてのプロセスの既定数は設計により各プロセスの 1 つに減らされます。プロセスの詳細については、[サーバー プロセスの制限](https://help.tableau.com/current/server/ja-jp/distrib_process.htm)を参照してください

Tableau Server on Linux については、[「Tableau Server の最小ハードウェア要件と推奨事項」](https://help.tableau.com/current/server-linux/ja-jp/server_hardware_min.htm "新しいブラウザー タブでトピックを開く")を参照してください。

## インストールの最小ハードウェア要件

Tableau Cloud を使用して、概念実証 (PoC) テストまたはプロトタイピングを実行することを強くお勧めします。これにより、十分なリソースを備えたシステムで実行できるようになります。

Tableau Server をインストールまたはアップグレードするコンピューターは、最小ハードウェア インストール要件を満たす必要があります。セットアップ プログラムにより、コンピューターが以下の要件を満たしていないと判断された場合は、Tableau Server をインストールできません。これらの要件を満たすことは、Tableau Server のテストで優れたエクスペリエンスを保証するものではありません。

セットアップ プログラムによるハードウェアの決定の詳細については、[コンピューター ハードウェアの決定](#Determin)を参照してください。

**最小ハードウェア要件**

これらの最小要件は、Tableau Server をインストールするためのものです。テストの成功や正常な使用を保証するためのものではありません。本番環境の最小推奨事項については、「[本番環境の最小ハードウェア推奨事項](#MinRecs)」を参照してください。

<table class="table--plain">
                        <colgroup><col style="width: 20%;">
                        <col style="width: 8%;">
                        <col style="width: 10%;">
                        <col style="width: 6%;">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">
                                    <p><em>プロセッサー</em>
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
                                <td>
                                    <ul>
                                        <li>64 ビット (x64 チップセット)</li>
                                        <li>SSE4.2 および POPCNT 命令セットをサポートする必要があります</li>
                                        <li>ARM ベースのプロセッサーはサポートされていません</li>
                                    </ul>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>4 コア (8 vCPU)</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>バージョン 2022.3 以降:</p>
                                    <ul>
                                        <li>64 GB - 最初のノード</li>
                                        <li>16 GB - 追加ノード</li>
                                    </ul>
                                    <p>バージョン 2022.1 以前:</p>
                                    <ul>
                                        <li>16 GB - すべてのノード</li>
                                    </ul>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                    <p>15 GB</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

- 空きディスク容量は、Tableau Server セットアップ プログラムの解凍後に計算されます。セットアップ プログラムでは約 1 GB の容量を使用します。抽出を使用するかどうかなどさまざまな要因に応じて、追加ディスク領域の割り当てが必要になる場合があります。
- コア数は "物理" コアに基づいています。物理コアは実際のサーバー ハードウェアまたは仮想マシン (VM) 上のコアを表す場合があります。コア数のカウントの目的でのハイパー スレッドは無視されます。

## 本番環境の最小ハードウェア推奨事項

本番環境において、Tableau Server をインストールまたはアップグレードするコンピューターは、ほとんどの場合、最小ハードウェア推奨事項を満たすか上回る必要があります。推奨事項は一般的なものです。Tableau Server のインストールに必要な実際のシステム要件は、ユーザー数、抽出の数とサイズ、ライセンスされている機能など、多くの要因によって異なります。セットアップ プログラムにより、コンピューターが以下の推奨事項を満たしていないと判断された場合、警告が表示されますが、インストール プロセスは続行できます。詳細については、「[本番環境インストールに関するハードウェアの推奨事項](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm#Hardware)」を参照してください。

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

推奨事項の全リストと最小要件を確認するには、[Tableau Server の最小ハードウェア要件と推奨事項](#)を参照してください。Tableau がスケーラビリティのテストのために内部で使用するハードウェア仕様については、「[本番環境インストールに関するハードウェアの推奨事項](https://help.tableau.com/current/server/ja-jp/server_baseline_config.htm#Hardware)」を参照してください。

クラウドでの Tableau Server のハードウェア推奨事項については、以下を参照してください。

- [AWS インスタンスの種別とサイズを選択する](https://help.tableau.com/current/server/ja-jp/ts_aws_virtual_machine_selection.htm)
- [Google Compute Engine 仮想マシンの種別とサイズを選択する](https://help.tableau.com/current/server/ja-jp/ts_gcp_virtual_machine_selection.htm)
- [Microsoft Azure 仮想マシンの種類とサイズの選択](https://help.tableau.com/current/server/ja-jp/ts_azure_virtual_machine_selection.htm)

## コンピューター ハードウェアの決定

Tableau Server セットアップ プログラムは、コンピューターが保持できるコアの数を判断するため、オペレーティング システムにクエリを送ります。セットアップ プログラムがコンピューターで検出したハードウェア情報を表示するには、Tableau Server がインストールされているコンピューターの次のフォルダーにある `app-install.log` ファイルを開きます。

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

`app-install.log` ファイルで、次のような行を探します。これらの行から、セットアッププログラムで検出された物理コアの情報や、ライセンス発行に使用されているコア数を決定するために使用された物理コアの情報、および検出されたシステム メモリの量についての情報が得られます。

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### お使いのコンピューター上のコアの数を手動で決定する

**注:** この手順は、Microsoft で非推奨になった WMIC を使用してコアの数を決定する古いプロセスに代わるものです。

サーバーが保持する物理コアの数を手動で決定するには、Powershell を使用できます。これはコンピューターが Tableau Server インストールの最小ハードウェア要件を満たしているかどうかわからない場合に便利です。

1. Powershell を開きます。
2. 次のコマンドを入力します。これにより、論理プロセッサーと物理コアが一覧表示されます。
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![コマンド プロンプト ウィンドウには、コンピューターの CPU のデバイス ID とコアの数が表示されています。](/tableau/current/ja-jp/server/ja-jp/Img/server_hardware_cores-powershell.jpg)
    
    上の例では、サーバーには合計 18 個の物理コアがあるため、結果として 36 個の論理コアとなります。