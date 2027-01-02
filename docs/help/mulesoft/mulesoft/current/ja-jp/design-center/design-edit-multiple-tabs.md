---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2947a9cd429ff5a3597703a5714c33c6f406e777f628be35c4e144c5ffa5eae6
title: テキストエディターの複数のタブでの編集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-edit-multiple-tabs.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-edit-multiple-tabs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 104ca83cdf72a0747730d7599a31ae1eccd94d5879753ba9548c08f931ad2984
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# テキストエディターの複数のタブでの編集

API Designer のテキストエディターで、複数のファイルを同時に開くことができます。各ファイルは、独自のタブで開くことができます。

## [](#新しいタブでファイルを開く)新しいタブでファイルを開く

新しいタブでファイルを開くには、次の 4 つの方法があります。

- 右側の 3 つのドットをクリックして、ファイルツリー内のファイルのコンテキストメニューを開き、​**\[Open In New Tab (新しいタブで開く)\]**​ を選択する。
- Command キー (MacOS) または Ctrl キー (Windows) を押して、ファイルツリー内のファイルの名前をクリックする。 +\[注意\]

これらのキーのいずれかを最初に押さずにファイルツリー内のファイル名をクリックすると、現在のタブで開いているファイルが置き換えられます。

- RAML の ​`include`​ タグや OAS の ​`$ref`​ キーワードなど、ファイル参照内のファイルの名前にカーソルを置く。
    
    その後、Command キー (MacOS) または Ctrl キー (Windows) を押して、ファイル名をクリックします。
- 画面下部のエラービューの ​**\[Location (場所)\]**​ 列でファイル名をクリックする。

## [](#別のタブへの移動)別のタブへの移動

タブバーは、少なくとも 2 つのファイルが開いている場合にのみ、エディターの上部に表示されます。

現在開いているタブの左側にあるタブに切り替えるには、次のいずれかの手順を実行します。 \* Option + Shift + Tab キー (MacOS) または Alt + Shift + Tab キー (Windows) を押す。 \* 省略記号をクリックしてタブバーのメニューを開き、​**\[Previous Tab (前のタブ)\]**​ を選択する。

現在開いているタブの右側にあるタブに切り替えるには、次のいずれかの手順を実行します。 \* Option + Tab キー (MacOS) または Alt + Tab キー (Windows) を押す。 \* 省略記号をクリックしてタブバーのメニューを開き、​**\[Next Tab (次のタブ)\]**​ を選択する。

## [](#タブを閉じる)タブを閉じる

1 つのタブを閉じるには、そのタブに表示されている X アイコンをクリックします。

現在開いているタブ以外のすべてのタブを閉じるには、タブバーの右側にある省略記号をクリックし、​**\[Close All Other Tabs (他のすべてのタブを閉じる)\]**​ を選択します。