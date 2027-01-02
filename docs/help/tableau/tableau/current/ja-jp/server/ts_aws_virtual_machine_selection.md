---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67cea9f56d3a994f1bce6486d669182570fd5b1029a658748dccefd7f90e9e1c
title: AWS インスタンスの種別とサイズを選択する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d500e79a0b14fcd37cad413127709f17bc2204beb14cd2c049868e8533f1451
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# AWS インスタンスの種別とサイズを選択する

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

ワークロードに対して適切なインスタンスを選択することは、Tableau Server の展開を成功させる重要な要素です。幅広い Amazon EC2 インスタンスの種別から選択できます。すべての利用可能なインスタンスの種別とサイズを網羅したリストについては、AWS ウェブサイトの[「Amazon EC2 インスタンス 種別」](https://aws.amazon.com/ec2/instance-types/)を参照してください。

最低でも、64 ビットの Tableau Server は 4 コア CPU (8 AWS vCPU 相当) および 64 GB RAM が必要です。ただし、本番環境用の単一の Amazon EC2 インスタンスには合計 8 CPU コア (16 AWS vCPU) と 128GB の RAM が強く推奨されています。

AWS vCPU は M5、M4、C5、C4、R4、および R4 インスタンスのための 2 スレッド Intel Xeon コアのうちの単一のハイパー スレッドです。これについて簡単に考える方法としては AWS vCPU は物理的コアの半分に等しいということです。つまり、Amazon EC2 インスタンスのサイズを選択するとき、購入した、または展開しようとしているコア数を二倍にすべきです。例として、8 コア ライセンスを Tableau Server に購入しました (または 8 コアが保証される十分なアクティブ ユーザー数をサポートする必要があります)。16 vCPU を備えた Amazon EC2 インスタンス種別を選択すべきです。1 個の物理コアと等しい vCPU の数の詳細については、AWS Web サイトで[「Amazon EC2 および RDS DB インスタンス タイプ別の物理コア数」](https://aws.amazon.com/ec2/physicalcores/)を参照してください。

Windows OS はこれら 16 vCPU を 8 コアとして認識するため、ライセンス発行に関するマイナスの影響はありません。

## 開発、試験および本番環境での典型的なインスタンス種別とサイズ

- C5.4xlarge (開発環境にのみ適しています)
- m5.4xlarge (開発環境またはテスト環境にのみ適しています)
- r5.4xlarge (開発環境、テスト環境、または本番環境に適しています)

**注:** Amazon EC2 T2 インスタンスへの Tableau Server のインストールはサポートされていません。

Tableau Server でテスト済みの種々の Amazon EC2 インスタンスでのパフォーマンス比較については、[「Tableau を EC2 の速度で (英語)」](https://www.tableau.com/ja-jp/learn/whitepapers/tableau-speed-of-aws-ec2)を参照してください。

### シングル プロダクション インスタンスの推奨仕様

<table style="max-width: 100%;" class="simple-table">
                    <colgroup><col>
                    
                    <col>
                    
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody>
                        <tr>
                            <th>コンポーネント/リソース</th>
                            <th colspan="10">Amazon Web サービス</th>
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
                                <p>EBS 推奨 (SSD (gp2) または プロビジョニングされた IOPS)</p>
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