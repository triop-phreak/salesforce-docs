---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa1fbfd13dd04dca6d0ce38b1498122a3fbf8f8a643d9dce0b8b31c6a3bd59a3
title: 「データに聞く」機能に対応する同義語の追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a52d4c364f17d5f08caf9483e81807d1de47dc7d1efff29d74c12a28741d15
description: 「データに聞く」とメトリクスへの重要な変更点
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# 「データに聞く」機能に対応する同義語の追加

**「データに聞く」とメトリクスへの重要な変更点**

Tableau の「データに聞く」機能とメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、「[Tableau AI と Tableau Pulse によるデータ エクスペリエンスの再構築](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-gpt)」を参照してください。

データ ソースにある用語と同じ用語を使用しないユーザーもいるかもしれません。このため、データ ソース所有者や Tableau 管理者は、特定のデータ フィールドの名前と値に対応する同義語を追加できます。入力する同義語は組織全体が使用するため、全員がデータ分析をすばやく簡単に行えるようになります

**注:** “by (別)” や “max (最大)” などの標準的な分析用語を反映する同義語を使用することはできません。同様に、セット、ビン、クラスタ、階層、組み合わせフィールド、表計算、緯度と経度という特殊なタイプのデータに関しては同義語を作成することはできません。

## 特定のデータ ソースまたはレンズに対応するフィールドと値の同義語を追加する

1. [データ ソースまたは個々のレンズの \[「データに聞く」 (Ask Data)\] タブ](ask_data_optimize.htm#Changing)に移動します。
2. 左側のソース フィールドにカーソルを合わせ、\[フィールドの詳細を編集\] アイコン (鉛筆) をクリックします。
    
    ![1 つの値の横に編集アイコンがあるフィールドのリスト。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_synonyms.png)
3. フィールド名に対応する同義語を入力するには、\[同義語\] テキスト ボックスを使用します。
4. フィールド値に対応する同義語を入力するには、左下隅の矢印をクリックします。
    
    ![85 個の一意の値が折りたたまれて強調表示された業界フィールドの詳細ウィンドウ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_value_synonyms_collapsed.png)
    
    次に、検索ボックスを使用して特定の値を検索し、それに対応する同義語を右側に入力します。
    
    ![\[業界\] フィールドの詳細ウィンドウ。85 個の個別の値が展開され、業界の値とその同義語の例が表示されています。たとえば、貸し手と信用組合は銀行業界の同義語として表示されています。](Img/ask_data_value_synonyms_expanded.png)
    
    **ヒント:** 「データに聞く」がユーザーの質問をより適切に解釈できるよう、フィールド値に対応する同義語は一意で短いものにしてください。

## 複数のデータ ソースに対応する同義語を追加する

フィールドや値を組織全体で同じように使用している場合は、データの役割を使用して複数のデータ ソースに同じ同義語を適用します。たとえば、すべての子会社が各事業部門に同じ名称を使用している場合や、製品ラインに一貫したサブ製品のセットがある場合は、データの役割が最適な選択肢となります。

同義語にデータの役割を使用すると、Tableau Cloud や Tableau Server で一元的に管理できるため、時間を大幅に節約できます。「データに聞く」を使用して、新しいデータの役割をパブリッシュし、「データに聞く」や [Tableau Prep](https://help.tableau.com/current/prep/ja-jp/prep_validate_data.htm) で作成した既存のデータの役割を適用できます。

### 新しいデータの役割に同義語をパブリッシュする

1. 特定のデータ ソースに対して[フィールド名と値の同義語](#Add)を追加するには、いくつかの手順に従います。
2. \[データの役割\] メニューで、\[Publish Data Role (データの役割をパブリッシュ)\] を選択します。
3. 役割の名前を入力してから、\[パブリッシュ\] をクリックします。

### 既存のデータの役割から同義語を適用する

**注:** 既存のデータの役割を適用する場合は、アクセス権限のある役割のみ選択できます。

1. [データ ソースまたは個々のレンズの \[「データに聞く」 (Ask Data)\] タブ](ask_data_optimize.htm#Changing)に移動します。
2. 左側のデータ フィールドにカーソルを合わせ、\[フィールドの詳細を編集\] アイコン (鉛筆) をクリックします。
    
    ![1 つの値の横に編集アイコンがあるフィールドのリスト。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_synonyms.png)
3. \[データの役割\] メニューで \[Apply Data Role (データの役割を適用)\] を選択します。
4. 役割のリストを絞り込むには、検索語句を入力します。次に、リストから役割を選択し、\[適用\] をクリックします。  
    
    役割では同義語が灰色で表示されますが、[\[データの役割\] のページ中央で編集することができます](#Edit)。
    
    ![「業界」の同義語を表示するフィールド詳細ウィンドウ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_role_synonyms.png)
    
    灰色で表示された同義語は、\[データの役割\] ページで編集する必要があります。この例では、\[エリア\] がデータの役割から取得された値で、\[垂直方向\] は現在のデータ ソースに固有の値です。

### 適用されたデータの役割を変更したり削除したりする

**注:** 国、都道府県、市区町村などの地理的フィールドでは、組み込みのデータの役割を変更できません。

1. [データ ソースまたは個々のレンズの \[「データに聞く」 (Ask Data)\] タブ](ask_data_optimize.htm#Changing)に移動します。
2. 左側のデータ ソース フィールドにカーソルを合わせ、\[フィールドの詳細を編集\] アイコン![鉛筆アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_edit_pencil.png)をクリックします。
3. 現在適用されているデータの役割の名前をクリックし、\[Apply a Different Data Role (別のデータの役割を適用)\] や \[Remove Data Role (データの役割を削除)\] のいずれかを選択します。
    
    ![業界フィールドのデータ ロールの詳細を表示するウィンドウ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_role_menu.png)

### データの役割に対するフィールド名または値の同義語を編集する

1. [データ ソースまたは個々のレンズの \[「データに聞く」 (Ask Data)\] タブ](ask_data_optimize.htm#Changing)に移動します。
2. 左側のデータ ソース フィールドにカーソルを合わせ、\[フィールドの詳細を編集\] アイコン![鉛筆アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_edit_pencil.png)をクリックします。
3. 現在適用されているデータの役割の名前をクリックし、\[View Data Role (データの役割を表示)\] を選択します。
4. データの役割の中央ページで、次の操作を行います。
    - フィールド名の同義語を入力するには、ページ上部の \[同義語\] セクションをクリックします。次に、テキスト ボックスで同義語を追加または削除し、\[保存\] をクリックします。
        
        ![編集アイコンが付いた同義語 UI。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_role_browser.png)
    - フィールド値の同義語を編集するには、\[値\] の横にある鉛筆アイコンをクリックします。
        
        ![データ ロール値の編集アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_role_value_pencil.png)
        
        次に、\[同義語\] 列の値を編集し、\[保存\] をクリックします。値のリストが長いフィールドの場合は、右側の検索ボックスを使用して絞り込みます。
        
        ![値とその同義語を一覧表示しあテーブル。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_role_value_edit.png)