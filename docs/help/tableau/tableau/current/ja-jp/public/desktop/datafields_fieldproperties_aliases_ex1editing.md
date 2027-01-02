---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aba5980cc408d1c1523855aa302c1505263057ad122b055c39c30ce3833830b7
title: ビュー内でメンバー名を変更する別名を作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 852a93a5c4a6a4c17847cc9c8cab300553164e257609278993270f30bf53808d
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ビュー内でメンバー名を変更する別名を作成する

ビューで別のラベルが表示されるように、ディメンションでメンバーの別名 (代替名) を作成できます。

不連続なディメンションのメンバーにのみ別名を作成することが可能です。連続するディメンション、日付、メジャーには別名を作成できません。

## 別名を作成する

1. \[データ\] ペインで、ディメンションを右クリックして \[別名\] を選択します。
    
    ![シートへの追加、複製、名前の変更、非表示、エイリアスの作成、メジャーへの変換、データ型の変更、地理的役割の割り当てなどのオプションを提供するドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datasource_edit_alias.png)
    
    **ヒント**: ダイアログに **\[別名\]** オプションが表示されない場合は、パブリッシュされたデータ ソースに接続しておらず、別名を設定しようとしているフィールドが不連続ディメンションであることを確認します。
2. \[別名の編集\] ダイアログ ボックスの **\[値 (別名)\]** でメンバーを選択し、新しい名前を入力します。
    
    ![\[エイリアスの編集\] ウィンドウでは、値 (エイリアス) 列が強調表示され、3 つの値に対してエイリアスが入力されています。](Img/datasaource_edit_alias3.png)
    
    **ヒント**: メンバー名を元の名前にリセットするには、\[別名のクリア\] をクリックします。
3. 変更内容を保存するには:
    
    - Tableau Desktop の場合は、**\[OK\]** をクリックします。
    - Tableau Server または Tableau Cloud の場合は、ダイアログ ボックスの右上隅にある **X** アイコンをクリックします。

フィールドをビューに追加すると、別名がビューのラベルとして表示されます。例は次のとおりです。

![セグメント別の売上の棒グラフ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/datasource_edit_alias2.png)

## \[別名\] オプションを使用できない場合

### メジャーの別名を変更できない

データ値自体を変更することになるため、Tableau ではメジャーの別名を変更することは許可されていません。データ内に _0_ や _1_ などの値が含まれているフィールドがあるものの、実際には_「いいえ」_や_「はい」_などの情報をエンコードしている場合、Tableau はこれを連続メジャーとして解釈します。それを不連続ディメンションに変換すると、その値の別名を変更することができます。不連続と連続、およびディメンションとメジャーの詳細については、以下を参照してください。

- [ディメンションとメジャー、青と緑](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles.htm)
- [メジャーのディメンションへの変換](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdimtomeas.htm)
- [不連続フィールドと連続フィールドの変換](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdisctocont.htm)

### パブリッシュされたデータ ソース

または、パブリッシュされたデータ ソースに接続しているため、不連続ディメンションの \[別名\] オプションが表示されない場合があります。パブリッシュされたデータ ソースを使用する場合は、別名の作成や編集を行うことはできません。ワークブックで作成するフィールド上の別名のみ変更することができます。パブリッシュされたデータ ソースの \[メジャー名\] フィールドの別名を編集できます (パブリッシュする前に設定されていない場合)。データ ソースをパブリッシュしていない場合は、フィールドを複製 (右クリック > **\[複製\]**) すると、その複製の別名を無制限に編集することができます。