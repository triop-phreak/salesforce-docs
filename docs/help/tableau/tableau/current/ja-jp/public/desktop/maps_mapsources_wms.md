---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eed9b974d841a7130d895ce63f366fb3c453ff20d690bc8e4756c07ae1da0f5c
title: Web Map Service (WMS) サーバーの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18c0082ccef4d2090c2b53a25966583b5d0d5f70ce6f58678791eb69b4fcd452
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Web Map Service (WMS) サーバーの使用

Tableau Desktop では、Web Map Service (WMS) プロトコルを使用しているマップ サーバーに接続できます。WMS は、地理的参照画像を要求および受信するための標準プロトコルです。

WMS 1.0.0、1.1.0、または 1.1.1 標準をサポートするすべての WMS サーバーに接続できます。

## WMS サーバーへの接続

1. Tableau Desktop で、\[マップ\] > \[バックグラウンド マップ\] > WMS サーバー の順に選択します。
2. \[WMS サーバーの追加\] ダイアログ ボックスで、Tableau で接続したいサーバーの URL を入力してから、\[OK\] をクリックします。

![サーバー URL のフィールドが空になっている \[WMS サーバーの追加\] ダイアログ ボックス。](Img/map_mapsources_wms1.png)

ワークブックにはいくつでもマップ サーバーを追加できます。追加した各 WMS サーバーは、**\[バックグラウンド マップ\]** メニューのバックグラウンド マップとして表示されます。

### WMS サーバーを Tableau マップ ソースとして保存する

WMS サーバーをワークブックに追加した後、WMS サーバーは、ワークブックと共に保存され、ワークブックを共有するユーザー全員が使用できます。他のユーザーがソースにすばやく接続して自分たちのワークブックで使用できるように、WMS サーバーを Tableau マップ ソース (.tms) ファイルとして保存して他のユーザーと共有することもできます。

Tableau マップを マップ ソースとして保存する方法の詳細については、[マップ ソースの保存](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_export.htm)を参照してください。

## WMS バックグラウンド マップを使用する

WMS サーバーへ接続した後、Tableau で作成される WMS バックグラウンド マップを使用してマップ ビューを作成できます。

**WMS サーバーを使用してマップ ビューを作成するには:**

1. Tableau Desktop で \[マップ\] > \[バックグラウンド マップ\] の順に選択し、ビューで使用する WMS バックグラウンド マップを選択します。
    
    ![背景マップと GeoServer Web マップ サービスが選択された状態で展開されたマップ メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_mapsources_wms4.png)
2. 地理的フィールドをビューに追加します。
    
    詳細については、[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)を参照してください。
    
    ![米国の地図のビューに追加された 2 つの地理フィールド (国と州)。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_mapsources_wms5.png)
3. \[マップ\] > \[マップ レイヤー\] の順に選択し、ビューで表示するマップ レイヤーを選択します。
    
    詳細については、[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)を参照してください。
    
    ![ビューに適用できるマップ レイヤーのリスト。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_mapsources_wms6.png)

## パフォーマンスの考慮事項

WMS サーバーのコンテンツ、速度、パフォーマンスは、ネットワークと WMS プロバイダーに依存します。インターネット接続が中断されたり、制限されたファイアウォールの背後で作業する場合は、マップ ビューの構築中のパフォーマンスの問題を回避するため、Tableau Desktop と共にインストールされたオフライン バックグラウンド マップを使用できます。いつでも WMS サーバーに切り替えることができます。

注:オフライン バックグラウンド マップでは、最大 4 レベルのズームしかアクセスできない場合があります。詳細については、[バックグラウンド マップの選択](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources.htm)を参照してください。

## サポートされている空間的参照系

Tableau は、以下の空間参照系 (SRS)/欧州石油調査グループ (EPSG) コードのリストを自動的にサポートします。WMS サーバーが Tableau マッピング機能と互換性を持つには、次のいずれかの空間的参照系をサポートしている必要があります。

<table style="width: 100%;">
                    <colgroup><col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>Tableau でサポートされている SRS/EPSG コード:</b>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>3857 - WGS 84 / 擬似メルカトル [既定]</p>
                                <p>4326 - WGS 84</p>
                                <p>4269 - NAD83</p>
                                <p>3824 - TWD97</p>
                                <p>3889 - IGRS</p>
                                <p>4019 - GRS 80 楕円体に基づく未知のデータム</p>
                                <p>4023 - MOLDREF99</p>
                                <p>4030 - WGS 84 楕円体に基づく未知のデータム</p>
                                <p>4031 - GEM 10C 楕円体に基づく未知のデータム</p>
                                <p>4046 - RGRDC 2005</p>
                                <p>4075 - SREF98</p>
                                <p>4081 - REGCAN95</p>
                                <p>4126 - LKS94（ETRS89）</p>
                                <p>4130 - Moznet</p>
                                <p>4140 - NAD83(CSRS98)</p>
                                <p>4148 - Hartebeesthoek94</p>
                                <p>4151 - CHTRF95</p>
                                <p>4152 - NAD83（HARN）</p>
                                <p>4163 - イエメン NGN96</p>
                                <p>4166 - 韓国 1995</p>
                                <p>4167 - NZGD2000</p>
                                <p>4170 - SIRGAS 1995</p>
                                <p>4171 - RGF93</p>
                                <p>4172 - POSGAR</p>
                                <p>4173 - IRENET95</p>
                                <p>4176 - オーストラリアの南極</p>
                                <p>4180 - EST97</p>
                                <p>4189 - REGVEN</p>
                                <p>4190 - POSGAR 98</p>
                                <p>4258 - ETRS89</p>
                                <p>4283 - GDA94</p>
                                <p>4319 - KUDAMS</p>
                                <p>4612 - JGD2000</p>
                                <p>4617 - NAD83(CSRS)</p>
                                <p>4619 - SWEREF99</p>
                                <p>4627 - RGR92</p>
                                <p>4640 - RRAF 1991</p>
                                <p>4645 - RGNC 1991</p>
                                <p>4659 - ISN93</p>
                                <p>4661 - LKS92</p>
                                <p>4667 - IKBD-92</p>
                                <p>4669 - LKS94</p>
                                <p>4670 - IGM95</p>
                                <p>4674 - SIRGAS 2000</p>
                                <p>4686 - MAGNA-SIRGAS</p>
                                <p>4687 - RGPF</p>
                                <p>4693 - Nakhl-e Ghanem</p>
                                <p>4694 - POSGAR 94</p>
                                <p>4702 - モーリタニア 1999</p>
                                <p>4737 - 韓国 2000</p>
                                <p>4742 - GDM2000</p>
                                <p>4747 - GR96</p>
                                <p>4749 - RGNC91-93</p>
                                <p>4755 - DGN95</p>
                                <p>4756 - VN-2000</p>
                                <p>4757 - SVY21</p>
                                <p>4758 - JAD2001</p>
                                <p>4759 - NAD83(NSRS2007)</p>
                                <p>4761 - HTRS96</p>
                                <p>4762 - BDA2000</p>
                                <p>4763 - ピトケアン 2006</p>
                                <p>4764 - RSRGD2000</p>
                                <p>4765 - スロベニア 1996</p>
                                <p>102100 - WGS 84 Web メルカトル (補助球体)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## 関連項目:

[Mapbox マップの使用](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_mapbox.htm)

[マップ ソースの保存](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_export.htm)

[マップ ソースのインポート](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources_import.htm)

[バックグラウンド マップの選択](https://help.tableau.com/current/public/desktop/ja-jp/maps_mapsources.htm)

[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)