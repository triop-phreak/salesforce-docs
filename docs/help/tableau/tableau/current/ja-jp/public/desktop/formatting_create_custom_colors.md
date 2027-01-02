---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba91e863dfd2fd9adb0725003241e10560157ee9d0e6ec6ca4de9873799ca8aa
title: カスタム カラー パレットの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecc9155f88a25403afed31b64c7fe006f3834fdb3242b9f8d794592b196b6f64
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# カスタム カラー パレットの作成

Tableau Desktop には、データの視覚化に効果的なあらかじめデザインされたカラー パレットが多数インストールされています。また、独自のカスタム カラー パレットを作成して使用するオプションもあり、ブランディングに役立ちます。

Tableau バージョン 2025.3 以降では、Tableau Desktop での作業フローの中でカスタム カラー パレットを直接作成できます。以前のバージョンの Tableau Desktop では、お使いの Tableau バージョンと共にインストールされている preferences.tps ファイルを変更することでカスタム カラー パレットを作成できます。

Tableau バージョン 2026.1 以降、Tableau Agent 対応サイトのユーザーは、自然言語による説明を使用してカスタム カラー パレットを生成できます。たとえば、「日の出」などの特定のテーマに基づいてパレットを作成するように Tableau Agent にリクエストできます。

Tableau では、次の 3 種類のカラー パレットが提供されます。

カテゴリー: 順序を継承しない不連続フィールド (製品名やカテゴリなど) で、各アイテムに一意の色を割り当てます。

分岐: 連続フィールドでは、中立的な中間点 (白や薄い灰色など) から放射状に広がる 2 つの対照的な色を使用して、正や負の値を持つ定量データや基準値からの偏差を表示します。色の濃さは大きさを示します。

連続: 連続フィールドでは、単一の色の濃さを変化させて定量的な値の範囲を表します。これは、自然に変化しているデータ (低から高へ、すべて正、またはすべて負など) に最適です。

## Tableau ワークブックでカスタム カラー パレットを直接作成する (Tableau バージョン 2025.3 以降)

Tableau Desktop では、次の 2 つの方法でカスタム カラー パレットを作成できます。最も頻繁に使用されている方法は、\[マーク\] カードの \[色エンコード\] ボックスを使用する方法と、ツールバーから \[ワークブックの書式設定\] メニューにアクセスする方法です。

### マーク カードの \[色\] からカスタム カラー パレットにアクセスする

Tableau ワークシートで、\[マーク\] カードの \[色\] にフィールドをドラッグ アンド ドロップします。

\[マーク\] カードで \[色\] を選択します。

\[色の編集...\] を選択します。  
![\[マーク\] カードの \[色の編集\] オプション。](Img/CustomColor_EditColors.png)  

\[色の編集\] ダイアログで \[カラー パレット\] ドロップダウンを展開し、一番下までスクロールして、\[カスタム パレットの作成\] を選択します。

#### Tableau Agent でカスタム カラー パレットを生成する (Tableau バージョン 2026.1 以降)

サイトが Tableau Agent に対応している場合は、自然言語のプロンプトを使用してカスタム カラー パレットを生成できます。

