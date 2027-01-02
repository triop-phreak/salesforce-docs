---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5eba5304ebc65ebb42cc2232f5fe5bcbbf0bc81996a163c390ef5b4b0b8924b7
title: Tableau Content Migration Tool のインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27edc7b678007f762ef3ade9471254d3e4321556c26d06c8de96743fee008b6a
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool のインストール

Tableau Content Migration Tool のインストールは単純で簡単です。

## インストール要件

Content Migration Tool ツールは Windows コンピューターから実行され、有効な Advanced Management ライセンスがある Tableau Cloud サイトと Tableau Server 19.3 以降に接続できます。互換性のあるバージョンの詳細については、[Tableau Content Migration Tool の使用開始](https://help.tableau.com/current/server-linux/ja-jp/cmt-getting-started.htm)を参照してください。

Content Migration Tool のインストール先のコンピューターは、以下の要件を満たしている必要があります。

- Microsoft Windows 10 以降 (x64)
- Intel Core i3 または AMD Ryzen 3 (デュアル コア)
- 4 GB 以上のメモリ
- ソース サイトと展開先サイトに接続できる。コンテンツを移行するには、両方のサイトに有効な [Advanced Management](https://help.tableau.com/current/server-linux/ja-jp/itm_intro.htm) ライセンスが必要です。
- 2 GB 以上の HDD。`\temp` フォルダーを置くドライブには、1 回の移行で移行されるすべてのコンテンツのコピーを保持するのに十分なディスク容量が必要です。すべてのコンテンツはディスクにローカルに保存され、移行が完了すると削除されます。
- アプリケーションとログを保持する十分な空きディスク領域がある。

さらに、Tableau Server で REST API が有効になっていることを確認します (これが既定です)。有効かどうかを確認するには、`tsm configuration get -k api.server.enabled` コマンドを使用します。戻り値 `true` は、REST API が有効であることを意味します。REST API を有効にするには、`tsm configuration set` コマンドを使用します。詳細については、[api.server.enabled](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#rest_api_enabled)を参照してください。

## Content Migration Tool のインストール

Content Migration Tool をインストールするには

1. [Tableau Advanced Management](https://www.tableau.com/ja-jp/support/releases/server-management) ダウンロード ページから、使用している Tableau Server バージョンに対応する Content Migration Tool インストーラー (`Tabcmt-64bit-<version>.exe`) をダウンロードします。
2. Content Migration Tool セットアップ プログラムを実行します。
    
    **注:** Content Migration Tool セットアップ プログラムを実行すると、以前のバージョンが上書きされます。
3. EULA を読んだ後、\[I agree to the license terms and conditions\] を選択し、\[Install\] をクリックします。
4. \[ユーザー アカウント制御\] ダイアログが開く場合は、\[Yes\] をクリックし、インストーラーによる変更を許可します。

## Content Migration Tool のアップグレード

最新バージョンの Content Migration Tool にアップグレードすると、新しいバージョンに含まれる最新機能と修正を利用できます。

**重要:**

- Content Migration Tool セットアップ プログラムを実行すると、以前のバージョンが上書きされます。
- Content Migration Tool では、以前のバージョンのサイド バイ サイド インストールはサポートされていません。

Content Migration Tool をアップグレードするには:

1. Content Migration Tool がインストールされているマシンにログオンします。開いている Content Migration Tool のインスタンスがある場合は、移行計画を保存して、アプリケーションを終了します。
2. 「[インストールContent Migration Tool](#install-cmt)」に記載されているステップに従って、最新のインストーラーをダウンロードし、アップグレードを完了します。

## コマンド ラインからの Content Migration Tool のインストール

マシンのローカル管理者は、コマンド ラインから Content Migration Tool をインストールできます。

### スイッチのインストール

インストーラーのコマンド ラインに 1 つ以上のスイッチを指定します。例:

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table">
                        <colgroup><col>
                        <col>
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td>スイッチ</td>
                                <td>説明</td>
                                <td>コメント</td>
                            </tr>
                            <tr>
                                <td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td>
                                <td>
                                    <p>セットアップを実行して <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> をインストール、修復、またはアンインストールするか、<code>/layout</code> を使用して、指定したディレクトリにインストール バンドルの完全なローカル コピーを作成します。</p>
                                </td>
                                <td>既定では、UI とすべてのプロンプトをインストールして表示します。新規インストールでディレクトリが指定されていない場合は、<code>C:\Program Files\Tableau\Tableau Content Migration Tool</code> が使用されます。<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> が既にインストールされている場合、セットアップは現在のインストールと同じ場所を使用します。</td>
                            </tr>
                            <tr>
                                <td><code>/passive</code>
                                </td>
                                <td>
                                    <p>最小限の UI を使用してセットアップを実行します。プロンプトは表示されません。</p>
                                </td>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> は、<code>/passive</code> モードでインストールされている場合、自動的に起動しません。<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> を起動するには、アプリケーションを手動で開きます。</td>
                            </tr>
                            <tr>
                                <td><code>/quiet</code> | <code>/silent</code></td>
                                <td>
                                    <p>無人の完全なサイレント モードでセットアップを実行します。UI もプロンプトも表示されません。</p>
                                </td>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> は、<code>/silent</code> モードまたは <code>/quiet</code> モードでインストールされている場合、自動的に起動しません。<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> を起動するには、アプリケーションを手動で開きます。<p class="note"><b>注:</b>&nbsp;<code>/silent</code> または <code>/quiet</code> のいずれか (両方ではない) を使用します。</p></td>
                            </tr>
                            <tr>
                                <td><code>/norestart</code>
                                </td>
                                <td>
                                    <p>再起動が必要な場合でも、Windows を再起動せずにセットアップを実行します。</p>
                                </td>
                                <td>
                                    <p class="note"><strong>注:</strong> まれに、このオプションを使用しても再起動を抑制できない場合があります。これは、他のソフトウェアのインストール中など、以前のシステムの再起動がスキップされた場合に生じる可能性が最も高くなります。</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>

## 実行可能なユーザー

マシンで管理者アクセス権を持つユーザー。