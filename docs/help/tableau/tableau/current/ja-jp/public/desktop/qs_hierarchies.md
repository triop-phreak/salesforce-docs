---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc6e119617d23845a8d42adc46b064fdfe35bfe57af4dafae040ae9271ac5273
title: 階層の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3261cfecaa4ab293e40bc98f15bbea4993d146916180cdbe0e49a4df4b7cb7d5
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 階層の作成

データ ソースに接続すると、viz を簡単に絞り込めるように Tableau で日付フィールドが自動的に階層に分割されます。また、独自のカスタム階層を作成することもできます。たとえば、"Region (地域)"、"State (州)"、"County (郡)" という一連のフィールドがある場合、viz のレベル間をすばやくドリル ダウンできるようにこれらのフィールドから階層を作成することができます。

## 階層を作成する

階層を作成するには

1. \[**データ**\] ペインで、フィールドをドラッグして別のフィールドの上部に直接ドロップします。  
    
    **注:** フォルダー内にフィールドから階層を作成する場合、フィールドを右クリック (Mac では Control を押しながらクリック) し、**\[階層の作成\]** を選択します。
2. プロンプトが表示されたら、階層の名前を入力し、\[OK\] をクリックします。
3. 必要に応じ、別のフィールドを階層にドラッグします。また、階層のフィールドを新しい位置にドラッグすることで、並べ替えることもできます。
    
    ![データ ペインに階層を作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/hierarchies1.gif)
    
    ## 階層でのドリル ダウンとドリル アップ
    
    階層から viz にフィールドを追加すると、階層内をすばやくドリル ダウンまたはドリル アップして複数の詳細レベルを追加したり抽出したりできます。
    
    Tableau Desktop または Web 作成で階層でのドリル ダウンまたはドリル アップを実行するには:
    
    - viz の階層フィールドで、\[**+**\] または \[**\-**\] アイコンをクリックします。
        
        ![列シェルフに階層を作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/hierarchy1.gif)
        
        Web 上でビジュアライゼーションを編集または表示している場合は、オプションとして、フィールド ラベルの横にある **+** アイコンまたは **\-** アイコンをクリックすることもできます。
        
        ![Viz に階層を作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/hierarchy2.gif)
    
    ## 階層の削除
    
    階層を削除するには
    
    - \[**データ**\] ペインで階層を右クリック (Mac では Control を押しながらクリック) し、\[階層の削除\] を選択します。
        
        階層内のフィールドが階層から削除され、\[データ\] ペインに階層が表示されなくなります。