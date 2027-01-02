---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 959587de5d5a2c7d03c192672e1beb7d671394421f2cad00f166d18c8874e352
title: Veeva Vault Connector 1.2 の追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/veevavault-connector/1.2/veevavault-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8e778ac9479ca60098494c4e97e0626aabeb513364b69178024b0a7ec822077
description: MuleSoft Documentation Site
products:
  - Veeva Vault Connector
release: "1.2"
latest: false
---
# Veeva Vault Connector 1.2 の追加設定情報

Veeva Vault Connector は次の操作と設定をサポートしています。

**ドキュメント**

- [Create Documents](#create_documents)
- [Get Documents](#get_documents)
- [Delete Documents](#delete_documents)
- [Update Documents](#update_documents)
- [Export Documents](#export_documents)

**ドキュメントレンディション**

- [Create Document Renditions](#create_document_renditions)
- [Get Document Renditions Types](#get_document_renditions_types)
- [Delete Document Renditions](#delete_document_renditions)

**Vault オブジェクト**

- [Create Object Records](#create_object_records)
- [Get Object Records](#get_object_records)
- [Delete Object Records](#delete_object_records)
- [Update Object Records](#update_object_records)

**VQL クエリ**

- [Query](#query)

**選択リスト**

- [Get Picklists](#get_picklists)

**監査**

- [Get Audit Details](#get_audit_details)

**Spark メッセージング**

- [Spark Validator](#spark_validator)

**Invoke Rest API**

- [Invoke Rest API](#invoke_rest_api)

## [](#connector-configuration-コネクタ設定)Connector Configuration (コネクタ設定)

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-basic-configuration.png)

[「接続設定」](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-reference#veevavault-connector-connection-config)​の手順に従います。

## [](#create_documents)Create Documents

Create Documents 操作を使用すると、CSV または JSON 形式で提供されたドキュメントメタデータを使用して 1 つまたは複数のドキュメントを作成できます。ドキュメントファイルを、作成したドキュメントに添付するドキュメントコンテンツと共に Vault FTP サーバー位置にアップロードしていることを確認します。

### [](#create-documents-の設定)Create Documents の設定

![veevavault connector create documents](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-create-documents.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Metadata Format (メタデータ形式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、ドキュメントメタデータの形式を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document Metadata (ドキュメントメタデータ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の必須のメタデータが含まれているドキュメントメタデータのペイロード。ペイロードの形式が、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式であることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次は、Vault でのドキュメントの作成に必要なドキュメントメタデータを示しています。Vault で必要とされる必須メタデータがペイロードに含まれていることを確認します。</p>
</div>
<div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-documents-input.png" alt="veevavault connector create documents input"></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output (出力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Create Documents 操作の出力状況または Vault からの応答。</p>
</div>
<div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-documents-output.png" alt="veevavault connector create documents output"></span></p>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#get_documents)Get Documents

Get Documents 操作を使用すると、選択したドキュメント種別、サブタイプ、分類に基づいてドキュメントの詳細を取得できます。選択した種別、サブタイプ、分類を使用して、この操作でドキュメントプロパティメタデータをフェッチし、VQL クエリを動的にビルドします。その後、この VQL クエリが Vault で実行され、ドキュメントの詳細が取得されます。この操作の後に ​`For-Each/Splitter`​ 要素を配置して、各ドキュメントのデータ (ページ) を順次フェッチします。

この操作では、Mule 標準ページネーションに基づくページングメカニズムが提供されます。詳細は、​[「ストリーミングおよびページネーション」](#streaming_and_pagination)​を参照してください。

ドキュメント種別、サブタイプ、分類は省略可能です。何も選択しない場合、API ​`(/api/{version}/metadata/objects/documents/properties)`​ を使用してドキュメントプロパティメタデータがフェッチされ、​**\[Document Properties (ドキュメントプロパティ)\]**​ リストに追加または挿入されたドキュメントメタデータプロパティに基づいて VQL クエリがビルドされます。メタデータプロパティが提供されていない場合、クエリ可能なすべてのドキュメントプロパティが VQL で使用され、実行されます。

### [](#get-documents-の設定)Get Documents の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-get-documents.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (種別) (省略可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault のドキュメント種別を取得します。リストからドキュメント種別を選択して、ドキュメントプロパティを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Subtype (サブタイプ) (省略可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault のドキュメントサブタイプを取得します。リストからドキュメントサブタイプを選択して、ドキュメントプロパティを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Classification (分類) (省略可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault のドキュメント分類を取得します。リストからドキュメント分類を選択して、ドキュメントプロパティを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document Properties (ドキュメントプロパティ) (省略可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネス要件に従ってドキュメントプロパティを挿入します。このプロパティは、Vault で実行する VQL クエリをビルドするために使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">WHERE Clause (Where 句)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネス要件に従って  <a href="https://developer.veevavault.com/vql/#introduction-to-vault-queries">VQL</a>​ WHERE 句 (キーワード WHERE を使用しない) 条件を挿入すると、WHERE 句が追加され、Vault で実行する VQL クエリが動的にビルドされます。例: <code>classification<em>v = ‘study_set_up_worksheet</em>c’</code>​。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fetch Size (フェッチサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 ページあたりのレコード数を指定します。デフォルトは値 1000 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Batch Size (バッチサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチごとのページ数を指定します。デフォルトは値 10 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Input (入力)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output (出力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vault から取得したクエリ可能なドキュメントプロパティのリストが表示されます。ドキュメントプロパティリストが提供されている場合、指定したプロパティの詳細が取得され、操作の出力に表示されます。デフォルトは、クエリ可能なすべてのプロパティのリストです。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-documents-output.png" alt="image" width="288" height="313">
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#delete_documents)Delete Documents

Delete Documents 操作を使用すると、Bulk API を CSV または JSON 形式の入力メタデータと共に使用して 1 つまたは複数のドキュメントを削除できます。

### [](#delete-documents-の設定)Delete Documents の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-delete-documents.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Metadata Format (メタデータ形式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、ドキュメントメタデータの形式を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document Metadata (ドキュメントメタデータ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式 (​<strong>[Metadata Format (メタデータ形式)]</strong>​ で指定された値と同じ形式) の必須のメタデータが含まれているドキュメントメタデータのペイロード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次は、Vault でのドキュメントの削除に必要なドキュメントメタデータのリストを示しています。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-documents-input.png" alt="image" width="301" height="55">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output (出力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Delete Documents 操作の出力状況または Vault からの応答。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-documents-output.png" alt="image" width="300" height="147">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#update_documents)Update Documents

Update Documents 操作を使用すると、CSV または JSON 形式でペイロードに提供された編集可能なメタデータを使用して、一括ドキュメントを更新できます。

### [](#update-documents-の設定)Update Documents の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-update-documents.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Metadata Format (メタデータ形式)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、ドキュメントメタデータの形式を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document Metadata (ドキュメントメタデータ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の編集可能な必須のメタデータが含まれているドキュメントメタデータのペイロード。ペイロードの形式は、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式である必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次は、Vault でドキュメントを更新するための編集可能なドキュメントメタデータのリストです。ペイロードにはこの Vault の編集可能なメタデータのみが含まれている必要があります。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-update-documents-input.png" alt="image" width="286" height="343">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Output (出力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Create Documents 操作の出力状況または Vault からの応答。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-update-documents-output.png" alt="image" width="303" height="148">
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#export_documents)Export Documents

Export Documents 操作を使用すると、Vault の FTP ステージングサーバーにエクスポートするための一連のドキュメントを照会できます。Async スコープを使用して、ドキュメント ID を含むペイロードを渡すことで、Export Documents 操作を個別の非同期フローで使用することをお勧めします。

非同期で使用した場合、メインフローのプロセスが続行されている間、操作は個別のフロースレッドで実行され、指定されたポーリング間隔を待機し、ジョブが正常に終了するまでジョブの状況をポーリングします。

エクスポートされたドキュメントは、フォルダーの FTP ステージング領域に保存されます。その階層構造は次のとおりです。  
`{root}/{userId}/{jobId}/{documentIds}/{versions}`​。

ジョブの結果を応答として返す Export Documents 操作の例を次に示します。

\[
  {
	"file": "/41601/249051/0\_1/TestDocument.docx",
	"user\_id\_\_v": 1885110,
	"id": 249051,
	"responseStatus": "SUCCESS",
	"minor\_version\_number\_\_v": 1,
	"major\_version\_number\_\_v": 0
  },
  {
	"file": "/41601/249050/0\_1/TestDocument.docx",
	"user\_id\_\_v": 1885110,
	"id": 249050,
	"responseStatus": "SUCCESS",
	"minor\_version\_number\_\_v": 1,
	"major\_version\_number\_\_v": 0
  },
  {
	"file": "/41601/249052/0\_1/TestDocument.docx",
	"user\_id\_\_v": 1885110,
	"id": 249052,
	"responseStatus": "SUCCESS",
	"minor\_version\_number\_\_v": 1,
	"major\_version\_number\_\_v": 0
  }
\]

前述の例は次の属性を示しています。

- `file`  
    形式は ​`"/{jobId}/{documentId}/{major-minor-version}/{filename}"`​ です。これは、Vault FTP サーバーのステージング領域の絶対ファイルパス位置です。
- `user_id__v`  
    コネクタ内でログイン情報が設定されているユーザーの Vault システムでのユーザー ID。フォルダーが Vault FTP サーバーのステージング領域のルート位置に作成され、その下にエクスポートされたファイルが配置されます。フォルダーは、文字「u」のプレフィックスを持つユーザー ID の名前を使用して作成されます。例:  
    `/uXXXXXXX/{jobId}/{documentId}/{major-minor-version}/{filename}\)`
- `id`  
    エクスポートされたドキュメントファイルのドキュメント ID。
- `major_version_number__v`  
    エクスポートされたドキュメントファイルのメジャーバージョン番号。
- `minor_version_number__v`  
    エクスポートされたドキュメントファイルのマイナーバージョン番号。

### [](#export-documents-の設定)Export Documents の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-export-documents.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、CSV または JSON 形式で指定したドキュメント ID のメタデータを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Document Metadata (ドキュメントメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドキュメントメタデータのペイロードには、CSV または JSON 形式のドキュメント ID が含まれます。ペイロードの形式は、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式である必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ソース</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) ソースファイルを除外するには、​<code>false</code>​ に設定します。デフォルトは ​<code>true</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Renditions (レンディション)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) レンディションを含めるには、​<code>true</code>​ に設定します。デフォルトは ​<code>false</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>All Versions (すべてのバージョン)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) すべてのバージョンまたは最新バージョンを含めるには、​<code>true</code>​ に設定します。デフォルトは ​<code>false</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Polling Interval (ポーリング間隔)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) ジョブが正常に終了するまで、指定した間隔 (秒単位) で Vault をポーリングします。デフォルトは 30 秒です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vault から FTP ステージングサーバーへのドキュメントのエクスポートに必要な入力ドキュメントメタデータ。Vault で必要とされる必須メタデータがペイロードに含まれていることを確認します。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-export-documents-input.png" alt="veevavault connector export documents input">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ドキュメントのエクスポートジョブの状況応答が ​<strong>[Output (出力)]</strong>​ タブの下に表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-export-documents-output.png" alt="veevavault connector export documents output">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#create_document_renditions)Create Document Renditions

Create Document Renditions 操作を使用すると、ドキュメントレンディションを一括で追加できます。この操作を使用する前に Vault が移行モードになっている必要があります。標準の UTF-8 でエンコードされた値を含む、最大サイズ 1 GB の CSV 入力データを取り込みます。

### [](#create-document-renditions-の設定)Create Document Renditions の設定

![veevavault connector create document renditions](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-create-document-renditions.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、ドキュメントメタデータの形式を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Document Metadata (ドキュメントメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の必須のメタデータが含まれているドキュメントメタデータのペイロード。ペイロードの形式は、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式である必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ペイロードで必要なドキュメントメタデータが ​<strong>[Input (入力)]</strong>​ タブの下に表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-document-renditions-input.png" alt="veevavault connector create document renditions input">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の出力または応答が ​<strong>[Output (出力)]</strong>​ タブの下に表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-document-renditions-output.png" alt="veevavault connector create document renditions output">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#get_document_renditions_types)Get Document Renditions Types

Get Document Renditions Types 操作を使用すると、ドキュメントレンディション種別の詳細を取得できます。

### [](#get-document-renditions-types-の設定)Get Document Renditions Types の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-get-document-renditions-types.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Document Metadata (ドキュメントメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式のドキュメント ID がペイロードに含まれます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ペイロードで必要なドキュメント ID がドキュメントレンディションの詳細の取得操作の ​<strong>[Input (入力)]</strong>​ タブの下に表示されます。</p>
</div>
<div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-document-renditions-types-input.png" alt="image" width="293" height="38"></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のような操作の出力または応答が ​<strong>[Output (出力)]</strong>​ タブの下に表示されます。</p>
</div>
<div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-document-renditions-types-output.png" alt="image" width="300" height="145"></span></p>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#delete_document_renditions)Delete Document Renditions

Delete Document Renditions 操作を使用すると、CSV または JSON 形式の入力メタデータを使用して、ドキュメントレンディションを一括で削除できます。

### [](#delete-document-renditions-の設定)Delete Document Renditions の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-delete-document-renditions.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択して、ドキュメントメタデータの形式を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Document Metadata (ドキュメントメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式 (​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式) の必須のメタデータが含まれているドキュメントメタデータのペイロード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vault でのドキュメントの作成に必要なドキュメントメタデータ。Vault で必要とされる必須メタデータがペイロードに含まれていることを確認します。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-document-renditions-input.png" alt="image" width="283" height="122">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Delete Document Renditions 操作の出力状況または Vault からの応答。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-document-renditions-output.png" alt="image" width="285" height="208">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#create_object_records)Create Object Records

Create Object Records 操作を使用すると、CSV または JSON 形式で提供されたオブジェクトメタデータを使用して、選択した Vault オブジェクトの一括オブジェクトレコードを作成できます。

### [](#create-object-records-の設定)Create Object Records の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-object-records.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Name (オブジェクト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VeevaVault 更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault オブジェクトリストを取得します。リストからオブジェクト名を選択して、選択したオブジェクトのレコードを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択し、指定した形式でオブジェクトメタデータを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Metadata (オブジェクトメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の必須のメタデータが含まれているオブジェクト項目のペイロード。ペイロードの形式が、[Metadata Format (メタデータ形式)] 項目で指定された形式であることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次は、オブジェクトレコードの作成に必要なオブジェクトメタデータのリストを示しています。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-object-records-input.png" alt="image" width="283" height="330">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成したオブジェクトレコードに関する、操作の出力または Vault から取得した応答。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-create-object-records-output.png" alt="image" width="296" height="163">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#get_object_records)Get Object Records

Get Object Records 操作を使用すると、オブジェクトメタデータ項目を使用してオブジェクトレコードの詳細を取得し、VQL クエリを動的にビルドして Vault で実行し、オブジェクトの詳細を取得できます。この操作の後に ​`For-Each/Splitter`​ 要素を配置して、各オブジェクトレコード (ページ) を順次フェッチします。

この操作では、Mule 標準ページネーションに基づくページングメカニズムが提供されます。詳細は、​[「ストリーミングおよびページネーション」](#streaming_and_pagination)​を参照してください。

### [](#get-object-records-の設定)Get Object Records の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-get-object-records.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Vault Object (Vault オブジェクト)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault から Vault オブジェクトリストを取得します。リストからオブジェクトを選択して、オブジェクトレコードの詳細を取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Fields (オブジェクト項目)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) ビジネス要件に従ってオブジェクト項目を挿入します。この項目は、Vault で実行する VQL クエリをビルドするために使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>WHERE Clause (Where 句)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネス要件に従って  <a href="https://developer.veevavault.com/vql/#introduction-to-vault-queries">VQL</a>​ ​<code>WHERE</code>​ 句 (キーワード ​<code>WHERE</code>​ を使用しない) 条件を挿入すると、WHERE 句が追加され、Vault で実行する VQL クエリが動的にビルドされます。例: <code>study_country__v = ‘0SC000000000101’</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fetch Size (フェッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 ページあたりのレコード数を指定します。デフォルトは値 1000 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Batch Size (バッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチごとのページ数を指定します。デフォルトは値 10 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクト項目リストに追加するオブジェクトレコード項目のリスト。オブジェクト項目リストが提供されている場合、指定した項目の詳細が出力として返されます。デフォルトは、すべての項目のリストです。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-object-records-output.png" alt="image" width="282" height="306">
</div>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#delete_object_records)Delete Object Records

Delete Object Records 操作を使用すると、CSV または JSON 形式の入力メタデータを使用して、1 つまたは複数のオブジェクトレコードを Bulk API で削除できます。

### [](#delete-object-records-の設定)Delete Object Records の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-object-records.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Name (オブジェクト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault オブジェクトリストを取得します。リストからオブジェクト名を選択して、選択したオブジェクトのオブジェクトレコードを削除します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択し、指定した形式でドキュメントメタデータを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Metadata (オブジェクトメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の必須のメタデータが含まれているオブジェクト項目のペイロード。ペイロードの形式が、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式と同じであることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトレコードの削除に必要なオブジェクトメタデータのリスト。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-object-records-input.png" alt="image" width="300" height="70">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除したオブジェクトレコードに関する、操作の出力または Vault から取得した応答。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-delete-object-records-output.png" alt="image" width="303" height="110">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#update_object_records)Update Object Records

Update Object Records 操作を使用すると、指定した Vault オブジェクトのオブジェクトレコードを更新できます。

### [](#update-object-records-の設定)Update Object Records の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-object-records.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Name (オブジェクト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault オブジェクトリストを取得します。リストからオブジェクト名を選択して、オブジェクトのレコードを更新します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Metadata Format (メタデータ形式)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[CSV] または [JSON] を選択し、指定した形式でオブジェクトメタデータを受け入れます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Metadata (オブジェクトメタデータ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSV または JSON 形式の必須のメタデータが含まれているオブジェクト項目のペイロード。ペイロードの形式が、​<strong>[Metadata Format (メタデータ形式)]</strong>​ 項目で指定された形式と同じであることを確認します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトレコードの作成に必要なオブジェクトメタデータのリスト。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-update-object-records-input.png" alt="image" width="283" height="346">
</div>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作の ​<strong>[Output (出力)]</strong>​ タブの下に、更新されたオブジェクトのオブジェクト状況が出力として表示されるか、Vault から取得した応答が表示されます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-update-object-records-output.png" alt="image" width="281" height="112">
</div>
</div>
<div class="paragraph">
<p>注意: 操作の応答状況 (SUCCESS または FAILURE) については、​<a href="#connector_operations_success_and_failure_response">「コネクタ操作の SUCCESS および FAILURE 応答」</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#query)Query

Query 操作を使用すると、指定した VQL クエリを Vault で実行し、ページ分割されたデータ入力ストリームで結果を取得できます。Query 操作の後に ​`For-Each/Splitter`​ 要素を配置して、各レコードを順次フェッチします。

注意: VQL クエリで ​`LIMIT`​ と ​`OFFSET`​ を指定しないでください。これらのパラメーターは内部に組み込まれています。

この操作では、Mule 標準ページネーションに基づくページングメカニズムが提供されます。詳細は、​[「ストリーミングおよびページネーション」](#streaming_and_pagination)​を参照してください。

### [](#query-の設定)Query の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-query.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>VQL クエリ</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Vault に送信する  <a href="https://developer.veevavault.com/vql/#introduction-to-vault-queries">VQL</a>​ クエリを入力します。</p>
</div>
<div class="paragraph">
<p><strong>注意:</strong>​ VQL クエリで ​<code>LIMIT</code>​ と ​<code>OFFSET</code>​ を指定しないでください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input Parameters (入力パラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この入力パラメーターで、パラメーターを VQL クエリに動的に渡します。パラメーターは名前-値のペアである必要があります。ペイロードまたは変数の値を渡すことができます。次に例を示します。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>#[
	{
		'table': 'site__v',
	}
]</pre>
</div>
</div>
<div class="paragraph">
<p>デフォルトパラメーターは ​<code>#[{}]</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fetch Size (フェッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 ページあたりのレコード数を指定します。デフォルトは値 1000 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Batch Size (バッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチごとのページ数を指定します。デフォルトは値 10 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定した VQL クエリ項目が操作の ​<strong>[Output (出力)]</strong>​ タブに表示されます。指定した VQL クエリが返され、結果にはページ分割されたデータが含まれます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-query-output.png" alt="image" width="305" height="145">
</div>
</div></div></td>
</tr>
</tbody>
</table>

### [](#入力パラメーターを使用した-vql-クエリの保護)入力パラメーターを使用した VQL クエリの保護

Vault からドキュメント、オブジェクト、ワークフロー情報を取得するには Query 操作を使用します。その操作の主な概念は、VQL クエリを提供し、DataWeave を使用してパラメーターを提供することです。

前述の例では、入力パラメーターはキー - 値のペアで提供されます。このペアは、DataWeave スクリプトを埋め込むことで作成できます。このキーをコロン文字 (:) と組み合わせて、名前によりパラメーター値を参照します。VQL クエリでパラメーターを使用するには、この方法をお勧めします。

別の方法として、​`<veevavault:vql>SELECT id, name​_v, study_​v FROM documents WHERE name__v = #[payload] </veevavault:vql>`​ を直接記述できますが、これは非常に危険なため、お勧めできません。

入力パラメーターを使用して ​`SELECT`​ ステートメントの ​`WHERE`​ 句を設定する利点は次のとおりです。

- クエリが VQL インジェクション攻撃の影響を受けなくなる。
- コネクタが他の方法では不可能な最適化を実行でき、アプリケーションの全体的なパフォーマンスが向上する。

## [](#get_picklists)Get Picklists

Get Picklists 操作を使用すると、選択リストで設定されているすべての使用可能な選択リスト値を取得できます。

### [](#get-picklists-の設定)Get Picklists の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-get-picklists.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Picklist Name (選択リスト名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault から選択リストを取得します。リストから選択リスト名を選択して、選択リスト値を取得します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>名前と表示ラベルを含む選択リスト値が Get Picklists 操作の ​<strong>[Output (出力)]</strong>​ タブに表示されます。</p>
</div>
<div class="paragraph">
<p><span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-picklists-output.png" alt="image" width="284" height="91"></span></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#get_audit_details)Get Audit Details

Get Audit Detail 操作を使用すると、指定した監査種別の監査の詳細を取得できます。この操作では、Mule 標準ページネーションに基づくページングメカニズムが提供されます。

詳細は、​[「ストリーミングおよびページネーション」](#streaming_and_pagination)​を参照してください。

### [](#get-audit-details-の設定)Get Audit Details の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-get-audit-details.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Audit Type (監査種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新アイコン (​<span class="image"><img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-refresh-icon.png" alt="VeevaVault refresh icon" width="5%" height="5%"></span>​) をクリックして、Vault の監査種別を取得します。監査の詳細を取得する必要がある、対象の監査種別をリストから選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Start date (開始日)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 監査情報を取得する開始日を指定します。この日付は過去 30 日を超えることはできません。日付は ​<code>YYYY-MM-DDTHH:MM:SSZ</code>​ 形式である必要があります。日時は UTC です。時間を指定しない場合、デフォルトで、指定した日付の深夜 (T00:00:00Z) に設定されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>End date (終了日)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 監査情報を取得する終了日を指定します。この日付は過去 30 日を超えることはできません。日付は ​<code>YYYY-MM- DDTHH:MM:SSZ</code>​ 形式である必要があります。日時は UTC です。時間を指定しない場合、デフォルトで、指定した日付の深夜 (T00:00:00Z) に設定されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Fetch Size (フェッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 ページあたりのレコード数を指定します。デフォルトは値 1000 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Batch Size (バッチサイズ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッチごとのページ数を指定します。デフォルトは値 10 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のように、選択した監査種別の詳細が Vault からページネーション形式で取得されます。各レコードをフェッチするには、必ず ​<code>For each/Splitter</code>​ 要素を使用します。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/veevavault-connector/1.2/_images/veevavault-connector-get-audit-details-output.png" alt="image" width="282" height="232">
</div>
</div></div></td>
</tr>
</tbody>
</table>

## [](#spark_validator)Spark Validator

Spark Validator 操作では、署名と公開キーを使用して、Vault からトリガーされた Spark メッセージの検証と確認を行います。検証と確認が正常に終了したら、Spark メッセージを Mule フローでビジネス要件に従ってさらに処理できます。詳細は、「 [Spark メッセージングの機能](https://developer.veevavault.com/sdk/#spark-messaging)​およびセットアップ」を参照してください。

Spark Validator 操作の結果には、Spark 属性 (省略可能) と Spark メッセージ (Vault から受信した場合) が含まれます。

**注意**​: Vault から Spark メッセージをトリガーする前に、Veeva Vault サポートのサポートチケットを申請して、Spark メッセージの再送信または再試行の間隔を必ず増やしてください (例: 10 秒)。デフォルトでは 3 秒として設定されていますが、この時間は、Spark Validator でメッセージの検証と確認を完了するのに必要な時間を下回っています。

**注意**​: Veeva Systems によると、公開キー (00001.pem) の期限は 2 年ごとに切れます。ユーザーは有効期限に関する通知を事前に受け取ります。Mule アプリケーションフローでこの操作を使用している場合は、公開キーの有効期限後に、​**\[Public Key Path (公開キーのパス)\]**​ 項目で設定されたパスから公開キーファイルを削除する必要があります。キーの削除を実行している間に新しい公開キーが作成されます。これを行わない場合、Spark メッセージの検証が ​**INVALID\_SPARK\_MESSAGE**​ として失敗します。Spark メッセージの検証を正常に終了するには、デフォルトのパスで CloudHub にデプロイされた Mule アプリケーションを再起動する必要があります。

### [](#spark-validator-の設定)Spark Validator の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-spark-validator.png)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Include Spark Header (Spark ヘッダーを含める)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Vault から受信した Spark ヘッダーを Spark Validator 出力に含めるためのフラグ。デフォルトは ​<code>FALSE</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Public Key Path (公開キーのパス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">署名付きの受信 Spark メッセージを確認するために使用する公開キー (00001.pem) ファイルの保存場所へのパス。デフォルトは、​<code>“${mule.home}/apps/${app.name}/publickeys”</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Spark Headers (Spark ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Vault から受信した Spark ヘッダー。デフォルトは、​<code>#[attributes.headers]</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Spark Message (Spark メッセージ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Vault から受信した Spark メッセージ本文。デフォルトは ​<code>#[payload]</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Spark Validator で必要とされる入力。</p>
<p class="tableblock">image::veevavault-connector-spark-validator-input.png[image,width=285,height=330]</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Spark Validator 操作から返された出力。</p>
<p class="tableblock">image::veevavault-connector-spark-validator-output.png[image,width=280,height=265]</p></td>
</tr>
</tbody>
</table>

### [](#invoke_rest_api)Invoke Rest API

Invoke Rest API 操作を使用すると、Veeva Vault Rest API を呼び出すことができます。応答は、ヘッダーで指定されている ​**Accept**​ 値に応じて JSON (デフォルト) または XML 形式で返されます。

#### [](#invoke-rest-api-の設定)Invoke Rest API の設定

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-invoke-rest-api.png)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>項目</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Method (メソッド)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Veeva Vault Rest API を呼び出すメソッド。デフォルトは ​<strong>GET</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Path (パス)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Veeva Vault Rest API を呼び出す URI パス。例: <code>/objects/documents/{doc_id}</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Body (本文)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Veeva Rest API を呼び出す要求と一緒に送信する本文。デフォルトは ​<strong>#[payload]</strong>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Headers (ヘッダー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求と一緒に送信するキー-値形式のヘッダー。要求でヘッダーが必要ない場合は空白にしてください。デフォルトは​<strong>空のリスト</strong>​です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>URI Parameters (URI パラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスの値を解決するためのキー-値形式の URI パラメーター。パスに URI パラメーターがない場合は空白にしてください。デフォルトは​<strong>空のリスト</strong>​です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Query Parameters (クエリパラメーター)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求と一緒に送信するキー-値形式のクエリパラメーター。要求でクエリパラメーターが必要ない場合は空白にしてください。デフォルトは​<strong>空のリスト</strong>​です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Request Streaming Mode (要求ストリーミングモード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求でストリーミングモードを使用するかどうか。デフォルトでは、ペイロードの種別がストリームの場合、ストリーミングを使用して要求が送信されます。ドロップダウンリストからストリーミングオプションを選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Input (入力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Output (出力)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Headers (ヘッダー)]</strong>​ セクションで指定されているヘッダーの ​<strong>Accept</strong>​ 値に応じて JSON (デフォルト) または XML 形式で返される応答。</p></td>
</tr>
</tbody>
</table>

Invoke Rest API 操作の典型的な用途は、デフォルトの GET メソッドを使用した Veeva Vault Rest API の呼び出しです。デフォルトでは、GET メソッドは要求でペイロードを送信しないため、HTTP 要求の本文は空です。他のメッセージでは、要求の本文としてメッセージペイロードが送信されます。

要求の送信後、コネクタはヘッダーで指定されている ​**Accept**​ 値に応じて JSON (デフォルト) または XML 形式で返される応答を受信します。ペイロードは、アプリケーションのフローの次の要素に渡されます。

#### [](#パラメーターの追加)パラメーターの追加

デフォルトでは、Invoke Rest API 操作は Mule メッセージペイロードを要求の本文として送信しますが、これは DataWeave スクリプトまたは式を使用してカスタマイズできます。要求の本文に加えて、以下を設定できます。

- ヘッダー
- クエリパラメーター
- URI パラメーター

#### [](#ヘッダー)ヘッダー

**\[General (一般)\] > \[Request (要求)\] > \[Query Parameters (クエリパラメーター)\]**​ で、プラスアイコン (+) をクリックしてヘッダーを要求に追加します。たとえば、ヘッダー名 ​`HeaderName1`​ および ​`HeaderName2`​ とヘッダー値 ​`HeaderValue1`​ および ​`HeaderValue2`​ を追加します。

DataWeave 式を使用できます。例:

#\[{'HeaderName1' : 'HeaderValue1', 'HeaderName2' : 'HeaderValue2'}\].

#### [](#uri-パラメーター)URI パラメーター

要求のパスにプレースホルダー (​`/objects/documents/{doc_id}`​ など) を使用する場合は、URI パラメーターを設定します。URI パラメーターを設定するには、​**\[Path (パス)\]**​ 項目にプレースホルダーを中括弧で囲んで入力します。​**\[URI Parameters (URI パラメーター)\]**​ を選択し、\[+\] をクリックして名前と値を入力します。

#### [](#クエリパラメーター)クエリパラメーター

**\[General (一般)\] > \[Request (要求)\] > \[Query Parameters (クエリパラメーター)\]**​ で、プラスアイコン (+) をクリックしてパラメーターを要求に追加します。パラメーターの名前と値を入力するか、DataWeave 式を使用して名前と値を定義します。

#### [](#post-要求での-form-フォーム-パラメーターの送信)POST 要求での form (フォーム) パラメーターの送信

POST 要求でパラメーターを送信する方法:

1. **\[General (一般)\] > \[Request (要求)\]**​ で、​**POST**​ メソッドを選択します。
2. **\[Body (本文)\]**​ に、Mule メッセージのペイロードを入力します。
    
    例を示します。
    
    1. **application/x-www-form-urlencoded**​ で送信するパラメーターの名前と値を入力します。
        
        #\[output application/x-www-form-urlencoded --- {'key1':'value1', 'key2':'value2'}\]
    2. **multipart/form-data**​ では、ヘッダーの ​**Content-Type**​ 値に DataWeave 出力と同じ境界属性値が含まれていることを確認してください。例: `multipart/form-data; boundary=abcdefg`​。
        
        %dw 2.0
        output multipart/form-data boundary='abcdefg'
        ---
        {
        	parts: {
        		file: {
        			headers: {
        				"Content-Disposition": {
        					"name": "file",
        					"filename": attributes.fileName
        				},
        				"Content-Type": payload.^mimeType
        			},
        			content : payload
        		},
        		name\_\_v: {
        			headers: {
        
        			},
        			content: 'Test Document'
        		},
        		type\_\_v: {
        			headers: {
        
        			},
        			content: 'Trial Management'
        		},
        		subtype\_\_v: {
        			headers: {
        
        			},
        			content: 'Meetings'
        		},
        		classification\_\_v: {
        			headers: {
        
        			},
        			content: 'Kick-off Meeting Material'
        		},
        		lifecycle\_\_v: {
        			headers: {
        
        			},
        			content: 'Base Doc Lifecycle'
        		},
        		study\_\_v: {
        			headers: {
        
        			},
        			content: '0ST000000000301'
        		},
        		comments\_\_c: {
        			headers: {
        
        			},
        			content: 'Test Document'
        		}
        	}
        }

## [](#connector_operations_success_and_failure_response)コネクタ操作の SUCCESS および FAILURE 応答

Veeva Vault Connector 操作の応答は、Veeva Vault API の成功または失敗応答とエラーに基づきます。

コネクタは ​`SUCCESS`​ 応答を ​`HIGH LEVEL`​ で返し、​`SUCCESS`​ または ​`FAILURE`​ を ​`LOW LEVEL`​ で返します。つまり、コネクタ操作が正常に終了しても、要求に渡された関連のない一部のデータのために一部のドキュメントまたはオブジェクトレコードの作成または更新が失敗していることがあります。

### [](#例)例

**SUCCESS を含む SUCCESS 応答**​:

{
	"responseStatus": "SUCCESS",
	"data": \[{
			"id": 239026,
			"name\_\_v": "E22611234--38483",
			"responseStatus": "SUCCESS"
		},
		{
			"id": 239025,
			"name\_\_v": "Kick-off Meeting Material Updated12341234--81032",
			"responseStatus": "SUCCESS"
		}
	\]
}

**FAILURE を含む SUCCESS 応答**​:

{
	"data": \[
		{
			"external\_id\_\_v": "TEST-238924",
			"rendition\_type\_\_v": "imported\_rendition\_\_c",
			"id": 238924,
			"responseStatus": "FAILURE",
			"minor\_version\_number\_\_v": 1,
			"errors": \[
				{
					"type": "INVALID\_DATA",
					"message": "Document not found \[238924/0/1\]."
				}
			\],
			"major\_version\_number\_\_v": 0
		},
		{
			"external\_id\_\_v": "TEST-238925",
			"rendition\_type\_\_v": "imported\_rendition\_\_c",
			"id": 238925,
			"responseStatus": "FAILURE",
			"minor\_version\_number\_\_v": 1,
			"errors": \[
				{
					"type": "INVALID\_DATA",
					"message": "Document not found \[238925/0/1\]."
				}
			\],
			"major\_version\_number\_\_v": 0
		}
	\],
	"responseStatus": "SUCCESS"
}

Veeva Vault API で ​`FAILURE`​ 応答が返されると、Veeva Vault 操作で例外がスローされます。次に例を示します。

**ERROR を含む FAILURE 応答**

{
	"responseStatus": "FAILURE",
	"errors": \[
		{
			"type": "INVALID\_DATA",
			"message": "Unknown relationship \[reviewer\_\_v\]"
		}
	\]
}

Veeva Vault API から ​`FAILURE`​ 応答を受信すると、コネクタ操作で例外がスローされ、Mule フロー内の ​**Error Handling**​ コンポーネントでキャッチされます。

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*
Message : An error occurred from the Veeva Vault API.
Error Code: INVALID\_DATA.
Original Error Message: Unknown relationship \[reviewer\_\_v\].
Error type : VEEVAVAULT:INVALID\_DATA
\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

エラー処理コンポーネントでキャッチされるエラーコードを次に示します。

- VEEVAVAULT:API\_LIMIT\_EXCEEDED
- VEEVAVAULT:ATTRIBUTE\_NOT\_SUPPORTED
- VEEVAVAULT:INACTIVE\_USER
- VEEVAVAULT:INVALID\_DATA
- VEEVAVAULT:INVALID\_DOCUMENT
- VEEVAVAULT:INSUFFICIENT\_ACCESS
- VEEVAVAULT:MALFORMED\_URL
- VEEVAVAULT:METHOD\_NOT\_SUPPORTED
- VEEVAVAULT:NO\_PERMISSION
- VEEVAVAULT:OPERATION\_NOT\_ALLOWED
- VEEVAVAULT:PARAMETER\_REQUIRED

## [](#streaming_and_pagination)ストリーミングおよびページネーション

コネクタ内のすべての操作 (Download Document を除く) が、操作の出力に基づく各結果を含むペイロードとして InputStream を返します。このため、デフォルトでは、Mule ではストリーミング戦略が適用されます。詳細は、​[Mule ストリーミング戦略](https://docs.mulesoft.com/mule-runtime/latest/streaming-about)​を参照してください。ストリーミング戦略の設定項目は、コネクタ操作の ​**\[Advanced (詳細)\]**​ タブにあります。

![image](/mulesoft/current/ja-jp/veevavault-connector/1.2/_images/veevavault-connector-streaming-pagination.png)

コネクタ内の次の操作では、Mule 標準ページネーションに基づくページネーションメカニズムが提供されます。

- [Get Documents](#get_documents)
- [Get Object Records](#get_object_records)
- [Query](#query)
- [Get Audit Details](#get_audit_details)

ページ分割操作を使用していますが、必ず ​`For-Each/Splitter`​ 要素を配置して各オブジェクト (メタデータは JSON 形式) を一度に取得してください。ページネーション操作には、​**\[Fetch Size (フェッチサイズ)\]**​ 項目と ​**\[Batch Size (バッチサイズ)\]**​ 項目があります。

- **Fetch Size (フェッチサイズ)**​  
    フェッチサイズは、1 つのページで取得できるレコードの制限数です。操作は、フェッチサイズの数の JSON オブジェクトレコードを含むページを返します。  
    場合によって、Veeva API でレコードサイズに基づいてフェッチサイズ (各ページのレコード数) が自動計算され、その計算で標準レコードサイズを超えることがあります。操作は、各ページで計算されたレコード数を返します。
- **Batch Size (バッチサイズ)**​  
    バッチサイズは各バッチで返されるページ数であり、各ページにはフェッチサイズの数のレコードが含まれます。操作はバッチごとに多数のレコード (JSON 形式のメタデータ) を返し、計算は次の例のように行われます。

Fetch Size set as \*1000\*
Batch Size set as \*10\*

If the total records in the vault are \*100,000\*, then:

Number of pages = Total records/Fetch Size
				= 100000/1000
				= 100 pages.

Number of pages per batch 	= Number of pages/Batch Size
							= 100/10
							= 10 pages per batch.

Number of Records per batch = Number of pages per batch \* Fetch Size
							= 10 \* 1000
							= 10,000 records.

Therefore, the number of records returned per batch would be 10,000 records.

反復可能ストリームはバッファサイズをバイト単位で測定します。オブジェクトを処理するときに、ランタイムはインスタンス数を使用してバッファサイズを測定します。

反復不可能ストリームのコネクタ操作では、ストリームはバッチごとのレコード数として返されます。反復可能ストリームでは、すべてのレコードが一度に返されるため、反復可能自動ページングでメモリ内のバッファサイズを計算する場合は、メモリ不足にならないように、各インスタンスが使用するメモリ量を見積もる必要があります。

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Veeva Vault Connector リファレンス](https://docs.mulesoft.com/jp/veevavault-connector/1.2/veevavault-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)