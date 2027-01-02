---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac70c39e59152886ddb1fe154d6fbf26b8639fec0659637ff8ae401dd1f64c81
title: Microsoft Azure 仮想マシンの種類とサイズの選択
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7a5682a468c8301ed88373f781cd64d380183102cf706aad19fc09abf4dcd7e
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Microsoft Azure 仮想マシンの種類とサイズの選択

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Microsoft Azure は多くの種類の VM 画像をさまざまなサイズで提供しています。ワークロードに対して適切な VM 画像を選択することは、Tableau Server の展開を成功させる重要な要素です。幅広い Microsoft Azure VM 画像から選択できます。使用可能なすべての VM 画像のタイプとサイズの完全なリストについては、Microsoft Azure Web サイトの「[Virtual Machines シリーズ](https://azure.microsoft.com/ja-jp/pricing/details/virtual-machines/series/)」を参照してください。

Tableau Server を実行できる画像を選択することが重要です。VM 画像は Tableau Server [ハードウェア ガイドライン](http://www.tableau.com/ja-jp/products/techspecs#server) (最低 8 コア、128 GB の RAM) を満たしている必要があります。Azure [プレミアム ストレージ](https://docs.microsoft.com/ja-jp/azure/storage/common/storage-premium-storage)をサポートするインスタンスを選択することを推奨します。

64 ビットの Tableau Server には、最低でも 4 コア CPU (8 Azure vCPU 相当) および 64 GB RAM が必要です。ただし、本番環境用の単一の Microsoft Azure VM には、合計 8 CPU コア (16 Azure vCPU) と 128GB の RAM が強く推奨されています。

## 開発、試験および本番環境での典型的な VM 種別とサイズ

- D シリーズ – D13、D14、D16
- DS シリーズ – DS13、DS14

**注:** DS シリーズ VM をプレミアム ストレージで使用することを推奨します。これが、データベースやその他の高パフォーマンス アプリケーションには最適です。通常、D16s\_v3 または DS13\_V2 インスタンスが良い選択肢です。テストおよび概念実証には、4 コアしかない仮想マシン（DS13\_V2 など）が許容可能であると感じるかもしれません。

単一容量で十分な入力/出力 IOPS を得るために 2 または 3 ディスクを RAID 0 構成で使用して高いディスク スループットを提供します。単一容量としての 2 ディスク ストライプは、回収をホストしていないワーカー ノードの性能には十分です。Tableau Server を単一の PC で実行している場合は、その PC ではより多くのディスク操作が生じるので、3 ディスク ストライプを単一容量 (RAID 0) として使用しディスク性能を強化します。

## シングル プロダクション インスタンスの推奨仕様

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    
                    <col>
                    
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody>
                        <tr>
                            <th>コンポーネント/リソース</th>
                            <th colspan="10">Microsoft Azure</th>
                        </tr>
                        <tr>
                            <td>
                                <p>CPU</p>
                            </td>
                            <td colspan="10">
                                <p>16 vCPU コア</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>オペレーティング システム</p>
                            </td>
                            <td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 ～ 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>注:</strong>&nbsp;Windows Server 2022 は、2023.3.1 より前のバージョンではサポートされて<em>いません</em>。2023 年 4 月以降、2023 3.1 より前の Tableau Server on Windows のすべてのバージョンのインストーラーは、Windows 2022 へのインストールをブロックします。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ja-jp/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td>
                        </tr>
                        <tr>
                            <td>
                                <p>メモリ</p>
                            </td>
                            <td colspan="10">
                                <p>128+ GB RAM (vCPU あたり 4GB RAM)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ストレージ</p>
                            </td>
                            <td colspan="10">
                                <p>2 ボリューム:</p>
                                <p>オペレーティング システム用に 30～50 GiB のボリューム</p>
                                <p>Tableau Server 用に 100 GiB 以上のボリューム</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ストレージ タイプ</p>
                            </td>
                            <td colspan="10">
                                <p>プレミアム ストレージ P20 (512GB)++</p>
                                <p>詳細については、Microsoft Azure Web サイトの<a href="https://docs.microsoft.com/ja-jp/azure/storage/common/storage-premium-storage" target="_blank">「高パフォーマンスプレミアム ストレージと VM 向けの管理ディスク」</a> を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ディスク遅延</p>
                            </td>
                            <td colspan="10">
                                <p><b>[平均]</b> で測定して 20ms 以下。<b>転送ディスク/秒</b> Windows でのパフォーマンス カウンター。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>