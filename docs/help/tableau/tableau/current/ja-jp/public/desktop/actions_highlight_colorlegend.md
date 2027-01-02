---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c9ea4cbf7aeea8d04f0cd3234c9a446aaaae03f42cc1f28bf20dcd88dee8fae
title: 凡例のハイライト
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0be6ea204aff8874ab3970f7a2ccbe4092c6ff67baf3f16429bc9941da90fa3
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 凡例のハイライト

凡例のハイライトを使用して、ビュー内の特定のマークにユーザーの注意を集めることができます。凡例のハイライトをオンにすると、凡例項目に関連付けられたマークがハイライトされ、その他のマークは薄く表示されます。

1 方向 ![蛍光ペン アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/oneway_highlight_icon.png) または双方向 ![双方向の強調表示アイコン (下に線が描かれたペン)。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/twoway_highlight_icon.png) の強調表示のいずれかを有効にすると、ビュー内のマークを強調表示できます。凡例の上部のアイコンは、使用中のモードを示しています。

- 一方向ハイライトでは、凡例内の値を使用してマークをハイライトできます。
- 双方向ハイライトでは、凡例またはビューのいずれかを使用してマークをハイライトすることができます。これはデフォルトの設定です。ビューのマークをハイライトすると、凡例の一致するメンバーもハイライトされます。

また、ワークブックやシートのハイライトは、ツール バーから無効にすることもできます。この操作は、凡例上のハイライトアイコンを非表示にします。ツール バーのハイライト オプションの使用の詳細については、[\[ハイライト\] ツールバー ボタン](actions_highlight_toolbar.htm)を参照してください。

この例では、次のビューにはいくつかの製品の注文数と利益の関係が示されています。左のビューには色の凡例の標準の機能が使用され、すべてのマークは出荷モードに基づいて色分けされています。右のビューには、セカンド クラスで出荷済みの製品をコールアウトする凡例のハイライトが使用されています。

<table>
                    <tbody>
                        <tr>
                            <td style="text-align: left;"><b>通常の色の凡例</b>
                            </td>
                            <td style="text-align: left;">&nbsp;</td>
                            <td style="text-align: left;"><b>ハイライトが有効な色の凡例</b>
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/legend_highlight3.png" alt="すべてのマークが配送モードに基づいて色分けされた、Viz 内の標準の色の凡例。">
                            </td>
                            <td style="text-align: center;">&nbsp;</td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/legend_highlight4.png" alt="第二種郵便で届けられる製品に注意を喚起している Viz の凡例で、色の凡例の強調表示が有効になっています。">
                            </td>
                        </tr>
                    </tbody>
                </table>

凡例のハイライト モードと標準モードは、\[凡例\] カード メニューを使用すると簡単に切り替えることができます。色の凡例の場合、ビューのハイライトされている状態が適切な場合は、ハイライト色をカラー パレットに割り当てることができます。元の色はハイライト色に置き換えられます。

## 凡例のハイライトをオンにする

1. 凡例の上部にあるハイライト ボタン ![蛍光ペン アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/symbol_highlight.png) をクリックします。
    
    Tableau Desktop を使用している場合は、凡例カード メニューの \[選択したアイテムをハイライト\] を選択して凡例のハイライトをオンにすることもできます。
    
    この例は、色の凡例を使用してハイライトを示します。色の凡例は既定でオンになっています。
    
    ![色の凡例上の蛍光ペン アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/highlight8.png)
2. 色の凡例でアイテムを選択します。
    
    凡例のハイライトをオンにすると、色の凡例で別のアイテムを選択して、ビューの特定のデータにすばやく注目することができます。凡例のハイライトをオンにすると、ハイライト アクションが作成され、\[アクション\] ダイアログ ボックスで変更できます。

## 凡例のハイライトをオフにする

凡例の上部にあるハイライト ボタン ![蛍光ペン アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/symbol_highlight.png) をクリックします。これによりハイライトを一方向に変更し、凡例を使用してビュー内の一致するマークをハイライトできます。

### Tableau Desktop での凡例のハイライト

Tableau Desktop を使用している場合は、凡例カード メニューの \[選択したアイテムをハイライト\] を選択して凡例のハイライトをオフにすることもできます。ハイライターの凡例のハイライトをオフにすると、\[アクション\] ダイアログ ボックスからアクションが削除されます。

ビューのハイライトされている状態が適切なため、凡例のハイライト モードをオフにしても特定のメンバーをハイライトしたままにするには、ハイライト色を既存のカラー パレットに割り当てます。元の色の凡例は破棄され、ハイライト色がその凡例の新しいカラー パレットになります。

ハイライト色をカラー パレットに割り当てるには、\[色の凡例\] カード メニューの \[ハイライト色をパレットに割り当てる\] を選択します。

![パレットに強調表示色を割り当てるオプションを含むコンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/highlight6.png)