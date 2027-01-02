---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 641cffff8ed560b72bb1f7b9b7319fd5cac258efd69463d532af07a43d7a04c1
title: アセットの検索
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-find-info.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-find-info
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ee2e1ba64a988044b640d3ed895a133c9befbb1f51f9074a32d791b19090c28
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# アセットの検索

アセットの Exchange カタログには、開発者がプロジェクトをすばやく作成するためのアセットを見つけ、ベストプラクティスの採用や再利用を促進できる数百種類のアセットを表示できます。MuleSoft のエコシステムまたは自分の組織のアセットを見つけることができます。権限グループに基づいて、API 仕様から複数のビジネスグループ、ドキュメント、タグ、カスタム属性、詳細を検索できます。

アセットを見つけやすくするため、検索は API の名前などの検索語を使用したり、組織、カテゴリ、タグ、ライフサイクル状態などの検索条件を基準にしたり、ランキングを基準にしたりして絞り込むことができます。

Anypoint Exchange の検索の検索対象は次のとおりです。

- 各アセットの名前
- 説明
- 連絡先名とメール
- タグ
- カテゴリ
- アセットポータルページのコンテンツ
- RAML および OAS API 仕様で定義されているプロパティ

## [](#キーワードで検索)キーワードで検索

**\[Search assets (アセットを検索)\]**​ ボックスを使用して、キーワードでアセットを検索できます。

![「Search assets (アセットを検索)」 ボックス](/mulesoft/current/ja-jp/exchange/_images/exchange-search-assets-box.png)

キーワードには次のアセット情報を使用できます。

- 各アセットの名前
- 説明
- 連絡先名とメール
- タグ
- カテゴリ
- アセットポータルページのコンテンツ
- RAML および OAS API 仕様で定義されているプロパティ

キーワードを使用してアセットを検索する手順は、次のとおりです。

1. Exchange ランディングページで、​**\[Search assets (アセットを検索)\]**​ 項目にキーワード (「MuleSoft」など) を入力して、キーボードに応じて ​**Enter**​ キーまたは ​**Return**​ キーを押します。
    
    キーワードが含まれるアセットのリストが表示されます。
2. **\[Search assets (アセットを検索)\]**​ 項目でキーワードをクリアするには、​**\[X\]**​ をクリックします。

次の画像は、検索キーワード​**「MuleSoft」**​を使用した検索結果の例です。検索キーワードは結果の中で強調表示されます。

![キーワード「MuleSoft」が強調表示された検索結果](/mulesoft/current/ja-jp/exchange/_images/exchange-new-search.png)

## [](#検索結果の絞り込み)検索結果の絞り込み

次の検索条件を使用して検索結果を絞り込むことができます。

![検索の絞り込み条件](/mulesoft/current/ja-jp/exchange/_images/ex-filters.png)

