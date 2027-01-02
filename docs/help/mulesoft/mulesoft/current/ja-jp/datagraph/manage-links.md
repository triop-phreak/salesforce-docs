---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab319725941ff9a1b4fbebe2b0bdba54763a599bbdb0a0b676350e9dc7a0287e
title: オブジェクト種別間のリンクの作成および編集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/manage-links.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/manage-links
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 455163b191b85722aa584fd5c8274ff3d22987f1d8c0a74376a06deadc4e2486
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# オブジェクト種別間のリンクの作成および編集

以下のタスクでは、オブジェクト種別間のリンクを作成する方法と元に戻す方法について説明します。

## [](#関連するオブジェクト種別をリンクする)関連するオブジェクト種別をリンクする

リンクにより、2 つの関連するオブジェクト種別の項目を結合して、統合スキーマから有用なクエリ結果を得ることができます。

- オブジェクト種別をリンクする前に、​[項目が表示されるように設定](https://docs.mulesoft.com/jp/datagraph/manage-elements-visibility)​されていることを確認します。
- リンクできるのは、リンク先のオブジェクト種別に ​[\[Enable collaboration (コラボレーションを有効化)](https://docs.mulesoft.com/jp/datagraph/collaboration#enable-collaboration-on-an-object-type)\]​ がある場合のみです。

オブジェクト種別をリンクする手順は、次のとおりです。

1. API スキーマのナビゲーションで、リンク元 (ソース) のオブジェクト種別を選択します。
2. **\[Link to another type (別の種別にリンク)\]**​ ペインまでスクロールして、​**\[Select the type you want to link to (Target) (リンク先 (対象) の種別を選択)\]**​ メニューで、対象オブジェクトを選択します。
    
    Anypoint DataGraph で、対象種別の主キーまたは複合キーが検出されて表示されます。
3. ドロップダウンメニューを使用して、ソースの外部キーとなる項目を選択します。
    
    外部キーが対象種別の主キーにマッピングされ、まったく同じデータ型になります。
    
    対象種別で複合キーを使用する場合は、項目を 2 つ選択する必要があります。
4. **\[New field configurations (新規項目設定)\]**​ で、リンクされた項目の名前を確認し、必要に応じて編集します。
    
    Anypoint DataGraph で現在の種別にこの項目が作成され、対象種別にリンクされます。
5. (省略可能) 統合スキーマで外部キー項目を非表示にします。
    
    新しい項目がリンク先の種別を返すため、未解決のクエリがある場合を除き、外部キーを非表示にしても問題ありません。
    
    ![リンクされた対象種別の結果の詳細を示す \[Link configurations (リンク設定)\]](_images/link-object-type.png)
6. **\[Save changes (変更を保存)\]**​ をクリックします。

項目ペインまでスクロールアップすると、項目がリンクされたことを示すアイコンが示されます。

![リンクアイコンによってリンク済みであることがわかるオブジェクト](/mulesoft/current/ja-jp/datagraph/_images/linked-type-icon.png)

## [](#オブジェクト種別間のリンクを削除する)オブジェクト種別間のリンクを削除する

項目は一度に他の 1 つのオブジェクト種別にのみリンクできます。そのため、リンクが不要になった場合や、項目を別のオブジェクト種別にリンクする場合は、元のリンクを削除できます。

オブジェクト種別間のリンクを削除する手順は、次のとおりです。

1. 統合スキーマで、​**\[List of API added (追加された API のリスト)\]**​ をクリックし、項目がリンクされているオブジェクト種別を含む API を選択します。
2. API スキーマのナビゲーションで、項目がリンクされているオブジェクト種別を選択し、​**\[Link to another type (別の種別にリンク)\]**​ ペインまでスクロールします。
3. 削除するリンクを見つけ、​**\[>\]**​ をクリックしてリンクの詳細を開きます。
4. **\[Remove Link (リンクを削除)\]**​ をクリックします。
5. **\[Save (保存)\]**​ をクリックして、​**\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#関連リソース)関連リソース

- [Anypoint DataGraph のオブジェクト種別間のリンクのしくみ](https://docs.mulesoft.com/jp/datagraph/linking)