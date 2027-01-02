---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a3d0aafcd55aac9f12b0cd7911f5217a95db0092cfb3d45f56d7196a6ca1243
title: 従来の検索環境
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/legacy-search-experience.md
canonical_url: https://docs.mulesoft.com/jp/exchange/legacy-search-experience
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9f29cf53236d2a7a535fd98b517fe8ba9aa6842f1649deae4666d14f18b6f743
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# 従来の検索環境

以前は古い検索と呼ばれていた従来の検索環境は、Anypoint Platform Private Cloud Edition、MuleSoft Government Cloud、US クラウド、EU クラウドで使用できます。この検索環境には、ランク、組織、ライフサイクル状態を基準にした検索の拡張オプションは含まれません。Exchange にログインしている場合は、拡張検索がデフォルトの検索環境となります。

従来の検索にアクセスするには、ランディングページで ​**\[Back to legacy search (従来の検索に戻る)\]**​ ボタンをクリックします。

## [](#リストまたはグリッドビューでのアセットの表示)リストまたはグリッドビューでのアセットの表示

アセットのカタログをリストで表示するかグリッドビューで表示するかを選択できます。リストビューではアセットがリスト形式で配置され、グリッドビューではアセットがタイルに表示されます。どちらのビューでもアセット名、種別、評価、作成者の情報が表示されます。

## [](#検索結果の絞り込み)検索結果の絞り込み

**\[All types (すべてのタイプ)\]**​ ドロップダウンメニューからオプションを選択することで、アセットタイプ (たとえば、API グループ、REST API、ルールセット) 別に検索結果を絞り込むことができます。表示されるオプションは、組織内で使用できるタイプに応じて異なります。

## [](#組織での検索)組織での検索

現在表示している Exchange 組織でのみ検索を行うことができます。非公開 Exchange 組織を表示している場合、検索にはその組織のアセットのみがリストされ、MuleSoft の公開アセットはリストされません。

## [](#検索を保存する)検索を保存する

特定のアセットをすばやく見つけ出すために、頻繁に使用する検索条件を保存できます。

1. 検索語を入力して ​**\[Save This Search (この検索を保存)\]**​ をクリックします。
2. 要求されたら、検索に名前を付けて検索を組織検索にするか個人検索にするかを選択します。
    
    管理者は、現在のビジネスグループの全員に表示される検索を保存できます。個人用の検索は、その作成者にのみ表示されます。
3. 検索を保存します。
4. 検索が左側のナビゲーションバーの保存された検索に表示されることを確認します。
    
    ビジネスグループに固有の検索語と作成した保存済み検索がリストされます。
    
    ![保存した検索グループ](/mulesoft/current/ja-jp/exchange/_images/ex2-saved-searches-groups.png)

## [](#api-仕様の検索)API 仕様の検索

検索で使用される次の API 仕様プロパティを使用できます。

- API タイトル
- ベース URI
- エンドポイント
    
    - パス
    - 表示名
    - 説明
- メソッド
    
    - メソッドのタイプ (GET、POST、PUT)
    - 説明
- クエリパラメーター
    
    - Name (名前)
    - 説明
- URI パラメーター
    
    - Name (名前)
- 型
    
    - 名前
    - プロパティ
- 特性
- プロパティ
- セキュリティスキーム

これらのプロパティ名は RAML 仕様に基づきます。OAS 仕様では、同等のプロパティにインデックスが付けられています。たとえば、RAML ではベース URI を使用しますが、OAS ではホストとパスを使用します。

次の例は、API 仕様を示しています。

```text
#%RAML 1.0
---
title: Leagues API
version: v1
baseUri: https://leagues.com/api/

types:
 Team:
   properties:
     name: string
     city: string

/leagues/{leagueId}:
 displayName: League resource
 description: Contains all the information about a league
 uriParameters:
   leagueId:
     displayName: League ID
     description: The ID of the league to retrieve information from
 /teams:
   get:
     displayName: Teams directory
     description: Get list of all teams in the league
     queryParameters:
       offset:
         displayName: Offset
         description: Offset for the result set
     responses:
       200:
         body:
           application/json:
               type: Team[]
   post:
     displayName: Create team
     description: Creates a new team in the league
     responses:
       201:
         description: New team has been created
```