サイトと Tableau Agent を接続する方法の詳細については、「[Tableau Agent を使用してビューを構築しデータを探索する](https://help.tableau.com/current/pro/desktop/ja-jp/desktop_einstein.htm#get-started-with-tableau-agent)」を参照してください。

1. 次の手順に従って、カスタム パレットを作成します。

1. \[カスタム パレットの作成\] ダイアログで、\[自動生成\] を選択します。
2. 追加したいパレットを自然言語で説明してください。たとえば、「山からの日の出」などです。
3. \[パレットの生成\] を選択します。

Tableau は、パレットの説明に基づいてカラー スウォッチを自動的に生成します。スウォッチをドラッグ アンド ドロップして並べ替えたり、スウォッチにカーソルを合わせると表示される「X」アイコンをクリックして、パレットからスウォッチを削除したりできます。ステップ 2 からステップ 4 で説明したプロセスを繰り返して、既存のセットに新しいスウォッチを追加します。

1. スウォッチの生成が完了したら、\[スウォッチの追加\] を選択します。  
      
    ![カスタム パレットを作成するワークフローでの \[スウォッチの自動生成\] ダイアログ。](Img/formatting_colorpalette_AI.png)
2. カスタム カラー パレットに名前を付けます。
3. \[保存\] をクリックします。

##### Tableau Agent でカラー パレットを生成するためのヒント

Tableau Agent にカスタム カラー パレットの生成を求めるときに最良の結果を得るには、次のガイドラインに従ってください。

- **具体的に説明する:** 単一の単語ではなく、プロンプトでテーマやカラー スキーマを詳細に説明して、エージェントにより多くのコンテキストを提供します。
- **視覚的な言語に重点を置く:** リクエストで色に直接関連する言葉を使用し、曖昧な説明を避けるようにします。
- **文字数制限に注意する:** プロンプトは最大 1,024 文字に制限されています。
- **アクセスを確認する:** Tableau Agent の機能は、サインインしたときにエージェントが有効になっているサイトのみで利用できます。アクセス エラーが発生した場合は、管理者に問い合わせて、サイトに対して機能がアクティブになっていることと、正しくログインしていることを確認してください。

**確認すべき重要な注意点:** AI が生成したパレットを追加する前に、そのパレットを確認してください。これらのパレットは、アクセシビリティ基準、色のコントラスト要件、特定の商標ガイドラインに自動的に準拠していない場合があります。スウォッチがブランディングと表示状態のニーズを満たしていることを確認してください。

#### カテゴリー別カスタム カラー パレットの作成

カテゴリー別カラー パレットには、不連続のディメンションに割り当てることのできる複数の異なる色が含まれています。たとえば、\[地域\] などの不連続ディメンションが \[色\] カードに配置されると、Tableau はカテゴリー別の色の凡例を適用します。  
![カテゴリー別カラー パレットの \[カスタム パレットの作成\] ダイアログ。](Img/CustomColor_CreateCategorical.png)  

1. カスタム カラー パレットに名前を付けます。
2. あらかじめ読み込まれているパレットに基づいてパレットを作成するか、作成しないかを選択します。
3. \[スウォッチの貼り付け\] を選択して複数の 16 進コードまたは RGB 値を入力するか、\[スウォッチの追加\] を選択して色を個別に追加します。

\[スウォッチの追加\] ダイアログでは、次の操作を実行できます。

- \[暗い\] パレットまたは \[明るい\] パレットから色を選択する
- 16進コードを入力する
- プラス記号を選択して、システムのカラー ピッカーから色を追加する  
      
    ![\[スウォッチの追加\] を選択すると開く \[色の追加\] ダイアログ ボックス。](Img/CustomColor_AddColorSwatch.png)

\[カラー ピッカー\] ダイアログでは、次の操作を実行できます。

- 16進コードを入力する
- 赤/緑/青 (RBG) と色相/彩度/明度 (HSV) の値を入力する
- カラー ピッカーのスペクトルから色を選択する  
    ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CustomColor_ColorPicker.png)

1. \[OK\] を選択します。
2. カスタム カラーパレットが完成するまでスウォッチを追加し続け、作業内容を保存します。

\[マーク\] カードの色エンコード ボックスに移動すると、カスタム カラー パレットからビジュアライゼーションのフィールドに色を割り当てることができます。

#### 連続カスタム カラー パレットの作成

連続カラー パレットには、濃度が変化する単一の色が表示されます。連続カラー レンジでは少なくとも 2 つの終了カラーを指定する必要があります。Tableau は、終了カラー間の色合いを推定します。  
  
![連続パレットの \[カスタム パレットの作成\] ダイアログ。](Img/CustomColor_CreateSequential.png)

