---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0db43ced8dcadef5c8ec6ab574b80c50622f57e4006dad0abf15a6f4a7235875
title: Alibaba ECS インスタンスの種別とサイズを選択する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6afe6ace47353938a1186926c805204739530477fd063dc6a945b4a8f8e4563b
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Alibaba ECS インスタンスの種別とサイズを選択する

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Alibaba Cloud はさまざまなサイズで多くの種別のインスタンスを提供します。ワークロードに対して適切なインスタンスを選択することは、Tableau Server の展開を成功させる重要な要素です。幅広いインスタンスから選択できます。すべての利用可能なインスタンスの種別とサイズを網羅したリストについては、Alibaba Web サイトの[「インスタンス タイプ ファミリー」](https://www.alibabacloud.com/help/doc-detail/25378.htm)を参照してください。

Tableau Server を実行できるインスタンスを選択することが重要です。インスタンスは Tableau Server のハードウェア ガイドラインを満たしている必要があります (最低 8 コア、128 GB の RAM)。

64 ビットの Tableau Server には最低でも、4 コア CPU (Alibaba Cloud Elastic Compute Service (ECS) インスタンス上の 8 vCPU に相当) と 64 GB の RAM が必要です。ただし、本番稼働用の単一の ECS インスタンスには合計 8 CPU コア (ECS インスタンス上の 16 vCPU) と 128 GB の RAM が強く推奨されています。

Windows オペレーティング システムはこれら 16 vCPU を 8 コアとして認識するため、ライセンス発行に関するマイナスの影響はありません。

## 開発、試験および本番環境での典型的なインスタンス種別とサイズ

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**注:** 一部のインスタンスのタイプはすべての地域で使用できない場合があります。

## シングル プロダクション インスタンスの推奨仕様

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    
                    <col>
                    
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody>
                        <tr>
                            <th>コンポーネント/リソース</th>
                            <th colspan="10">Alibaba Cloud</th>
                        </tr>
                        <tr>
                            <td>
                                <p>CPU</p>
                            </td>
                            <td colspan="10">
                                <p>16+ vCPU</p>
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
                                <p>SSD クラウド ディスク</p>
                                <p>SSD クラウド ディスクの詳細については、Alibaba Web サイトの<a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">「Cloud disks and Shared Block Storage」</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ディスク遅延</p>
                            </td>
                            <td colspan="10">
                                <p><b>[平均]</b> で測定して 20ms 以下。<b>転送ディスク/秒</b> Windows でのパフォーマンス カウンター。</p>
                                <p>Alibaba Cloud でのディスク遅延と IOPS との関連性の詳細については、Alibaba Web サイトの<a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">「Storage parameters and performance test」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>