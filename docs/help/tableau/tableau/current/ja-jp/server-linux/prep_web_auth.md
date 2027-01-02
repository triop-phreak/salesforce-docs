---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df271d41cd405ff48bfb814338ab77e9c679dd2f56f8e6dfed81c76c02384bad
title: Web 上の Tableau Prep
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/prep_web_auth.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/prep_web_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a36c77ce34b4847ff1875ee0e9aef28e7bb92e2201c2900f09a447ae044bf574
description: Understand Tableau Prep web authoring features and deployment.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Web 上の Tableau Prep

_Windows 上の Internet Explorer 11 および Internet Explorer の互換モードはサポートされていません。_

バージョン 2020.4 以降、Tableau Prep ではフローの Web 作成がサポートされています。これにより、Tableau Prep Builder、Tableau Server、または Tableau Cloud を使用して、データのクリーニングと準備を行うフローを作成できます。また、Web 上でフローを手動で実行することができ、データ管理 は必要ありません。

Web 上でも Tableau Prep Builder の同じ機能の大部分がサポートされていますが、フローを作成して操作する場合には、いくつかの相違点があります。

> [!IMPORTANT]
> 
> **重要**: Web 上でフローを作成および編集するには、Creator ライセンスが必要です。ただし、データ管理 は、Tableau Prep Conductor を使用するか API を経由して、スケジュールに従ってフローを実行する場合にのみ必要です。Tableau Prep Conductor を使用して構成および使用する方法については、[Tableau Server](https://help.tableau.com/current/server/ja-jp/prep_publishserver_overview.htm) または [Tableau Cloud](https://help.tableau.com/current/online/ja-jp/prep_conductor_online_intro.htm) ヘルプの「Tableau Prep Conductor」を参照してください。

## インストールと展開

ユーザーが Web 上でフローを作成および編集できるようにするには、サーバーでいくつかの設定を構成する必要があります。これらの各設定の詳細については、[「Web 上でのフローの作成と操作」](https://help.tableau.com/current/server/ja-jp/web_author_flows.htm)を参照してください。

- **Web 作成**: このオプションは既定で有効になっており、ユーザーが Tableau Server または Tableau Cloud のどちらでフローを作成および編集できるかどうかを制御します。
- **今すぐ実行**: \[今すぐ実行\] オプションを使用して、ユーザーまたは管理者のみが手動でフローを実行できるかどうかを制御します。Web 上でフローを手動で実行するには、データ管理 は必要はありません。
- **Tableau Prep Conductor**: データ管理 がライセンスされている場合、このオプションを有効にすると、ユーザーはフローをスケジュールおよび追跡できます。
- **Tableau Prep 拡張機能** (バージョン 2021.2.0 以降): ユーザーが Einstein Discovery に接続してフロー内のデータに対して予測モデルを適用および実行できるかどうかを制御します。
- **自動保存**: この機能は既定で有効になっており、数秒ごとにユーザーのフロー作業を自動的に保存します。

Tableau Server では、管理者は Tableau Prep のフロー作成プロセスの構成を微調整できます。詳細については、[「Tableau Prep のフローの作成」](https://help.tableau.com/current/server/ja-jp/server_process_prep_flow_authoring.htm)を参照してください。

### サンプル データと処理の制限

Web 上のフローを操作する際のパフォーマンスを維持するために、フローに含めることができるデータの量に制限が適用されます。

以下の制限が適用されます。

- ファイルに接続する場合、最大ファイル サイズは 1 GB です。
- すべてのデータを含めるデータ サンプリング オプションは使用できません。既定のサンプル データの制限は 100 万行です。Tableau Server 管理者は、TSM を使用してデータ サンプルの制限を設定できます。詳細については、「[tsm configuration set のオプション](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#maestroappsettingssamplingmaxrowlimit)」を参照してください。Tableau Cloud では、この制限は固定されており、管理者が設定することはできません。

データ サンプルの設定については、Tableau Prep ヘルプの「[データ サンプルのサイズの設定](https://help.tableau.com/current/prep/ja-jp/prep_configure_dastaset.htm#set-your-data-sample-size)」を参照してください。

処理が遅いフローのデバッグでお困りですか? \[ヘルプ\] の \[設定とパフォーマンス\] メニューから \[クエリ ログを有効にする\] をオンにしてみてください。詳細については、「[クエリ ログを有効にする](https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging)」を参照してください。

## Web 上で利用可能な機能

Web 上でフローを作成および編集すると、ナビゲーションおよび特定の機能の可用性に多少の相違点があることがわかります。ほとんどの機能はすべてのプラットフォームで利用できますが、一部の機能は Tableau Server または Tableau Cloud で制限が設けられているか、まだサポートされていません。次の表に相違点がある機能を示します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 208px;">
                    <col style="width: 59px;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">メジャー エリア</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">例外</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>
                            </th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>
                            </th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>
                            </th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_connect.htm" target="_blank">データへの接続</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一部のコネクタは、Web 上でサポートされていない場合があります。サーバーの <span class="uicontrol">[接続]</span> ウィンドウを開いて、サポートされているコネクタを確認します。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm" target="_blank">Tableau Agent を使用して Tableau Prep フローを構築する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>バージョン 2025.2 以降、Tableau Cloud (Tableau+ が必要) と、Tableau Agent がオンの状態で Tableau Cloud に接続されている Tableau Prep Builder でサポートされます。</p>
                                <p>バージョン 2025.3 以降、Tableau Server および Tableau Prep Builder でサポートされます。これは、Tableau Agent がオンの状態で Tableau Server に接続している場合に適用されます。</p>
                                <p>詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm" target="_blank">Tableau Cloud サイトで AI を有効にする</a>」または「<a href="https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm" target="_blank">Tableau Server サイトで AI を有効にする</a>」を参照してください。</p>
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_build_flow.htm" target="_blank">フローの構築と編成</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_configure_dastaset.htm#set-your-data-sample-size" target="_blank">データ サンプルのサイズの設定</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server では、データ サンプルのサイズは、管理者が TSM コマンドを使用して設定した制限に従います。Tableau Cloud では、この制限は 1,048,576 行に固定されており、管理者が変更することはできません。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_add_input_data.htm#union-files-and-database-tables-in-the-input-step" target="_blank">インプット ステップのファイルおよびデータベース表のユニオン作成</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">インプット ユニオンは、Tableau Server や Tableau Cloud で編集または作成することはできません。Tableau Prep Builder のみ。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_clean.htm" target="_blank">データのクリーニングと加工</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_explore.htm#copy-field-values-in-the-data-grid" target="_blank">データ グリッドの値のコピー</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Prep Builder と Tableau Server ではバージョン 2022.3.から、Tableau Cloud では 2022.2 (8月) から利用可能です。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_combine.htm" target="_blank">データの集計、結合またはユニオン</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_scripts.htm" target="_blank">フローでの R および Python スクリプトの使用</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud でフローを作成または編集する場合、スクリプト ステップを追加することはできません。これは現在、Tableau Prep Builder および Tableau Server でのみサポートされています。</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_copy_reuse_steps.htm#create-reusable-flow-steps-version-201932-and-later" target="_blank">再利用可能なフロー ステップの作成</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#automatically-save-your-flows-on-the-web" target="_blank">Web 上でフローを自動的に保存する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">該当しません</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#automatic-file-recovery" target="_blank">ファイルの自動復元</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">該当しません</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">該当しません</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging" target="_blank">クエリ ログを有効にする</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#view-flow-output-in-tableau-desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> でフロー出力を表示する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#create-an-extract-to-a-file" target="_blank">抽出ファイルを作成する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#create-an-extract-to-a-microsoft-excel-worksheet" target="_blank">Microsoft Excel ワークシートへの抽出を作成する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_unavailable.png" alt="斜めの線が入った赤い円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm" target="_blank">カスタム SQL クエリへの接続</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#create-a-published-data-source" target="_blank">パブリッシュされたデータ ソースを作成する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#save-flow-output-data--to-external-databases" target="_blank">フロー出力を外部データベースに保存する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a href="https://help.tableau.com/current/prep/ja-jp/prep_predictions.htm" target="_blank">Einstein Discovery 予測をフローに追加する</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                            <td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/current/server-linux/ja-jp/Img/prep_pwa_available.png" alt="白いチェックマークが付いた緑色の円。">
                            </td>
                        </tr>
                    </tbody>
                </table>

### 自動保存と下書き作業

サーバー上でフローを作成または編集すると、数秒ごとに作業が下書きとして保存されるため、クラッシュが発生した場合や、誤ってタブを閉じた場合でも、作業が失われることはありません。

下書きは、サインインしているサーバーとプロジェクトに保存されます。下書きを別のサーバーに保存またはパブリッシュすることはできませんが、\[ファイル\] > \[Publish As (名前を付けてパブリッシュ)\] メニュー オプションを使用すると、そのサーバー上の別のプロジェクトにフローを保存できます。

![サンプル データ、フィールド名、フィールド値を含むデータ準備フロー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/prep_save_draft1.png)

下書きのコンテンツは、パブリッシュするまで自分以外のユーザーには表示できません。変更内容をパブリッシュした後にそれを元に戻す必要がある場合は、\[リビジョン履歴\] ダイアログを使用して以前パブリッシュしたバージョンを表示し、元に戻すことができます。Web 上でのフローの保存の詳細については、[「Web 上でフローを自動的に保存する」](https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#automatically-save-your-flows-on-the-web)を参照してください。

## Web上でフローをパブリッシュする

Web 上でフローをゼロから作成する場合でも、既存のフローを編集する場合でも、フローを実行する前にパブリッシュする必要があります。

- フローの下書きはサインインするサーバーにのみパブリッシュできます。
- \[ファイル\] メニューの \[Publish As (名前を付けてパブリッシュ)\] をクリックすると、下書きを別のプロジェクトにパブリッシュできます。
- フローのデータベース接続に認証資格情報を埋め込むことで、フローの実行時に認証資格情報を手動で入力しなくても、フローを実行できます。フローを開いて編集する場合は、認証資格情報を再入力する必要があります。

### 認証資格情報の埋め込み

注: 認証資格情報の埋め込みは、サーバー上でフローを実行する場合にのみ適用されます。Tableau Cloud バージョン 2025.2 以降では、すべてのデータベース接続がフローに埋め込まれているか、ユーザー プロフィールに保存されている場合、フロー所有者は、それらの接続を再認証する必要なしに、Web 作成でフローを編集できます。Tableau Server を使用している場合、データベースに接続されているフローを編集する際に、認証資格情報を手動で入力する必要があります。認証資格情報の埋め込みは、サーバー レベルまたはサイト レベルではなく、フロー レベルでのみ設定できます。

次のいずれかを実行します。

- トップ メニューから、\[ファイル\] > \[接続の認証資格情報\] > \[Embeded in Published Flow (パブリッシュされたフローへの埋め込み)\] の順に選択します。
    
    ![\[ファイル\] メニューには、\[接続の認証資格情報\] サブメニューが表示され、フローがパブリッシュされたときにデータ接続の認証資格情報をフロー内に埋め込むための \[パブリッシュされたフローに埋め込む\] が表示されています。](Img/prep_embed_credentials.png)
- フローをパブリッシュする場合は、\[認証資格情報の埋め込み\] チェック ボックスをオンにします。このオプションは、\[Publish As (名前を付けてパブリッシュ)\] を選択して新しいプロジェクトに初めてフローをパブリッシュしたとき、または他のユーザーが最後にパブリッシュしたフローを編集するときに表示されます。
    
    ![フローの名前を指定してパブリッシュするためのフィールドを含む \[名前を付けてフローをパブリッシュ\] ダイアログ。プロジェクトおよび埋め込み認証資格情報のオプションが含まれています。](Img/prep_embed_credentials_prompt.png)

### フローのパブリッシュ

フローをパブリッシュすると、それが現在のバージョンのフローになり、プロジェクトにアクセスできる他のユーザーが実行および表示できます。パブリッシュされていないフローやフローの下書きに対して行った変更内容は、フローをパブリッシュするまで自分以外のユーザーには表示できません。フローのステータスの詳細については、[「Web 上でフローを自動的に保存する」](https://help.tableau.com/current/prep/ja-jp/prep_save_share.htm#automatically-save-your-flows-on-the-web)を参照してください。

フローをパブリッシュするには、次のいずれかを実行します。

- トップメニューから、\[ファイル\] > \[パブリッシュ\] または\[ファイル\] > \[Publish As (名前を付けてパブリッシュ)\] を選択します。
    
    ![フローをパブリッシュするための \[パブリッシュ\] オプションが強調表示された Web 上の \[ファイル\] メニュー。](Img/prep_pwa_publish_menu.png)
- 上部のバーで \[パブリッシュ\] ボタンをクリックするか、ドロップダウン矢印をクリックして \[Publish As (名前を付けてパブリッシュ)\] を選択します。
    
    ![Web 上の Tableau Prep フローの上部バーに、\[パブリッシュ\] ボタンと \[名前を付けてパブリッシュ\] ボタンが表示されています。](Img/prep_pwa_publish.png)

### 実行可能なユーザー

- サーバー管理者、サイト管理者 Creator、および Creator は、完全な接続およびパブリッシュ アクセスを許可します。
- Creator は、Web 作成タスクを実行できます。