これらの検索結果には次の API が含まれます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">検索語</th>
<th class="tableblock halign-left valign-top">一致</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">league API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API タイトル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">leagues.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API ベース URI</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/leagues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントパス</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">League resource</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントの表示名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Information about a league</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントの説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントのメソッド</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">create team</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントのメソッドの説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">offset</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クエリパラメーター名、クエリパラメーターの説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">leagueid</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">URI パラメーター名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">team</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">型名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">city</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">型のプロパティ名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">leagues leagueId teams</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントパス</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>/leagues/LEAGUE_ID/teams</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイントパス</p></td>
</tr>
</tbody>
</table>

検索の前に特殊文字は削除されるので、最後の 2 つの検索は同じです。

## [](#語句の検索)語句の検索

単語間にスペースを入れることで、指定した各単語で始まる大文字と小文字が区別されないテキストを検索できます。これは、各単語の後に ​`*`​ ワイルドカード正規表現を追加する場合と似ています。たとえば、​`mq module`​ を検索すると、​`mq`​ または ​`module`​ で始まるテキストが含まれるアセットが検索されます。

複数語の語句を検索すると、語句内のすべての単語を含むアセットが表示されます。

検索語をスペース以外の英数文字以外の文字で区切ると、検索前に Anypoint Exchange によってその文字がスペースに変換されます。

### [](#区切り文字の検索)区切り文字の検索

この検索環境では、区切り文字を使用して 1 つ以上の語句が含まれる Exchange アセットを見つけます。

英数字以外の記号で連結された検索語を入力すると、その用語の検索前に Exchange によって記号がスペースに置き換えられます。検索文字列は、両方の単語が結果に含まれている場合にのみ一致します。結果は、​`word1 AND word2`​ のリレーションを使用した場合と同じです。

検索語の例:

```text
sales:connect
Sales-Connect
connect:/sales
-connect -sales
```

次の表に、アセットのアセット名、アセット ID、およびタグの値に基づいて各検索語がどのように解釈されるかを示します。検索語が値に正しくマップされている場合に一致します。正しくマップされていない場合は、一致しなかったときに理由が表示されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アセット名</th>
<th class="tableblock halign-left valign-top">アセット ID</th>
<th class="tableblock halign-left valign-top">タグ</th>
<th class="tableblock halign-left valign-top">一致?</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule-Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validations API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">validations-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-connecting</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">optimized-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">resource:/connect、salesforce:enabled</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cisco Sales API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cisco-sales-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connecting, Productive</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cisco Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cisco-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.cisco.connector.sales</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい。タグが個別の用語に分割されているため。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">muleconnector, MuleConnector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>connect</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connect</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>connect</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validations API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">validations-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>sales</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cisco Presales API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">cisco-presales-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connector, api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>sales</code>​ が見つかりませんでした。</p></td>
</tr>
</tbody>
</table>

### [](#語句検索の区切り文字)語句検索の区切り文字

語句検索を使用して引用符で囲まれた用語のグループを見つけます。語句検索は、引用符内のすべての完全一致用語が順序どおりに表示される場合にのみアセットと一致します。

Exchange で次の検索を入力した場合、アセットの検索前に Exchange によって英数字以外の記号がスペースに置き換えられます。

検索語の例:

```text
Api: "Sales connect"
Api "Sales-connect"
Api "Sales:/connect"
Api-"Sales/connect"
"Sales connect":Api
```