1. カスタム カラー パレットに名前を付けます。
2. あらかじめ読み込まれているパレットに基づいてパレットを作成するか、作成しないかを選択します。
3. \[16 進コード\] フィールドに 16 進コード (# 記号なし) を入力するか、空の色スウォッチを選択してカラー ピッカーを使用するか、あるいは \[スウォッチの貼り付け\] を選択して複数の 16 進コードまたは RGB 値を入力します。

#### 分岐カスタム カラー パレットの作成

分岐パレットは 2 つの連続カラー パレットを組み合わせたもので、中央の色は同じですが、両端の色が異なります。このパレット タイプは、数値の大きさを色の濃度 (明度または暗さ) で示し、特定の色相 (オレンジや青など) はその値の範囲を示します。正の数と負の数の違いを示すには、分岐パレットが最もよく使われています。  
  
![分岐カラー パレットの \[カスタム パレット作成\] ダイアログ。](Img/CustomColor_CreateDiverging.png)

1. カスタム カラー パレットに名前を付けます。
2. あらかじめ読み込まれているパレットに基づいてカスタム パレットを作成するか、作成しないかを選択します。
3. \[16 進コード\] フィールドに 16 進コード (# 記号なし) を入力するか、空の色スウォッチを選択してカラー ピッカーを使用するか、あるいは \[スウォッチの貼り付け\] を選択して複数の 16 進コードまたは RGB 値を入力します。

#### スウォッチの貼り付け

複数の 16 進コードまたは RGB 値をカンマで区切って貼り付けると、一度に複数のスウォッチを追加できます。  
  
![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CustomColor_ImportSwatches.png)

### 書式設定メニューからカスタム カラー パレットにアクセス

1. \[書式設定\] メニューで、\[ワークブック\] を選択します。
2. \[ワークブックの書式設定\] ペインが左側の \[データ\] ペインに置き換わり、一連のドロップダウンから、ワークブック内のフォント、線のスタイル、カラー パレットを変更できます。
3. \[カラー パレット\] までスクロールし、追加するカラー パレットの種類 (\[カテゴリー\]、\[分岐\]、\[連続\]) の横にあるメニューを展開します。  
      
    ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CustomColor_ColorPalettes.png)
4. 使用可能なすべてのカラー パレットを一番下までスクロールし、\[カスタム パレットの作成\] を選択します。

### カスタム カラー パレットの削除または変更

1. Tableau ワークシートの \[マーク\] カードで \[色\] を選択します。
2. \[色の編集...\] を選択します。
3. \[色の編集\] ダイアログで、カラー パレットのドロップダウンを展開し、削除または変更するパレットを選択します。
4. カテゴリー別パレットの場合は、鉛筆アイコンを選択してパレットを変更するか、ごみ箱アイコンを選択してパレットを削除します。  
    分岐パレットまたは連続パレットの場合は、選択したパレットの右側にあるメニューを展開し、\[カスタム パレットの編集\] または \[パレットの削除\] を選択します。  
      
    ![カテゴリ別カラー パレットの編集および削除の機能を表示するために拡大された \[色の編集\] ダイアログ。](Img/CustomColor_Categorical.png)  
      
    ![カスタム パレットの変更または削除のオプションがある、定性的パレットの \[色の編集\] ダイアログ。](Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **注意**: 削除したカスタム カラー パレットは復元できません。これらは Tableau の preferences ファイルに保存されます。Tableau Desktop 内でカスタム カラー パレットを削除すると、preferences ファイルからも削除されます。

1. \[カスタム パレットの編集\] ダイアログで、スウォッチを選択して色を変更できます。パレットから色を削除するには、カーソルを合わせたときに表示される \[X\] を選択します。  
      
    ![カスタム カラー パレットからスウォッチを削除する機能。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/CustomColor_AddSwatch.png)

## preferences ファイルを変更してカスタム カラー パレットを作成する (Tableau Desktop 2025.2 以前)

Tableau Desktop 2025.2 以前のバージョンでは、Tableau に付属する preferences.tps ファイルを変更することで、独自のカスタム カラー パレットを作成および使用できます。

Preferences.tps を変更して色を追加するときは、新しい色には標準の HTML 形式 (16 進コードの #RRGGBB または 赤、緑、青の形式) を使用してください。ワークブックを保存して Tableau Desktop を再起動すると、preferences.tps に追加したカラー パレット名が \[カラー パレットの選択\] ドロップダウン リスト (\[色の編集\] ダイアログ) に表示されます。カスタム パレットは他のパレットと同じように使用できます。

### 設定ファイルについて

Preferences.tps ファイルに必要な数のカスタム パレットを追加できます。それぞれのパレットには、必要な数の色を含めることができます。各カスタム パレットに追加できる色の数に制限はありませんが、\[色の編集\] ダイアログ ボックスには 20 色しか表示されません。20 色を超える色をデータ項目に手動で割り当てる必要がある場合は、各パレットに 20 色以下のカスタム パレットを複数作成することをお勧めします。

Preferences.tps を変更して色を追加するときは、新しい色には標準の HTML 形式 (16 進コードの #RRGGBB または 赤、緑、青の形式) を使用してください。ワークブックを保存して Tableau Desktop を再起動すると、Preferences.tps に追加したカラー パレット名が \[カラー パレットの選択\] ドロップダウン リスト (\[色の編集\] ダイアログ) に表示されます。カスタム パレットは他のパレットと同じように使用できます。

**注**: Preferences.tps ファイルを編集するときは、ストレート引用符 (`' '` や `" "`) でパレット名とタイプを区切ります。スマート引用符 (“ ” や ‘ ’) は使用しないでください。

### 設定ファイルの編集

Preferences.tps ファイルは、Tableau Desktop のインストール時に作成される \[マイ Tableau リポジトリ\] フォルダーにあります。このフォルダーは、\[ドキュメント\] ディレクトリの下にあるでしょう。preferences ファイルはテキスト エディターで開いて変更できる基本的な XML ファイルです。未編集の設定ファイルは、次のようになります:

![基本的なナビゲーション オプションを備えたメモ帳の設定メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/custom_color4.png)

**設定ファイルを編集するには:**

1. \[ドキュメント\] ディレクトリの \[マイ Tableau リポジトリ\] フォルダーに移動し、テキスト エディターで **Preferences.tps** ファイルを開きます。
2. `workbook` の開始タグと終了タグの間に、以下のように `preferences` の開始タグと終了タグを挿入します。
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **注**: **Preferences.tps** ファイルには既に preferences タグが含まれているため、もう一度追加する必要はありません。

1. 次のいずれかの手順に従って、`preferences` タグの間に `color-palette` タグを挿入し、カスタム カラー パレットを作成します。例:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    カラー パレットは、カテゴリー別 (`type="regular"`)、連続 (`type="ordered-sequential"`)、または分岐 (`type="ordered-diverging"`) にすることができます。
2. パレットを追加するには、`color-palette` タグのセットをもう 1 つ追加します。
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. 新しいカラー パレットを表示するには、Tableau Desktop を再起動する必要があります。

### カテゴリー別パレットの作成

カテゴリー カラー パレットには、不連続のディメンション メンバーに割り当てることのできる複数の異なる色が含まれています。たとえば、"Region (地域)" などの不連続のディメンションを \[色\] カードに配置すると、カテゴリー別の色の凡例が使用されます。

![4 つの色分けされた領域を示す凡例。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/custom_color12.png)

preferences ファイルでは、カテゴリー別パレットは `type="regular"` です。

カスタム カテゴリー カラー パレットの作成

次の例は、カテゴリー カラー パレットを追加するために、`preferences` タグの間に追加するコマンドの例です。`type` 属性に regular が指定されているため、このパレットをカテゴリー パレットとして識別します。

**カスタム カテゴリー カラー パレットを作成するには:**

1. **Preferences.tps** ファイルで、"preferences" タグの間に、次を貼り付けます。カラー パレットの名前とタイプを区切る文字には、曲線型の引用符ではなく直線型の引用符を使うようにしてください。
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. **Preferences.tps** ファイルを保存してから、Tableau Desktop を再起動します。
3. "Superstore - Sample (スーパーストア - サンプル)" などのデータ ソースを開きます。
4. \[データ\] ペインから、**"Region (地域)"** など、選択した不連続のディメンションを **\[色\]** までドラッグします。
5. 色の凡例メニュー矢印をクリックし、**\[色の編集\]** を選択します。
    
    ![色の編集、凡例の書式設定、タイトルの表示と編集、選択したアイテムの強調表示、並べ替え、カードの非表示などのオプションを含むコンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/custom_color9.png)
6. \[色の編集\] ダイアログ ボックスのパレット ドロップダウン リストから、新しいカスタム パレットを選択します。
    
    ![データ項目を選択し、カラー パレットを割り当てるためのオプションを含む \[色の編集\] ダイアログ。](Img/custom_color13.png)
7. **\[パレットの割り当て\]** ボタンをクリックして、それぞれのフィールドにカスタム カラーを割り当てます。
8. **\[OK\]** をクリックします。
    
    ![パレットを割り当てたりリセットしたりするためのオプションを備えた、地域データの \[色の編集\] ダイアログ ボックス。](Img/custom_color5.png)

### 連続カラー パレットの作成

もう 1 つのパレットの種類として、連続カラー パレットがあります。この種類のカラー パレットは、連続フィールド (通常はメジャー) に使用します。通常、連続カラー パレットには、濃度が変化する単一の色が表示されます。

連続カラー レンジでは少なくとも 2 つの終了カラーを指定する必要があります。Tableau は、終了カラー間の色合いを推定します。

![売上データのカラー パレットを選択するためのダイアログ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/custom_color2.png)

カスタム連続カラー パレットの作成

次の例は、連続カラー パレットを追加するために、`preferences` タグの間に追加するコマンドの例です。`type` 属性に `ordered-sequential` が指定されているため、このパレットを連続パレットとして識別します。

**カスタム連続カラー パレットを作成するには:**

1. Preferences.tps ファイルで、`preferences` タグの間に次のコマンドを貼り付けます。カラー パレットの名前とタイプを区切る文字には、曲線型の引用符ではなく直線型の引用符を使うようにしてください。
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Preferences.tps ファイルを保存してから、Tableau Desktop を再起動します。
3. "Superstore - Sample (スーパーストア - サンプル)" データ ソースなどのデータ ソースを開きます。
4. \[データ\] ペインから、メジャー (**"Sales (売上)"** など) を **\[色\]** までドラッグします。
5. 色の凡例メニュー矢印をクリックし、**\[色の編集\]** を選択します。
6. \[色の編集\] ダイアログ ボックスのパレット ドロップダウン リストから、カスタム パレットを選択します。
7. ボックス内で各色のグラデーションを定義する必要がある場合は、**\[ステップド カラー\]** チェック ボックスをオンにし、\[ステップ\] テキスト ボックスに、バーに表示する色のステップ数を入力します。
8. **\[詳細\]** ボタンをクリックします。
9. **\[開始\]** チェック ボックスをオンにし、テキスト ボックスに、連続の下限の数値を入力します。
10. **\[適用\]** ボタンをクリックして結果を確認し、必要に応じて調整を行います。パレットの色は、濃い色から薄い色 (またはその逆) が、Preferences.tps ファイルで指定した順序で表示されます。Tableau の連続カラー パレットの既定では、連続の上限は濃くなり、下限は薄くなります。\[反転\] チェック ボックスをオンにすると、その逆になります。
    
    ![カラー パレット、スライダー、範囲コントロール設定を備えた \[色の編集\] ダイアログ ボックスと、カスタム パレット設定を備えたテキスト エディター。](Img/custom_color6_0.png)

### 分岐カラー パレットの作成

カラー パレットの 3 つ目の種類は、分岐カラー パレットです。分岐カラー パレットは、一方の極端からもう一方の極端へのグラデーションではなく、中央の色は同じであるが極端が異なる 2 つの連続カラー パレットのようなものです。この種類のパレットには、数値の大きさを示す色の濃度 (明暗) と、数値が含まれる範囲を示す実際の色 (オレンジまたは青) を使用して、値の 2 つの範囲が表示されます。正の数と負の数の違いを示すために、分岐パレットが最も一般的に使用されます。

![色のグラデーション スケールは、総利益が 523,589 ドルであることを示しています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/divergent_standard.png)

カスタム分岐カラー パレットの作成

次の例は、分岐カラー パレットを追加するために、`preferences` タグの間に追加するコマンドの例です。`type` 属性に ordered-diverging が指定されているため、このパレットを分岐パレットとして識別します。

**カスタム分岐カラー パレットを作成するには:**

1. **Preferences.tps** ファイルで、`preferences` タグの間に次のコマンドを貼り付けます。カラー パレットの名前とタイプを区切る文字には、曲線型の引用符ではなく直線型の引用符を使うようにしてください。
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. **Preferences.tps** ファイルを保存してから、Tableau Desktop を再起動します。
3. "Superstore - Sample (スーパーストア - サンプル)" などのデータ ソースを開きます。
4. **\[パレットの割り当て\]** ボタンをクリックします。パレットの色は、Preferences ファイルに表示される順序で使用されます。

![特定の通貨範囲で分化するカラー パレットを表示する \[色の編集\] ダイアログと、カスタム パレット設定を含むテキスト エディター。](Img/custom_color7_0.png)

### 製造中止 (クラシック) カラー パレットの使用  

バージョン 10.0 では、Tableau は新しいカラー パレットの作成、一部の既存カラー パレット (\[Tableau 10\] や \[Tableau 20\] など) の更新、およびその他のカラー パレットの廃止を行いました。廃止されたカラー パレットの使用を続けたい場合は、Preferences.tps ファイルを編集して、パレットの HEX 値を追加してください。カラー パレットは、必要な数だけ追加できます。

廃止されたカラー パレットの HEX 値

次の表は、廃止されたカラー パレットとその XML コードおよび HEX 値のリストです。廃止されたカラー パレットを復元するには、Preferences.tps ファイルでこれらのコードおよび値を使用してください。コードをそのまま使用すると、パレット名が Classic で始まり、これによってバージョン 10.0 以前のものであることが分かります。ほとんどの場合、廃止されたカラー パレットの更新版が存在します。

<table class="table--plain">
                            <colgroup><col>
                            <col>
                            </colgroup><tbody>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">バージョン 9.x のパレット名</th>
                                    <th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Version 9.x HEX 値</th>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p style="text-align: left;">Tableau 10</p>
                                        <p style="text-align: left;">今は <b>Tableau Classic 10</b> と呼ばれる。</p>
                                        <p style="text-align: left;">
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-10.png" alt="10 色のカラー パレット。">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 10 Medium</p>
                                        <p>今は <b>Tableau Classic Medium</b> と呼ばれる。</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-10-medium.png" alt="10 色のカラー パレット。">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 10 Light</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-10-light.png" alt="パステル カラー 10 色のカラー パレット。">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 20</p>
                                        <p>今は <b>ableau Classic 20</b> と呼ばれる。</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-20.png" alt="20 色のカラー パレット。">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>灰色 5</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-gray5.png" alt="グレーの色合いのカラー パレット">
                                        </p>
                                        <p><span class="uicontrol">Seattle Grays</span> に置き換え</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Color Blind 10</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-color-blind.png" alt="色覚異常にも対応したカラー パレット">
                                        </p>
                                        <p><span class="uicontrol">Color Blind</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Traffic Light</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-traffic-light.png" alt="信号機の Tableau カラー パレット。">
                                        </p>
                                        <p><span class="uicontrol">Traffic Light</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>紫 - 灰色 6</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-purple_pink_gray_6.png" alt="紫、ピンク、グレーの色合いの 6 色のカラー パレット">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>紫 - 灰色 12</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-purple_pink_gray_12.png" alt="紫、ピンク、グレーの色合いの 12 色のカラー パレット">
                                        </p>
                                        <p><span class="uicontrol">Purple-Pink-Gray</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Orange 6</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-green-orange-cyan-yellow-6.png" alt="緑、オレンジ、黄色の色合いの 6 色のカラー パレット">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Orange 12</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-green-orange-cyan-yellow-12.png" alt="緑、オレンジ、黄色の色合いの 12 色のカラー パレット">
                                        </p>
                                        <p><span class="uicontrol">Green-Orange-Teal</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue-Red 6</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-blue-red-brown-6.png" alt="青、赤、茶色の色合いの 5 色のカラー パレット">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue-Red 12</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-blue-red-brown-12.png" alt="赤、茶色、青の色合いの 12 色のカラー パレット。">
                                        </p>
                                        <p><span class="uicontrol">Blue-Red-Brown</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Cyclic</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-cyclic.png" alt="グラデーション カラー パレット">
                                        </p>
                                        <p><span class="uicontrol">Hue Circle</span> に更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-green.png" alt="緑のグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>灰色</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-gray.png" alt="グレーのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-blue.png" alt="青のグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red.png" alt="赤のグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-orange.png" alt="オレンジのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Red</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-area-red.png" alt="赤のグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Green</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-area-green.png" alt="緑のグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Brown</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-area-brown.png" alt="温かみのある茶色のグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-green.png" alt="赤から緑へのグラデーション。">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-blue.png" alt="赤から青へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Black Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-black.png" alt="赤から黒へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Red-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-area-red-green.png" alt="赤から緑へのグラデーション。">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-orange-blue.png" alt="オレンジから青へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-green-blue.png" alt="緑から青へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-white-green.png" alt="赤から白、そして緑へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Black Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-white-black.png" alt="赤から白、そして黒へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-White-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-orange-white-blue.png" alt="オレンジから白、そして青へのグラデーション">
                                        </p>
                                        <p>更新</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Black Light</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-white-black-light.png" alt="赤から白、そして黒へと移り変わる淡いグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-White-Blue Light Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-orange-white-blue-light.png" alt="オレンジから白、そして青への淡いグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Green Light Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-white-green-light.png" alt="赤から白、そして緑へと移り変わる淡いグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                        <p>Red-Green Light Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/tableau-red-green-light.png" alt="赤から緑への淡いグラデーション">
                                        </p>
                                        <p>製造中止。</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>