---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e25b51bfdd38b7bfb7ef9048fabb3becb28279e67530f475d5131e917397d50
title: Bridge サイト容量
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_site_capacity.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_site_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bd04fd152d09075d3f8b69d44d9878f9e3230b54fe32e1ca0387d2299320018
description: Understand how Tableau Bridge affects site storage capacity.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge サイト容量

1 つのサイトでワークブックや抽出に使用できるストレージには、1 TB の制限があります。非標準エディションまたはアドオンで追加の容量を利用できます。サイトにパブリッシュされた個々のワークブックまたはデータ ソース (ライブまたは抽出) の最適な最大サイズは 25 GB です。

Tableau Bridge はサイトの容量に影響を与える可能性があります。

- Tableau Bridge によって生成された抽出は、サイトのストレージ容量に影響を与えます。
- Bridge を通じて抽出される仮想接続と埋め込みデータ ソースも、サイトの容量に影響を与えます。これは、データが Tableau Cloud のバックグラウンダーによって処理されるためです。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">容量のタイプ</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Bridge はサイト容量に影響を与えるか?</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="2" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ストレージ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サイト</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>はい (抽出)。<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#storage" class="xref">ストレージ</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々のワークブック、パブリッシュされたデータ ソース、またはフローのサイズ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>はい。「<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#storage" class="xref">ストレージ</a>」を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>Bridge を使用したパブリッシュ済みデータ ソースの抽出</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日次更新</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">いいえ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時更新</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>いいえ</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々の更新ランタイム</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">いいえ</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><b>Bridge を使用した仮想接続と埋め込みデータ ソース</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日次更新</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">はい。「<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#extracts" class="xref">抽出 - 日次、ランタイム、メモリの使用量</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">同時更新</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">はい、<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#extracts" class="xref">抽出の並列処理</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々の更新ランタイム</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">はい。「<a href="https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_site.htm#extracts" class="xref">抽出 - 日次、ランタイム、メモリの使用量</a>」を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                            <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                        </tr>
                    </tbody>
                </table>