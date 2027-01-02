---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d864bf221bcd687cd59bb580dfd069e8610d1b16a7edf79833a55cedf7335ad8
title: ストーリーの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39256fa51d69ddc6ec03b3e7c7010067c245929cf7a25e023d062d8e554cbd09
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ストーリーの作成

ストーリーを使用すると、どのように事実が結びついているか、決断がどのように成果につながっているかを説得力をもって示すことができます。その後、ストーリーを Web にパブリッシュしたり、聴衆に対してプレゼンテーションを行ったりできます。

異なるビューやダッシュボードに基づいていてそれぞれのストーリーを作成することも、同じ視覚化に基づき、別のフィルターや注釈を追加して、別の段階を表示することでストーリー全体を作成することもできます。

## ストーリー ポイントの作成

1. \[新しいストーリー\] タブをクリックします。
    
    ![新しいストーリーのアイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_new_story.png)
    
    Tableau で開始点として新しいストーリーが開かれています。
    
    ![新しいストーリーの画面。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_new_screen.png)
2. 画面の左下隅でストーリーのサイズを選択します。事前に定義されているいずれかのサイズを選択するか、次のようにカスタムのサイズをピクセル単位で設定します。
    
    ![固定のストーリー サイズの設定。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_size.png)
    
    **注:** ストーリーを作成するサイズではなく、ストーリーが閲覧されるサイズを選択します。
3. 既定では、ストーリーはシート名からタイトルを取得します。編集するには、シート タブを右クリックして \[シート名の変更\] を使用します。
    
    Tableau Desktop を使用している場合は、タイトルをダブルクリックしてストーリーの名前を変更することもできます。
4. ストーリーの構築を開始するには、左側のシートをダブルクリックしてストーリー ポイントに追加します。
    
    Tableau Desktop で、ドラッグしてシートをストーリー ポイントに移動することもできます。
    
    ![エリア タイムラインがストーリー キャンバスにドラッグされています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_first_point.png)
    
    シートをストーリー ポイントに追加する場合、そのシートは元のシートに接続されたままになります。元のシートを変更する場合、このシートを使用するストーリー ポイントに変更が自動的に反映されます。
    
    Tableau Cloud を使用して Web 上で作成している場合、元のシートで \[自動更新の一時停止\] が有効になっていると、ストーリー シートは自動更新が再開されるまで空白になります。
5. \[キャプションの追加\] をクリックしてストーリー ポイントを要約します。
    
    Tableau Desktop で閲覧者にとっての重要事項をハイライトするには、テキスト オブジェクトをストーリーのワークシートまでドラッグして、コメントを入力します。
6. ストーリー ポイントの主なアイデアをさらにハイライトするには、フィルターを交換するか、ビューのフィールドでソートします。次に、ナビゲーター ボックスの上にあるストーリー ツールバーで\[更新\]をクリックして変更を保存します。
    
    ![ストーリーの更新アイコン](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_update_or_revert.png)
7. 次のいずれかを行って、別のストーリー ポイントを追加します。
    - 次のストーリー ポイントに新しいシートを使用する場合は、\[空白\] をクリックします。
        
        ![新しいストーリーポイントを作成するプロセス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_new_blank_point.png)
    - ストーリー ポイントのカスタマイズを開始し、ナビゲーター ボックスの上にあるツールバーで **\[新規として保存\]** をクリックします。
        
        ![新しいストーリー アイコンとして保存します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_update_saveasnew.png)
    - 現在のストーリー ポイントを新しいストーリー ポイントのベースとして使用する場合は、\[複製\] をクリックします。

## レイアウト オプションの探索

\[レイアウト\] タブのオプションを使用して、ストーリーの外観を微調整できます。

1. \[レイアウト\] タブをクリックします。
2. ストーリーに最適なナビゲーターのスタイルを選択し、\[次へ\]/\[前へ\] 矢印を表示/非表示にします。
    
    ![Tableau ストーリーのレイアウト タブ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_layout_navigation.png)

## ストーリーの書式設定

### キャプションのサイズ変更 (Tableau Desktop のみ)

1 つ以上のキャプションのテキストが長すぎて、ナビゲーターの高さに収まりきらない場合があります。この場合、上下左右にキャプションのサイズを変更できます。

1. ナビゲーターでキャプションを選択します。
2. キャプションのサイズを水平方向に変更するには枠線を左右にドラッグし、垂直方向に変更するには下にドラッグします。隅を選択して斜め方向にドラッグすると、水平および垂直方向にキャプションのサイズを変更できます。
    
    ナビゲーターのすべてのキャプションが、新しいサイズに更新されます。

![ストーリー ポイントのキャプションのサイズを変更します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_format4.png)

キャプションのサイズを変更する際に選択できるのは、キャプションの左右、または下の枠線だけです。

### ダッシュボードをストーリーに合わせる

ダッシュボードをストーリーの正確なサイズに合わせることができます。たとえば、ストーリーがちょうど 800 x 600 ピクセルの場合、ダッシュボードがそのスペースの中に入るように縮小または拡大できます。

**\[サイズ\]** ドロップダウン メニューをクリックして、ダッシュボードを入れるストーリーを選択します。

![ダッシュボードをストーリーに合わせます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_format9.png)

### ストーリーの網掛け、タイトル、テキスト オブジェクトの書式設定 (Tableau Desktop のみ)

\[**ストーリーの書式設定**\] ペインを開くには、\[書式設定\] > \[ストーリー\] を選択します。

![ストーリーの書式設定ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_quick5.png)

### すべての書式設定のクリア (Tableau Desktop のみ)

- ストーリーを既定の書式設定にリセットするには、**\[ストーリーの書式設定\]** ペインの下部にある \[クリア\] ボタンをクリックします。
- 単一の書式設定をクリアするには、**\[ストーリーの書式設定\]** ペインで元に戻す書式設定を右クリック (Mac では Control を押しながらクリック) します。次に \[クリア\]を選択します。
    
    たとえば、ストーリー タイトルの配置をクリアする場合、**\[タイトル\]** セクションで **\[配置\]** を右クリック (Mac では Control を押しながらクリック) し、\[クリア\] を選択します。
    
    ![ストーリーのすべての書式設定をクリアします。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_format5.png)

## ストーリー ポイントの削除

ポイントのキャプションの上にあるツールバーで X をクリックします。

![ストーリー ポイントを削除するオプション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_delete_storypoint.png)

## ストーリーの提示

1. Tableau Desktop で、ツールバーのプレゼンテーション モード ボタン ![現在のアイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/story_present_icon.png) をクリックします。または、Tableau Cloud または Tableau Server に[ストーリーをパブリッシュ](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_share.htm)し、ブラウザーの右上隅にある \[全画面表示\] ボタンをクリックします。
2. ストーリーを確認するには、ストーリー ポイントの右側にある矢印をクリックします。または Tableau Desktop で、キーボードの矢印キーを使用します。
3. プレゼンテーション モードまたは全画面表示モードを終了するには、**Esc** を押します。