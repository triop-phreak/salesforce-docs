---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78e2fa0bd384b1525a7967adcbc54fe32645cb4694ed35e7b9e932933c069608
title: アクションの実行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 811a753a9fe61bef2162dd2e6b20906c2e66dc0562bf97b30667c009f2eab16c
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# アクションの実行

アクションの作成方法に応じて、次の 3 つの方法のいずれかを使用してアクションを実行できます。

- ポイント - アクションを実行するビュー内のマークにポインターを合わせます。このオプションは、ダッシュボード内のハイライト アクションとフィルター アクションに対して有効に機能します。
- 選択 - アクションを実行するビュー内のマークをクリックします。このオプションは、すべてのタイプのアクションに対して有効に機能します。
- メニュー - Tableau Desktop で、ビュー内の選択したマークを右クリック (Mac では Control を押しながらクリック) して、コンテキスト メニューのオプションを選択します。Tableau Server または Tableau Cloud で、ビュー内で選択したマークを左クリック (Mac ではクリック) して、コンテキスト メニューを表示します。このオプションは、フィルター アクションと URL アクションに対して有効に機能します。

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0">
                    <colgroup><col title="1" style="width: 26;" class="Column-Column1">
                    <col title="2" style="width: 26;" class="Column-Column1">
                    <col title="3" style="width: 49;" class="Column-Column1">
                    </colgroup><tbody style="vertical-align: top;">
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><span class="uicontrol">ポイントする</span>
                            </td>
                            <td class="BodyE-Column1-Body1"><span class="uicontrol">選択する</span>
                            </td>
                            <td class="BodyD-Column1-Body1"><span class="uicontrol">メニュー</span>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/actions2.png" style="text-align: center;" alt="点の 2 つのクラスターを含む散布図。">
                            </td>
                            <td class="BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/actions4.png" style="text-align: center;" alt="点の 2 つのクラスターと 1 つのマークを選択するカーソルを含む散布図。">
                            </td>
                            <td class="BodyA-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/actions1.png" style="text-align: center;" alt="製品名、発送モード、利益、品質を示すツールヒント。">
                            </td>
                        </tr>
                    </tbody>
                </table>

すべてのワークシートとマークでリンクが常に表示可能とは限りません。リンクは、データ ソースの特定のフィールドにマッピングされているため、マッピングされたフィールドを使用するワークシートにのみ使用可能です。たとえば、緯度と経度の両方をリンクのパラメーターとして使用するハイパーリンクを追加する場合、リンクは緯度と経度をビューで使用するワークシートに対してのみ使用可能になります。さらに、リンクは関連した値を含むマークとヘッダーでのみ使用可能です。