次の表に、アセットのアセット名、アセット ID、およびタグの値に基づいて各検索語がどのように解釈されるかを示します。検索語が値に正しくマップされている場合に一致します。正しくマップされていない場合は、一致しなかったときに理由が表示されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アセット名</th>
<th class="tableblock halign-left valign-top">アセット ID</th>
<th class="tableblock halign-left valign-top">タグ</th>
<th class="tableblock halign-left valign-top">一致?</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule-Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>sales connect</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">salesforce-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sales Connect Asset</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">validations-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sales Connect Images</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">validations-images</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mule-connector</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>api</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">optimized-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">resource:/connect、sales:enabled</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  <code>sales connect</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">optimized-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">resource:/sales、connect:enabled</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ。  各用語は異なるタグ内にあるため、​<code>sales connect</code>​ が見つかりませんでした。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">optimized-api</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">sales:/connect</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

## [](#型タグカテゴリカスタム項目を基準にした検索)型、タグ、カテゴリ、カスタム項目を基準にした検索

**\[Search assets (アセットを検索)\]**​ ボックスに検索キーワードを入力して、アセットを検索できます。

**\[All Types (すべてのタイプ)\]**​ をクリックして特定のアセットタイプの検索条件を設定したり、検索テキストを ​**\[Types (タイプ)\]**​ メニューにリストされた検索条件と組み合わせたりできます。

この検索環境では、クエリ言語を使用してタグ、カテゴリ、カスタム項目を基準にアセットを検索します。

### [](#タグで検索)タグで検索

`tag:"some value"`​ または ​`tag:value`​ を使用してタグを基準に検索できます。

値にスペースが含まれていない場合、二重引用符は省略可能です。

タグ検索では大文字と小文字が区別されません。

例:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">検索</th>
<th class="tableblock halign-left valign-top">タグ</th>
<th class="tableblock halign-left valign-top">一致?</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:"some value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">some value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:"some value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:"value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:VaLuE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">tag:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">val</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#カテゴリで検索)カテゴリで検索

`category:"some key" = "some value"`​ を使用してカテゴリを基準に検索できます。

カテゴリでキーまたは値にスペースが含まれていない場合、二重引用符は省略可能です。

キーにアスタリスク (​`*`​) 正規表現を含めて、カテゴリ名内の文字を検索できます。

キーは大文字と小文字が区別されます。

次のいずれかの条件を満たす場合、検索値はアセット値に一致します。

- 検索値がすべて小文字である。
- 検索値とアセット値の文字種が一致する。

例:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">検索</th>
<th class="tableblock halign-left valign-top">カテゴリ</th>
<th class="tableblock halign-left valign-top">一致?</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:my-key = my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:my-key = MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:my-key = my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:"my key" = "my value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my key:my value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:"key" = "value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my key:my value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:key = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:this.* = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:*my.key = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:this.* = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:some-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">category:this.* = some-*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:some-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

異なるカテゴリの組み合わせを検索できます。同じカテゴリの複数の値は検索できません。

複数の検索語には暗黙的な ​`AND`​ を使用します。​`OR`​ はサポートされていません。

次の検索語では、System API と Salesforce 製品の両方としてマークされたすべてのアセットが返されます。

`category:"API Type" = "System API" category:"Product" = "Salesforce"`

### [](#カスタム項目で検索)カスタム項目で検索

`field:"some key" = "some value"`​ を使用して項目を基準に検索できます。

カスタム項目でキーまたは値にスペースが含まれていない場合、二重引用符は省略可能です。

キーにアスタリスク (​`*`​) 正規表現を含めて、項目名内の文字を検索できます。

キーは大文字と小文字が区別されます。

次のいずれかの条件を満たす場合、検索値はアセット値に一致します。

- 検索値がすべて小文字である。
- 検索値とアセット値の文字種が一致する。

例:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">検索</th>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">一致?</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:my-key = my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:my-key = MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:my-key = my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:my-key = My-ValUe</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:MY-VALUE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:MY-KEY = my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:my-key = 10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:"my key" = "my value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my key:my value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:"key" = "value"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my key:my value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:key = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">my-key:my-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:this.* = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:*my.key = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:this.* = value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:some-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">field:this.* = some-*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">this.is.my.key:some-value</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>