---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f20c5658a2faf2f0e28dc21e6e7810402f4c59e49c0b034f81f08b9959fe0c7
title: グループを使用したビューの色付け
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46555170b229d32a9c26a3deefbb789992bfe435e6f8d453c551e29c313dd193
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# グループを使用したビューの色付け

データ エラーの修正とディメンションの組み合わせに加えて、マークを直接選択して関連するマークのグループを視覚的に識別できます。グループを定義するときに選択できるヘッダーがない散布図またはビューで作業する場合、この方法は特に便利です。

1. キーボードの Ctrl キーまたは Shift キーを押しながら、ビューで 1 つまたは複数のマークを選択します。Mac では、Shift キーを使用します。
2. グループを作成するには、次のいずれかの操作を行います。
    
    - Tableau Desktop で、ツールバーの \[グループ\] ボタン ![ペーパークリップの添付アイコンとコンテキスト メニュー アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc1.png) をクリックするか、右クリックして \[グループ\] を選択します。
    - Tableau Server または Tableau Cloud で、ツールヒントの \[グループ\] アイコンをクリックします。
    
    ![データ ポイントの 2 つのクラスター (1 つは左下、もう 1 つは右上) と、強調表示された添付ファイル アイコンを含む散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc14.png)

選択したマークはグループ化され、その他のすべてのメンバーは "その他" のカテゴリに組み合わされます。新しいグループ フィールドが \[色\] に自動的に追加されます。\[その他\] を使用するフィールドのグループ化の詳細については、[その他のグループの作成](https://help.tableau.com/current/public/desktop/ja-jp/sortgroup_groups_creating.htm#Include)を参照してください。

![サブカテゴリごとに分割された利益と売上の関係を表示する散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc15.png)

注:フィールドが \[色\] に既にある場合は、フィールドは \[詳細\] に移動され、グループ フィールドに置き換えられます。

マークを選択してグループを作成すると、マークが複数のディメンションを表す可能性があります。たとえば、散布図に売上高に対する収益を地域とカテゴリー別に表示することができます。この場合、選択したマークは、地域とカテゴリーの両方のディメンションのメンバーを表します。選択が複数のディメンションを表す場合、\[グループ\] メニューを使用して、すべてのディメンションまたは特定のディメンションでのグループ化を選択することができます。

![添付ファイルのオプションを示すツールヒント付きの散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/ad-hoc16.png)

上記の例で、選択した 5 個のマークは地域と次のサブカテゴリーの組み合わせを表します。

- 西部、コピー機
- 西部、バインダー
- 西部、付属品
- 東部、コピー機
- 中部、コピー機
- 南部、美術品
- 南部、封筒
- 南部、ラベル
- 西部、封筒
- 西部、ラベル

下の図は、"All Dimensions (すべてのディメンション)"、"Sub-Category (サブカテゴリー)"、"Region (地域)" でのこれらのメジャーをグループ化した結果を示します。

<table class="table--plain">
                    <tbody>
                        <tr>
                            <th>すべてのディメンション</th>
                            <th>サブカテゴリー</th>
                            <th>地域</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/ad-hoc17.png" alt="サブカテゴリごとに分割された利益と売上の関係を表示する散布図。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/ad-hoc18.png" alt="データ ポイントの 2 つのクラスターを含む散布図。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/ad-hoc19.png" alt="散布図は、地域別に色分けして、利益と売上の相関関係を視覚的に表しています。">
                            </td>
                        </tr>
                        <tr>
                            <td style="vertical-align: top;">5 個のマークは組み合わされ、残りのマークは "その他" のカテゴリに追加されます。</td>
                            <td style="vertical-align: top;">3 つのサブカテゴリーに関連するすべてのマークは組み合わされ、残りすべてのマークは "その他" のカテゴリに追加されます。</td>
                            <td style="vertical-align: top;">4 つの地域に関連するすべてのマークは組み合わされ、残りすべてのマークは "その他" のカテゴリに追加されます。</td>
                        </tr>
                    </tbody>
                </table>