- タイプ
    
    タイプには AsyncAPI、コネクタ、REST API、ルールセットなどがあります。詳細は、​[「アセットタイプ」](https://docs.mulesoft.com/jp/exchange/asset-types)​を参照してください。 表示されるアセットタイプのリストは、ビジネスグループで使用できるタイプに応じて異なります。
- 組織
    
    アセットを表示する権限があるビジネスグループ。
- カテゴリ
    
    カテゴリとは、ビジネスグループのシステム管理者または組織のオーナーが設定したアセットの固有のグループ分けです。
- Tag (タグ)
    
    特定の検索を記述するキーワードまたは語句。
- ライフサイクル状態
    
    ライフサイクル状態には安定、非推奨、または開発があります。
- Custom field (カスタム項目)
    
    カスタム項目は、ビジネスグループのシステム管理者または組織のオーナーが設定した特定のメタデータ項目です。

検索条件オプションは、組織内で使用できる場合に表示されます。

### [](#組織カテゴリタグライフサイクル状態で絞り込む)組織、カテゴリ、タグ、ライフサイクル状態で絞り込む

1. Exchange ランディングページで、検索条件オプションを選択します。
2. 長いリストでオプションを見つけるには、スクロールバーを使用するか検索語を入力します。
3. メニューで 1 つ以上のオプションをクリックし、​**\[Apply (適用)\]**​ をクリックします。
4. 検索条件オプションをクリアするには、​**\[Clear filter (検索条件をクリア)\]**​ をクリックします。
5. すべての検索条件オプションをクリアするには、​**\[Clear all filters (すべての検索条件をクリア)\]**​ をクリックします。

### [](#カスタム項目で絞り込む)カスタム項目で絞り込む

カスタム項目は、Exchange 管理者と組織のオーナーが Exchange API を使用し、Exchange アセットメタデータモデルを拡張して、カスタムデータを任意のタイプのアセットに追加するために作成します。アセットはカスタム項目で絞り込み、事前設定された情報を使用して検索を絞り込めます。カスタム項目検索条件は、組織のアセットにカスタム項目がある場合のみ使用できます。

アセットのカスタム項目の作成についての詳細は、​[「カスタム項目の管理」](https://docs.mulesoft.com/jp/exchange/to-manage-custom-fields)​を参照してください。

カスタム項目では、次のデータ型を使用します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">データ型</th>
<th class="tableblock halign-left valign-top">演算子</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enum (列挙)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>contains (次の文字列を含む) および not contain (次の文字列を含まない)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>equals (次の文字列と一致する)、not equals to (次の文字列と一致しない)、greater than (次の値より大きい)、less than (次の値より小さい)、greater than or equal to (次の値以上)、less than or equal to (次の値以下)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Date (日付)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>equals (次の文字列と一致する)、not equals to (次の文字列と一致しない)、greater than (次の値より大きい)、less than (次の値より小さい)、greater than or equal to (次の値以上)、less than or equal to (次の値以下)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Text (テキスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>equals (次の文字列と一致する) および not equals to (次の文字列と一致しない)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>数値のリスト</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>contains (次の文字列を含む) および not contain (次の文字列を含まない)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>文字列のリスト</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>contains (次の文字列を含む) および not contain (次の文字列を含まない)</p>
</div></div></td>
</tr>
</tbody>
</table>

事前設定された演算子を使用して、検索結果を絞り込めます。演算子の値は変更やカスタマイズが可能です。たとえば、値のリストから日付を選択することも、定義された形式 (YYYY-MM-DD) でカスタム日付を入力して日付を追加することもできます。カスタマイズした値は、自由形式としてオプションのリストに表示されます。必要な数のカスタム項目を追加できます。

次の例は、2 つのカスタム項目がある検索条件を示しています。

![2 つのカスタム項目が使用されている検索条件](/mulesoft/current/ja-jp/exchange/_images/ex-custom-field-operator-value.png)

カスタム項目を使用して検索を絞り込む手順は、次のとおりです。

1. ランディングページで ​**\[Any custom field (任意のカスタム項目)\]**​ をクリックします。
2. 長いリストでオプションを見つけるには、スクロールバーを使用するかカスタム項目の名前を入力します。
3. リストからカスタム項目オプションを選択します。
4. 演算子を変更するには、ドロップダウンリストから演算子を選択します。
5. **\[Select value(s) (値を選択)\]**​ をクリックして、リストから演算子の値を選択するかカスタム値を入力します。複数の値を選択できます。
6. さらにカスタム項目を追加して検索をさらに絞り込むには、​**\[Add Custom Field (カスタム項目を追加)\]**​ をクリックしてリストからオプションを選択します。
7. 検索条件からカスタム項目を削除するには、ごみ箱アイコンをクリックします。
8. 選択した検索条件オプションをクリアするには、​**\[Clear filter (検索条件をクリア)\]**​ をクリックします。
9. **\[Apply (適用)\]**​ をクリックしてカスタム項目検索条件を適用します。
    
    検索結果にカスタム項目条件が含まれるアセットが表示されます。

## [](#検索結果の並び替え)検索結果の並び替え

検索結果のランキングを並び替えることができます。アセットは次のオプションを基準に並び替えることができます。

- Relevance (関連)
    
    名前、タイトル、ページ、API 仕様メタデータなど、アセットメタデータ内で見つかった場所を基準に一致する結果を並び替えます。API 仕様メタデータにはエンドポイントとタイプが含まれます。​**\[Sort by (並び替え基準)\]**​ リストに ​**\[Relevance (関連)\]**​ オプションを表示するには、検索語を入力する必要があります。語句で検索を行うと、アセットはデフォルトで ​**\[Relevance (関連)\]**​ を基準に並び替えられます。
- Name (名前)
    
    アセット名を基準にアルファベットの昇順で並び替えます。
- Last modified (最終更新日)
    
    最後にパブリッシュされたアセットや新しいバージョンが最近追加されたアセットなど、最後に変更されたアセットを一番上にして結果を並び替えます。これは、MuleSoft が提供するアセットを除き、すべてのビジネスグループのデフォルトです。
- Rating (評価)
    
    アセットのレビューの評価 (アセットカードの星の数) を基準に降順で並び替えます。最も評価の高いアセットが一番上に表示されます。
- Featured (注目)
    
    注目のアセットのコレクションが結果の一番上に表示されるように並び替えます。これは、MuleSoft と Global Exchange が提供するアセットのデフォルトの順序です。注目のアセットに含まれない他のアセットは最終更新日を基準に並び替えられます。並び替えオプションは、組織内で使用できる場合に表示されます。

検索結果のランキングを並び替えるには、​**\[Sort by (並び替え基準)\]**​ ドロップダウンメニューを使用してオプション (\[Relevance (関連)\]、\[Name (名前)\]、\[Last modified (最終更新日)\]、\[Rating (評価)\]、または \[Featured (注目)\]) を選択します。

![「Sort by (並び替え基準)」 検索条件](/mulesoft/current/ja-jp/exchange/_images/ex-sort-by-filter.png)

## [](#検索を保存する)検索を保存する

自分やビジネスグループが頻繁に使用する検索クエリを保存しておけば、アセットをすばやく見つけることができます。保存済みの検索はナビゲーションペインに表示されます。

ビジネスグループに固有の検索語がリストされます。次の例では保存済み検索を示しています。

![保存した検索グループ](/mulesoft/current/ja-jp/exchange/_images/ex2-saved-searches-groups.png)

検索を保存する手順は、次のとおりです。

1. Exchange ランディングページで、検索語を入力するか検索条件からオプションを選択して、​**\[Save this Search (この検索を保存)\]**​ をクリックします。
2. 要求されたら、検索に名前を付けて検索を個人検索として保存するか組織検索として保存するかを選択します。
    
    管理者は、現在のビジネスグループの全員に表示される検索を保存できます。個人用の検索は、その作成者にのみ表示されます。
3. **\[Save search (検索を保存)\]**​ をクリックします。
4. 検索が左側のナビゲーションバーの保存された検索に表示されることを確認します。
5. 保存済み検索の名前を変更するには、3 つのドットをクリックして ​**\[Rename (名前変更)\]**​ を選択します。
6. 保存済み検索を削除するには、3 つのドットをクリックして ​**\[Delete (削除)\]**​ を選択します。